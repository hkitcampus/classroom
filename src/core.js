// 강의장 사용 관리 API 핵심 로직
// DB 드라이버와 무관하게 쓰도록, 쿼리를 {text, params} 객체로 만들고
// run(queries) 가 하나의 트랜잭션으로 실행해 각 쿼리의 행 배열을 돌려준다고 가정합니다.

// 화면(app.js)과 서버(core.js)가 같은 버전인지 맞춰 보는 번호. 화면은 이보다 낮으면 저장을 막고 다시 배포하라고 알립니다
export const API_VERSION = 12;
const LIMIT = { rooms: 300, programs: 3000, courses: 5000, holidays: 3000, days: 500, inst: 3000, staff: 3000, books: 20000 };

class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

const isId = (v) => typeof v === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(v);
const isDate = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const text = (v, max) => String(v ?? '').slice(0, max);
const numOrNull = (v) => (v === '' || v === null || v === undefined || !Number.isFinite(+v) ? null : +v);
const list = (v, max, what) => {
  if (v === undefined || v === null) return [];
  if (!Array.isArray(v)) throw new ApiError(400, `${what} 형식이 올바르지 않습니다`);
  if (v.length > max) throw new ApiError(413, `${what}이(가) 너무 많습니다 (최대 ${max}개)`);
  return v;
};
const bad = (what) => { throw new ApiError(400, `${what} 값이 올바르지 않습니다`); };
// 같은 키가 여러 번 오면 마지막 것만 남깁니다 (ON CONFLICT 오류 방지)
const lastByKey = (items, key) => [...new Map(items.map((x) => [x[key], x])).values()];

const STATE_QUERIES = [
  { text: 'SELECT revision::int AS revision FROM app_meta WHERE id = 1' },
  { text: 'SELECT id, kind, name, capacity::float8 AS cap, area::float8 AS area, room_no AS ho, hidden FROM rooms ORDER BY kind, sort_order, id' },
  { text: 'SELECT id, code, business AS biz, name, short_name AS short, total_hours::float8 AS total, unit_price AS price, is_sample AS ex, hidden, kdt_group AS kg, kdt_field AS kf, kdt_job AS kj FROM programs ORDER BY code, name, id' },
  { text: "SELECT id, coalesce(program_id, '') AS pid, name, short_name AS short, cohort, total_hours::float8 AS total, daily_hours::float8 AS daily, color, coalesce(room_id, '') AS room, coalesce(start_date::text, '') AS start, memo, is_sample AS ex, delivery AS mode, trainees, hidden, cut_hours::float8 AS cut, tentative AS tent FROM courses ORDER BY created_at, id" },
  { text: 'SELECT course_id AS c, day::text AS d, memo AS m FROM course_off_days ORDER BY day' },
  { text: 'SELECT course_id AS c, day::text AS d, hours::float8 AS h, memo AS m, delivery AS mode FROM course_hour_overrides ORDER BY day' },
  { text: 'SELECT day::text AS d, name AS n FROM holidays ORDER BY day' },
  { text: "SELECT course_id AS c, start_day::text AS d, coalesce(end_day::text, '') AS e, room_id AS room, memo AS m FROM course_room_moves ORDER BY start_day" },
  { text: 'SELECT id, name, job, org, title, sort_order AS sort FROM instructors ORDER BY sort_order, name, id' },
  { text: "SELECT course_id AS c, day::text AS d, instructor_id AS p, CASE WHEN role = 'mentor' THEN 'm' ELSE 't' END AS r, hours::float8 AS h FROM course_staff ORDER BY day, role, instructor_id" },
  { text: 'SELECT id, room_id AS room, start_day::text AS d, end_day::text AS e, user_name AS who, purpose AS why FROM room_bookings ORDER BY start_day, id' },
];

