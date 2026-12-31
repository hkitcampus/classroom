// Cloudflare Worker: /api/* 요청은 NeonDB로, 나머지는 public/ 폴더의 화면 파일로 보냅니다.
// 필요한 환경변수 (Cloudflare > Workers & Pages > 이 Worker > Settings > Variables and Secrets 에 Secret으로 추가 후 Deploy):
//   DATABASE_URL  Neon 연결 문자열
//   APP_KEY       선택. 넣으면 화면에서 이 접속 키를 입력해야 데이터에 접근할 수 있습니다
// 주의: Settings > Build 안의 "Build variables and secrets"는 빌드할 때만 쓰이고 실행 중인 Worker에는 전달되지 않습니다.
import { neon } from '@neondatabase/serverless';
import { handleApi } from './core.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const MISSING_DB =
  '실행 중인 Worker에 DATABASE_URL 값이 없습니다. Cloudflare > Workers & Pages > 이 Worker > Settings > ' +
  'Variables and Secrets 에서 Secret으로 추가하고 Deploy를 누르세요. ' +
  'Settings > Build 안의 Build variables and secrets 에 넣은 값은 실행 중에는 쓰이지 않습니다.';

// 연결 문자열을 붙여넣을 때 흔히 섞이는 따옴표·공백·"psql " 접두어를 걷어냅니다
function cleanUrl(v) {
  return String(v || '').trim().replace(/^psql\s+/i, '').replace(/^['"]|['"]$/g, '').trim();
}
const urlLooksRight = (u) => /^postgres(ql)?:\/\/[^\s@]+@[^\s/]+\/[^\s?]+/.test(u);
const BAD_URL = 'DATABASE_URL 형식이 올바르지 않습니다. Neon의 Connect 화면에 나오는 postgresql:// 로 시작하는 연결 문자열 전체를 넣으세요.';
// 오류 메시지에 연결 문자열(비밀번호 포함)이 섞여 나가지 않도록 가립니다
function redact(msg, url) {
  let m = String(msg || '');
  if (url) m = m.split(url).join('***');
  return m.replace(/postgres(ql)?:\/\/\S+/gi, '***').replace(/\(connection string:[^)]*\)/gi, '').trim();
}

// 접속 키를 시간 차이 없이 비교합니다
async function sameKey(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

// /api/check: 설정 점검용. 값 자체는 보여 주지 않고 있음·없음과 연결 결과만 알려 줍니다.
async function check(env) {
  const url = cleanUrl(env.DATABASE_URL);
  const out = {
    DATABASE_URL: env.DATABASE_URL ? (urlLooksRight(url) ? '있음' : '있지만 형식이 이상함 (postgresql:// 로 시작하는 연결 문자열 전체를 넣으세요)') : '없음',
    APP_KEY: env.APP_KEY ? '있음' : '없음 (누구나 접근 가능)',
    DB_연결: '확인 안 함',
    테이블: '확인 안 함',
    DB_구조: '확인 안 함',
  };
  if (!env.DATABASE_URL) {
    out.안내 = MISSING_DB;
    return out;
  }
  if (!urlLooksRight(url)) {
    out.안내 = BAD_URL;
    return out;
  }
  try {
    const sql = neon(url);
    const [ok] = await sql.transaction([sql.query(
      "SELECT to_regclass('public.app_meta') IS NOT NULL AS has_tables, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'delivery') AS has_delivery, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'program_id') AS has_program, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'trainees') AS has_trainees, " +
      "(SELECT count(*) FROM information_schema.columns WHERE table_schema = 'public' AND column_name = 'hidden' AND table_name IN ('courses', 'programs', 'rooms')) = 3 AS has_hidden, " +
      "to_regclass('public.programs') IS NOT NULL AS has_programs, " +
      "to_regclass('public.course_room_moves') IS NOT NULL AS has_moves, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'cut_hours') AS has_cut, " +
      "to_regclass('public.course_staff') IS NOT NULL AND to_regclass('public.instructors') IS NOT NULL AS has_staff, " +
      "to_regclass('public.room_bookings') IS NOT NULL AND EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'rooms_kind_check' AND pg_get_constraintdef(oid) LIKE '%meeting%') AS has_meet, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'instructors' AND column_name = 'sort_order') AS has_isort, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'tentative') AS has_tent, " +
      "EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'programs' AND column_name = 'kdt_job') AS has_kjob")]);
    out.DB_연결 = '성공';
    out.테이블 = ok[0]?.has_tables ? '있음' : '없음 (Neon SQL Editor에서 db/schema.sql을 실행하세요)';
    const latest = ok[0]?.has_delivery && ok[0]?.has_program && ok[0]?.has_programs && ok[0]?.has_trainees && ok[0]?.has_hidden && ok[0]?.has_moves && ok[0]?.has_cut && ok[0]?.has_staff && ok[0]?.has_meet && ok[0]?.has_isort && ok[0]?.has_tent && ok[0]?.has_kjob;
    out.DB_구조 = !ok[0]?.has_tables ? '확인 안 함' : latest ? '최신 (KDT 훈련직종·확정·미확정·강사 목록 순서·회의실 예약·시설 구분·강사·멘토 배정·덮어쓰기 기간 줄이기·강의장 변경·목록 감추기·수강생·과정 정보 분리·대면/비대면 지원)' : '업데이트 필요 (db/migrate-012-kdt-jobs.sql 실행)';
    if (latest) {
      const [left] = await sql.transaction([sql.query('SELECT count(*)::int AS n FROM courses WHERE program_id IS NULL')]);
      out.과정정보_연결 = left[0]?.n ? `연결 안 된 배정 ${left[0].n}개 (db/migrate-012-kdt-jobs.sql을 한 번 더 실행하세요)` : '모두 연결됨';
    }
  } catch (e) {
    out.DB_연결 = '실패: ' + redact(e?.message || e, url).slice(0, 200);
  }
  return out;
}

// 첫 화면(index.html)의 링크 미리보기 이미지·주소를 지금 접속한 주소 기준 전체 주소(https://…)로 바꿉니다.
// 카카오톡 등은 상대 주소 이미지를 읽지 못하는 경우가 있어서입니다. Worker 이름이나 도메인이 바뀌어도 그대로 맞습니다.
async function page(request, env) {
  const res = await env.ASSETS.fetch(request);
  if (!res.ok || !(res.headers.get('content-type') || '').includes('text/html')) return res;
  const { origin } = new URL(request.url);
  const abs = (v) => new URL(v || '/', origin + '/').href;
  const fix = { element: (e) => e.setAttribute('content', abs(e.getAttribute('content'))) };
  return new HTMLRewriter()
    .on('meta[property="og:image"]', fix)
    .on('meta[name="twitter:image"]', fix)
    .on('meta[property="og:url"]', fix)
    .transform(res);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/' || url.pathname === '/index.html') return page(request, env);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    if (url.pathname === '/api/check' && request.method === 'GET') return json(await check(env));

    if (env.APP_KEY && !(await sameKey(request.headers.get('x-app-key') || '', env.APP_KEY))) {
      return json({ error: '접속 키가 맞지 않습니다' }, 401);
    }
    if (!env.DATABASE_URL) return json({ error: MISSING_DB }, 500);

    let body = null;
    if (request.method === 'POST') {
      // 다른 사이트의 폼 전송을 막기 위해 JSON 요청만 받습니다
      if (!(request.headers.get('content-type') || '').includes('application/json')) return json({ error: 'JSON 요청만 받습니다' }, 415);
      if (+(request.headers.get('content-length') || 0) > 4_000_000) return json({ error: '요청이 너무 큽니다' }, 413);
      try { body = await request.json(); } catch { return json({ error: 'JSON 형식이 아닙니다' }, 400); }
    } else if (request.method !== 'GET') {
      return json({ error: '지원하지 않는 요청입니다' }, 405);
    }

    const dbUrl = cleanUrl(env.DATABASE_URL);
    let sql;
    try { sql = neon(dbUrl); } catch { return json({ error: BAD_URL }, 503); }
    const run = (queries) => sql.transaction(queries.map((q) => sql.query(q.text, q.params || [])));
    const { status, data } = await handleApi({ method: request.method, path: url.pathname.slice(5), body, run });
    if (data && data.error) data.error = redact(data.error, dbUrl);
    return json(data, status);
  },
};