export function shapeState([meta, rooms, programs, courses, offs, ovs, holidays, mvs = [], inst = [], staff = [], books = []]) {
  const byId = new Map(courses.map((c) => [c.id, { ...c, offs: [], ovs: [], mvs: [], staff: [] }]));
  for (const o of staff) byId.get(o.c)?.staff.push({ d: o.d, p: o.p, r: o.r, h: o.h });
  for (const o of offs) byId.get(o.c)?.offs.push({ d: o.d, m: o.m });
  for (const o of ovs) byId.get(o.c)?.ovs.push({ d: o.d, h: o.h, m: o.m, mode: o.mode });
  for (const o of mvs) byId.get(o.c)?.mvs.push({ d: o.d, to: o.e, room: o.room, m: o.m });
  return {
    api: API_VERSION,
    revision: meta[0]?.revision ?? 0,
    rooms: rooms.filter((r) => r.kind === 'room').map((r) => ({ id: r.id, name: r.name, cap: r.cap ?? '', area: r.area ?? '', ho: r.ho, hidden: !!r.hidden })),
    temps: rooms.filter((r) => r.kind === 'temp').map((r) => ({ id: r.id, name: r.name })),
    // 시설 정보에서 구분이 '회의실'인 곳과 그 예약
    meets: rooms.filter((r) => r.kind === 'meeting').map((r) => ({ id: r.id, name: r.name, cap: r.cap ?? '', area: r.area ?? '', ho: r.ho, hidden: !!r.hidden })),
    books: books.map((b) => ({ id: b.id, room: b.room, d: b.d, e: b.e, who: b.who, why: b.why })),
    programs: programs.map((p) => ({ ...p, price: p.price ?? null })),
    courses: [...byId.values()],
    holidays,
    inst: inst.map((x) => ({ id: x.id, name: x.name, job: x.job, org: x.org, title: x.title, sort: x.sort ?? 0 })),
  };
}

function cleanRoom(r) {
  if (!r || !isId(r.id)) bad('강의장 ID');
  // 구분: room 강의실 · meeting 회의실 · temp 임시 편성
  const kind = r.kind === 'temp' ? 'temp' : r.kind === 'meeting' ? 'meeting' : 'room';
  const name = text(r.name, 60).trim();
  if (!name) bad('시설 이름');
  const cap = numOrNull(r.cap), area = numOrNull(r.area);
  if (cap !== null && (cap < 0 || cap > 100000)) bad('정원');
  if (area !== null && (area < 0 || area > 999999)) bad('면적');
  return { id: r.id, kind, name, cap: cap === null ? null : Math.round(cap), area, ho: text(r.ho, 30), sort: Math.max(0, Math.min(10000, Math.round(+r.sort || 0))), hidden: !!r.hidden };
}

// 과정 정보: 사업명·과정명·현황표용 이름·총시간·단가. 배정(courses)이 program_id 로 참조합니다
function cleanProgram(p) {
  if (!p || !isId(p.id)) bad('과정 정보 ID');
  const name = text(p.name, 120).trim();
  if (!name) bad('과정명');
  const total = +p.total;
  if (!(total > 0 && total <= 100000)) bad('총시간');
  const price = numOrNull(p.price);
  if (price !== null && !(price >= 0 && price <= 10000000)) bad('단가');
  return { id: p.id, code: text(p.code, 20), biz: text(p.biz, 20).trim() || '기타', name, short: text(p.short, 40), total, price: price === null ? null : Math.round(price), ex: !!p.ex, hidden: !!p.hidden,
    // KDT 훈련직종(전략산업 분야 연계표): 구분 · 산업분야 · 국기직종 (KDT가 아니면 비움)
    kg: text(p.kg, 20).trim(), kf: text(p.kf, 30).trim(), kj: text(p.kj, 60).trim() };
}

function cleanCourse(c) {
  if (!c || !isId(c.id)) bad('과정 ID');
  const pid = c.pid ? (isId(c.pid) ? c.pid : bad('과정 정보 ID')) : null;
  const name = text(c.name, 120).trim();
  if (!name) bad('과정명');
  const total = +c.total, daily = +c.daily;
  if (!(total > 0 && total <= 100000)) bad('총 훈련시간');
  if (!(daily > 0 && daily <= 24)) bad('1일 훈련시간');
  // 교육 방식: face(대면) | online(비대면). 비대면 과정은 강의장을 쓰지 않습니다
  const mode = c.mode === 'online' ? 'online' : 'face';
  const room = mode === 'online' || !c.room ? null : (isId(c.room) ? c.room : bad('강의장'));
  const start = c.start ? (isDate(c.start) ? c.start : bad('시작일')) : null;
  const color = /^#[0-9a-fA-F]{6}$/.test(c.color || '') ? c.color : '#1240e0';
  // 수강생(명): 비워 두면 null. 훈련비 계산(단가 × 시간 × 수강생)에 씁니다
  const trainees = numOrNull(c.trainees);
  if (trainees !== null && !(Number.isInteger(trainees) && trainees >= 0 && trainees <= 10000)) bad('수강생');
  // 덮어쓰기로 줄인 훈련시간: 과정 정보 훈련시간에서 이만큼 뺀 것이 이 회차의 총 훈련시간입니다
  const cut = c.cut === undefined || c.cut === null || c.cut === '' ? 0 : +c.cut;
  if (!(cut >= 0 && cut <= 100000)) bad('줄인 훈련시간');
  const offs = lastByKey(list(c.offs, LIMIT.days, '휴강일').map((o) => {
    if (!o || !isDate(o.d)) bad('휴강일');
    return { d: o.d, m: text(o.m, 100) };
  }), 'd');
  // 특정일: 시간이 비어 있으면(null) 1일 훈련시간을 그대로 쓰고, 방식만 바꿀 수 있습니다
  const ovs = lastByKey(list(c.ovs, LIMIT.days, '특정일 교육시간').map((o) => {
    if (!o || !isDate(o.d)) bad('특정일 교육시간');
    const h = o.h === null || o.h === undefined || o.h === '' ? null : +o.h;
    if (h !== null && !(h >= 0 && h <= 24)) bad('특정일 교육시간');
    return { d: o.d, h, m: text(o.m, 100), mode: o.mode === 'online' ? 'online' : 'face' };
  }), 'd');
  // 강의장 변경: d(시작일)부터 to(끝나는 날, 비어 있으면 과정이 끝날 때까지) room 강의장에서 진행합니다. 비대면 과정은 쓰지 않습니다
  const mvs = mode === 'online' ? [] : lastByKey(list(c.mvs, 200, '강의장 변경').map((o) => {
    if (!o || !isDate(o.d) || !isId(o.room)) bad('강의장 변경');
    const to = o.to ? (isDate(o.to) && o.to >= o.d ? o.to : bad('강의장 변경 기간')) : null;
    return { d: o.d, to, room: o.room, m: text(o.m, 100) };
  }), 'd');
  // 강사·멘토 투입: 날짜·사람·구분(t 강사, m 멘토)·시간(비우면 그날 훈련시간 전체)
  const staff = lastByKey(list(c.staff, LIMIT.staff, '강사·멘토 배정').map((o) => {
    if (!o || !isDate(o.d) || !isId(o.p)) bad('강사·멘토 배정');
    const h = numOrNull(o.h);
    if (h !== null && !(h > 0 && h <= 24)) bad('투입시간');
    const r = o.r === 'm' ? 'm' : 't';
    return { d: o.d, p: o.p, r, h, k: `${o.d}|${o.p}|${r}` };
  }), 'k');
  return { id: c.id, pid, name, short: text(c.short, 40), cohort: text(c.cohort, 30), total, daily, color, room, start, memo: text(c.memo, 2000), ex: !!c.ex, mode, offs, ovs, mvs, trainees, hidden: !!c.hidden, cut, tent: !!c.tent, staff };
}

function cleanInst(x) {
  if (!x || !isId(x.id)) bad('강사 ID');
  const name = text(x.name, 40).trim();
  if (!name) bad('강사 이름');
  const sort = Number.isInteger(x.sort) && x.sort >= 0 && x.sort < 100000 ? x.sort : 0;
  return { id: x.id, name, job: text(x.job, 60).trim(), org: text(x.org, 60).trim(), title: text(x.title, 40).trim(), sort };
}

// 회의실 예약: 회의실·사용일(시작~끝)·사용자·사용목적
function cleanBook(b) {
  if (!b || !isId(b.id)) bad('예약 ID');
  if (!isId(b.room)) bad('회의실');
  if (!isDate(b.d)) bad('사용일');
  const e = b.e ? (isDate(b.e) && b.e >= b.d ? b.e : bad('사용 종료일')) : b.d;
  if ((Date.parse(e) - Date.parse(b.d)) / 864e5 > 366) bad('사용 기간');
  return { id: b.id, room: b.room, d: b.d, e, who: text(b.who, 40).trim(), why: text(b.why, 200).trim() };
}

function cleanHoliday(h) {
  if (!h || !isDate(h.d)) bad('공휴일 날짜');
  return { d: h.d, n: text(h.n, 40).trim() || '휴일' };
}

// 화면에서 보낸 변경 묶음(ops)을 트랜잭션용 쿼리 목록으로 바꿉니다.
// 순서: 시설 추가·수정 → 과정 정보 → 강사 → 배정 추가·수정(+휴강일·시간·강사) → 회의실 예약 → 배정·강사·과정 정보·시설 삭제 → 공휴일
export function buildSyncQueries(ops) {
  if (!ops || typeof ops !== 'object') throw new ApiError(400, '변경 내용(ops)이 없습니다');
  const part = (k) => (ops[k] && typeof ops[k] === 'object' ? ops[k] : {});
  const roomsUp = lastByKey(list(part('rooms').upsert, LIMIT.rooms, '강의장').map(cleanRoom), 'id');
  const roomsDel = list(part('rooms').delete, LIMIT.rooms, '삭제할 강의장').map((id) => (isId(id) ? id : bad('강의장 ID')));
  const progsUp = lastByKey(list(part('programs').upsert, LIMIT.programs, '과정 정보').map(cleanProgram), 'id');
  const progsDel = list(part('programs').delete, LIMIT.programs, '삭제할 과정 정보').map((id) => (isId(id) ? id : bad('과정 정보 ID')));
  const coursesUp = lastByKey(list(part('courses').upsert, LIMIT.courses, '과정').map(cleanCourse), 'id');
  const coursesDel = list(part('courses').delete, LIMIT.courses, '삭제할 과정').map((id) => (isId(id) ? id : bad('과정 ID')));
  const holUp = lastByKey(list(part('holidays').upsert, LIMIT.holidays, '공휴일').map(cleanHoliday), 'd');
  const instUp = lastByKey(list(part('inst').upsert, LIMIT.inst, '강사').map(cleanInst), 'id');
  const instDel = list(part('inst').delete, LIMIT.inst, '삭제할 강사').map((id) => (isId(id) ? id : bad('강사 ID')));
  const holDel = list(part('holidays').delete, LIMIT.holidays, '삭제할 공휴일').map((d) => (isDate(d) ? d : bad('공휴일 날짜')));
  const booksUp = lastByKey(list(part('books').upsert, LIMIT.books, '회의실 예약').map(cleanBook), 'id');
  const booksDel = list(part('books').delete, LIMIT.books, '삭제할 회의실 예약').map((id) => (isId(id) ? id : bad('예약 ID')));

  const q = [];
  if (roomsUp.length) {
    q.push({
      text: `INSERT INTO rooms (id, kind, name, capacity, area, room_no, sort_order, hidden, updated_at)
        SELECT u.id, u.kind, u.name, u.cap, u.area, u.ho, u.sort, u.hidden, now()
        FROM unnest($1::text[], $2::text[], $3::text[], $4::int[], $5::numeric[], $6::text[], $7::int[], $8::bool[]) AS u (id, kind, name, cap, area, ho, sort, hidden)
        ON CONFLICT (id) DO UPDATE SET kind = EXCLUDED.kind, name = EXCLUDED.name, capacity = EXCLUDED.capacity,
          area = EXCLUDED.area, room_no = EXCLUDED.room_no, sort_order = EXCLUDED.sort_order, hidden = EXCLUDED.hidden, updated_at = now()`,
      params: ['id', 'kind', 'name', 'cap', 'area', 'ho', 'sort', 'hidden'].map((k) => roomsUp.map((r) => r[k])),
    });
  }
  if (progsUp.length) {
    q.push({
      text: `INSERT INTO programs (id, code, business, name, short_name, total_hours, unit_price, is_sample, hidden, kdt_group, kdt_field, kdt_job, updated_at)
        SELECT u.id, u.code, u.biz, u.name, u.short, u.total, u.price, u.ex, u.hidden, u.kg, u.kf, u.kj, now()
        FROM unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::numeric[], $7::int[], $8::bool[], $9::bool[], $10::text[], $11::text[], $12::text[]) AS u (id, code, biz, name, short, total, price, ex, hidden, kg, kf, kj)
        ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, business = EXCLUDED.business, name = EXCLUDED.name, short_name = EXCLUDED.short_name,
          total_hours = EXCLUDED.total_hours, unit_price = EXCLUDED.unit_price, is_sample = EXCLUDED.is_sample, hidden = EXCLUDED.hidden,
          kdt_group = EXCLUDED.kdt_group, kdt_field = EXCLUDED.kdt_field, kdt_job = EXCLUDED.kdt_job, updated_at = now()`,
      params: ['id', 'code', 'biz', 'name', 'short', 'total', 'price', 'ex', 'hidden', 'kg', 'kf', 'kj'].map((k) => progsUp.map((p) => p[k])),
    });
  }
  if (instUp.length) {
    q.push({
      text: `INSERT INTO instructors (id, name, job, org, title, sort_order, updated_at)
        SELECT u.id, u.name, u.job, u.org, u.title, u.sort, now() FROM unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::text[], $6::int[]) AS u (id, name, job, org, title, sort)
        ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, job = EXCLUDED.job, org = EXCLUDED.org, title = EXCLUDED.title, sort_order = EXCLUDED.sort_order, updated_at = now()`,
      params: ['id', 'name', 'job', 'org', 'title', 'sort'].map((k) => instUp.map((x) => x[k])),
    });
  }
  if (coursesUp.length) {
    const ids = coursesUp.map((c) => c.id);
    q.push({
      text: `INSERT INTO courses (id, program_id, trainees, hidden, cut_hours, tentative, name, short_name, cohort, total_hours, daily_hours, color, room_id, start_date, memo, is_sample, delivery, updated_at)
        SELECT u.id, p.id, u.trainees, u.hidden, u.cut, u.tent, u.name, u.short, u.cohort, u.total, u.daily, u.color, r.id, u.start, u.memo, u.ex, u.mode, now()
        FROM unnest($1::text[], $2::text[], $3::text[], $4::text[], $5::numeric[], $6::numeric[], $7::text[], $8::text[], $9::date[], $10::text[], $11::bool[], $12::text[], $13::text[], $14::int[], $15::bool[], $16::numeric[], $17::bool[])
          AS u (id, name, short, cohort, total, daily, color, room, start, memo, ex, mode, pid, trainees, hidden, cut, tent)
        LEFT JOIN rooms r ON r.id = u.room
        LEFT JOIN programs p ON p.id = u.pid
        ON CONFLICT (id) DO UPDATE SET program_id = EXCLUDED.program_id, trainees = EXCLUDED.trainees, hidden = EXCLUDED.hidden, cut_hours = EXCLUDED.cut_hours, tentative = EXCLUDED.tentative, name = EXCLUDED.name, short_name = EXCLUDED.short_name, cohort = EXCLUDED.cohort,
          total_hours = EXCLUDED.total_hours, daily_hours = EXCLUDED.daily_hours, color = EXCLUDED.color,
          room_id = EXCLUDED.room_id, start_date = EXCLUDED.start_date, memo = EXCLUDED.memo,
          is_sample = EXCLUDED.is_sample, delivery = EXCLUDED.delivery, updated_at = now()`,
      params: ['id', 'name', 'short', 'cohort', 'total', 'daily', 'color', 'room', 'start', 'memo', 'ex', 'mode', 'pid', 'trainees', 'hidden', 'cut', 'tent'].map((k) => coursesUp.map((c) => c[k])),
    });
    q.push({ text: 'DELETE FROM course_off_days WHERE course_id = ANY($1::text[])', params: [ids] });
    q.push({ text: 'DELETE FROM course_hour_overrides WHERE course_id = ANY($1::text[])', params: [ids] });
    q.push({ text: 'DELETE FROM course_room_moves WHERE course_id = ANY($1::text[])', params: [ids] });
    q.push({ text: 'DELETE FROM course_staff WHERE course_id = ANY($1::text[])', params: [ids] });
    const staff = coursesUp.flatMap((c) => c.staff.map((o) => [c.id, o.d, o.p, o.r === 'm' ? 'mentor' : 'lecturer', o.h]));
    if (staff.length) {
      // 명단에 없는 사람을 가리키는 배정은 건너뜁니다
      q.push({
        text: `INSERT INTO course_staff (course_id, day, instructor_id, role, hours)
          SELECT u.c, u.d, i.id, u.r, u.h FROM unnest($1::text[], $2::date[], $3::text[], $4::text[], $5::numeric[]) AS u (c, d, p, r, h)
          JOIN instructors i ON i.id = u.p ON CONFLICT DO NOTHING`,
        params: [0, 1, 2, 3, 4].map((i) => staff.map((r) => r[i])),
      });
    }
    const offs = coursesUp.flatMap((c) => c.offs.map((o) => [c.id, o.d, o.m]));
    if (offs.length) {
      q.push({
        text: 'INSERT INTO course_off_days (course_id, day, memo) SELECT * FROM unnest($1::text[], $2::date[], $3::text[]) ON CONFLICT DO NOTHING',
        params: [0, 1, 2].map((i) => offs.map((r) => r[i])),
      });
    }
    const ovs = coursesUp.flatMap((c) => c.ovs.map((o) => [c.id, o.d, o.h, o.m, o.mode]));
    if (ovs.length) {
      q.push({
        text: 'INSERT INTO course_hour_overrides (course_id, day, hours, memo, delivery) SELECT * FROM unnest($1::text[], $2::date[], $3::numeric[], $4::text[], $5::text[]) ON CONFLICT DO NOTHING',
        params: [0, 1, 2, 3, 4].map((i) => ovs.map((r) => r[i])),
      });
    }
    const mvs = coursesUp.flatMap((c) => c.mvs.map((o) => [c.id, o.d, o.to, o.room, o.m]));
    if (mvs.length) {
      // 없는 강의장을 가리키는 변경은 건너뜁니다
      q.push({
        text: `INSERT INTO course_room_moves (course_id, start_day, end_day, room_id, memo)
          SELECT u.c, u.d, u.e, r.id, u.m FROM unnest($1::text[], $2::date[], $3::date[], $4::text[], $5::text[]) AS u (c, d, e, room, m)
          JOIN rooms r ON r.id = u.room ON CONFLICT DO NOTHING`,
        params: [0, 1, 2, 3, 4].map((i) => mvs.map((r) => r[i])),
      });
    }
  }
  if (booksDel.length) q.push({ text: 'DELETE FROM room_bookings WHERE id = ANY($1::text[])', params: [booksDel] });
  if (booksUp.length) {
    // 없는 회의실을 가리키는 예약은 건너뜁니다
    q.push({
      text: `INSERT INTO room_bookings (id, room_id, start_day, end_day, user_name, purpose, updated_at)
        SELECT u.id, r.id, u.d, u.e, u.who, u.why, now() FROM unnest($1::text[], $2::text[], $3::date[], $4::date[], $5::text[], $6::text[]) AS u (id, room, d, e, who, why)
        JOIN rooms r ON r.id = u.room
        ON CONFLICT (id) DO UPDATE SET room_id = EXCLUDED.room_id, start_day = EXCLUDED.start_day, end_day = EXCLUDED.end_day,
          user_name = EXCLUDED.user_name, purpose = EXCLUDED.purpose, updated_at = now()`,
      params: ['id', 'room', 'd', 'e', 'who', 'why'].map((k) => booksUp.map((b) => b[k])),
    });
  }
  if (coursesDel.length) q.push({ text: 'DELETE FROM courses WHERE id = ANY($1::text[])', params: [coursesDel] });
  if (instDel.length) q.push({ text: 'DELETE FROM instructors WHERE id = ANY($1::text[])', params: [instDel] });
  if (progsDel.length) q.push({ text: 'DELETE FROM programs WHERE id = ANY($1::text[])', params: [progsDel] });
  if (roomsDel.length) q.push({ text: 'DELETE FROM rooms WHERE id = ANY($1::text[])', params: [roomsDel] });
  if (holUp.length) {
    q.push({
      text: 'INSERT INTO holidays (day, name) SELECT * FROM unnest($1::date[], $2::text[]) ON CONFLICT (day) DO UPDATE SET name = EXCLUDED.name',
      params: [holUp.map((h) => h.d), holUp.map((h) => h.n)],
    });
  }
  if (holDel.length) q.push({ text: 'DELETE FROM holidays WHERE day = ANY($1::date[])', params: [holDel] });
  return q;
}

const BUMP = { text: 'UPDATE app_meta SET revision = revision + 1, updated_at = now() WHERE id = 1' };
// 화면이 알고 있는 변경 번호(baseRevision)와 DB의 번호가 다르면, 그사이 다른 사람이 저장한 것입니다.
// 같은 트랜잭션 안에서 행을 잠그고 확인하므로, 번호가 다르면 아무것도 바꾸지 않고 409를 돌려줍니다.
const GUARD = (rev) => ({ text: 'SELECT 1 / (CASE WHEN revision = $1 THEN 1 ELSE 0 END) AS ok FROM app_meta WHERE id = 1 FOR UPDATE', params: [rev] });

const MIGRATE = 'DB 구조 업데이트가 필요합니다. Neon SQL Editor에서 db/migrate-012-kdt-jobs.sql을 실행하세요.';
function explain(err) {
  const msg = String(err?.message || err);
  if (/relation "?(programs|course_room_moves|instructors|course_staff|room_bookings)"? does not exist|column "?(program_id|trainees|hidden|cut_hours|sort_order|tentative|kdt_group|kdt_field|kdt_job)"? (of relation "?\w+"? )?does not exist|rooms_kind_check/i.test(msg)) return new ApiError(503, MIGRATE);
  if (/relation "?(app_meta|rooms|courses|holidays)"? does not exist/i.test(msg)) {
    return new ApiError(503, 'DB 테이블이 없습니다. Neon SQL Editor에서 db/schema.sql을 먼저 실행하세요.');
  }
  if (/division by zero/i.test(msg)) {
    const e = new ApiError(409, '다른 사람이 먼저 저장했습니다. 최신 DB 내용을 확인한 뒤 다시 저장합니다.');
    e.conflict = true;
    return e;
  }
  if (/column "?delivery"? (of relation "?\w+"? )?does not exist|null value in column "?hours"?/i.test(msg)) {
    return new ApiError(503, MIGRATE);
  }
  if (/not a valid URL|invalid connection string/i.test(msg)) {
    return new ApiError(503, 'DATABASE_URL 형식이 올바르지 않습니다. Neon의 Connect 화면에 나오는 postgresql:// 로 시작하는 연결 문자열 전체를 넣으세요.');
  }
  if (/password authentication failed|getaddrinfo|ENOTFOUND|fetch failed/i.test(msg)) {
    return new ApiError(503, 'DB에 연결할 수 없습니다. DATABASE_URL 값을 확인하세요.');
  }
  return err instanceof ApiError ? err : new ApiError(500, 'DB 처리 중 오류: ' + msg.slice(0, 300));
}

// method: 'GET' | 'POST', path: 'state' | 'revision' | 'health' | 'sync'
export async function handleApi({ method, path, body, run }) {
  try {
    if (method === 'GET' && path === 'health') {
      const [meta] = await run([STATE_QUERIES[0]]);
      return { status: 200, data: { ok: true, revision: meta[0]?.revision ?? 0 } };
    }
    if (method === 'GET' && path === 'revision') {
      const [meta] = await run([STATE_QUERIES[0]]);
      return { status: 200, data: { revision: meta[0]?.revision ?? 0 } };
    }
    if (method === 'GET' && path === 'state') {
      return { status: 200, data: shapeState(await run(STATE_QUERIES)) };
    }
    if (method === 'POST' && path === 'sync') {
      const queries = buildSyncQueries(body?.ops);
      const base = Number.isInteger(body?.baseRevision) ? [GUARD(body.baseRevision)] : [];
      const all = queries.length ? [...base, ...queries, BUMP, ...STATE_QUERIES] : STATE_QUERIES;
      const res = await run(all);
      return { status: 200, data: shapeState(res.slice(-STATE_QUERIES.length)) };
    }
    return { status: 404, data: { error: '없는 API입니다' } };
  } catch (err) {
    const e = err instanceof ApiError ? err : explain(err);
    return { status: e.status || 500, data: { error: e.message, ...(e.conflict ? { conflict: true } : {}) } };
  }
}
