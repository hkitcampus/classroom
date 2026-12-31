-- 강의장 사용 관리 · NeonDB 스키마
-- Neon 콘솔 > SQL Editor 에 이 파일 내용 전체를 붙여넣고 Run 을 누르세요.
-- 여러 번 실행해도 안전합니다. 이미 있는 테이블과 데이터는 그대로 둡니다.

-- 시설 (kind = 'room' 강의실, 'meeting' 회의실, 'temp' 임시 강의장)
CREATE TABLE IF NOT EXISTS rooms (
  id          text PRIMARY KEY,
  kind        text NOT NULL DEFAULT 'room' CHECK (kind IN ('room', 'temp', 'meeting')),
  name        text NOT NULL,
  capacity    integer CHECK (capacity >= 0),
  area        numeric(8,2) CHECK (area >= 0),
  room_no     text NOT NULL DEFAULT '',
  sort_order  integer NOT NULL DEFAULT 0,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- 과정 정보: 사업명(KDT·KND·KDC·일경험·기타), 과정명, 현황표용 이름, 총시간, 단가, 과정 코드
CREATE TABLE IF NOT EXISTS programs (
  id           text PRIMARY KEY,
  code         text NOT NULL DEFAULT '',
  business     text NOT NULL DEFAULT '기타',
  name         text NOT NULL,
  short_name   text NOT NULL DEFAULT '',
  total_hours  numeric(7,2) NOT NULL CHECK (total_hours > 0),
  unit_price   integer CHECK (unit_price >= 0),
  is_sample    boolean NOT NULL DEFAULT false,
  kdt_group    text NOT NULL DEFAULT '',   -- KDT 훈련직종 연계표: 구분 (디지털·첨단제조·미래유망)
  kdt_field    text NOT NULL DEFAULT '',   -- 산업분야 (전략산업 분야, 신기술 분야)
  kdt_job      text NOT NULL DEFAULT '',   -- 국기직종 (舊 국가기간전략산업직종)
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

-- 과정 관리(배정): 과정 정보(program_id)를 회차별로 강의장에 배정 (room_id 가 비어 있으면 미배정)
-- name·short_name·total_hours 는 과정 정보의 값을 함께 저장해 둔 사본입니다
-- 과정의 교육 방식: delivery = 'face'(대면) | 'online'(비대면, 강의장 없음)
CREATE TABLE IF NOT EXISTS courses (
  id           text PRIMARY KEY,
  name         text NOT NULL,
  short_name   text NOT NULL DEFAULT '',
  cohort       text NOT NULL DEFAULT '',
  total_hours  numeric(7,2) NOT NULL CHECK (total_hours > 0),
  daily_hours  numeric(5,2) NOT NULL CHECK (daily_hours > 0 AND daily_hours <= 24),
  color        text NOT NULL DEFAULT '#1240e0',
  room_id      text REFERENCES rooms(id) ON DELETE SET NULL,
  start_date   date,
  memo         text NOT NULL DEFAULT '',
  is_sample    boolean NOT NULL DEFAULT false,
  delivery     text NOT NULL DEFAULT 'face' CHECK (delivery IN ('face', 'online')),
  program_id   text REFERENCES programs(id) ON DELETE SET NULL,
  trainees     integer CHECK (trainees IS NULL OR trainees >= 0),
  hidden       boolean NOT NULL DEFAULT false,
  cut_hours    numeric(7,2) NOT NULL DEFAULT 0 CHECK (cut_hours >= 0),
  tentative    boolean NOT NULL DEFAULT false,   -- 미확정 일정 (현황표·타임라인 모양만 다름)
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS courses_room_idx ON courses (room_id);

-- 과정별 휴강일 (훈련일에서 제외)
CREATE TABLE IF NOT EXISTS course_off_days (
  course_id  text NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  day        date NOT NULL,
  memo       text NOT NULL DEFAULT '',
  PRIMARY KEY (course_id, day)
);

-- 과정별 특정일 교육시간·방식 (hours 가 비어 있으면 1일 훈련시간, 주말·공휴일이면 보강일)
CREATE TABLE IF NOT EXISTS course_hour_overrides (
  course_id  text NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  day        date NOT NULL,
  hours      numeric(5,2) CHECK (hours >= 0 AND hours <= 24),
  memo       text NOT NULL DEFAULT '',
  delivery   text NOT NULL DEFAULT 'face' CHECK (delivery IN ('face', 'online')),
  PRIMARY KEY (course_id, day)
);

-- 과정별 강의장 변경: start_day 부터 end_day 까지(비어 있으면 과정이 끝날 때까지) room_id 강의장에서 진행
-- 같은 날에 여러 변경이 겹치면 시작일이 늦은 것이 적용됩니다
CREATE TABLE IF NOT EXISTS course_room_moves (
  course_id  text NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  start_day  date NOT NULL,
  end_day    date CHECK (end_day IS NULL OR end_day >= start_day),
  room_id    text NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  memo       text NOT NULL DEFAULT '',
  PRIMARY KEY (course_id, start_day)
);
CREATE INDEX IF NOT EXISTS course_room_moves_room_idx ON course_room_moves (room_id);

-- 공휴일 (종료일 계산과 현황표 '구분' 열에 사용)
CREATE TABLE IF NOT EXISTS holidays (
  day   date PRIMARY KEY,
  name  text NOT NULL
);

-- 변경 번호: 저장할 때마다 1씩 올라가며, 다른 사용자의 변경을 알아채는 데 씁니다
CREATE TABLE IF NOT EXISTS app_meta (
  id          integer PRIMARY KEY CHECK (id = 1),
  revision    bigint NOT NULL DEFAULT 0,
  updated_at  timestamptz NOT NULL DEFAULT now()
);
INSERT INTO app_meta (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 이전 버전 DB를 최신 구조로 맞춥니다 (이미 최신이면 아무것도 바꾸지 않습니다)
ALTER TABLE courses ADD COLUMN IF NOT EXISTS delivery text NOT NULL DEFAULT 'face';
ALTER TABLE course_hour_overrides ADD COLUMN IF NOT EXISTS delivery text NOT NULL DEFAULT 'face';
ALTER TABLE course_hour_overrides ALTER COLUMN hours DROP NOT NULL;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'courses_delivery_check') THEN
    ALTER TABLE courses ADD CONSTRAINT courses_delivery_check CHECK (delivery IN ('face', 'online'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'course_hour_overrides_delivery_check') THEN
    ALTER TABLE course_hour_overrides ADD CONSTRAINT course_hour_overrides_delivery_check CHECK (delivery IN ('face', 'online'));
  END IF;
END $$;
ALTER TABLE courses ADD COLUMN IF NOT EXISTS program_id text REFERENCES programs(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS courses_program_idx ON courses (program_id);
ALTER TABLE courses ADD COLUMN IF NOT EXISTS trainees integer CHECK (trainees IS NULL OR trainees >= 0);
ALTER TABLE courses  ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;
ALTER TABLE programs ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_group text NOT NULL DEFAULT '';
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_field text NOT NULL DEFAULT '';
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_job   text NOT NULL DEFAULT '';
ALTER TABLE rooms    ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;
-- 덮어쓰기로 줄인 훈련시간(시간). 배정 과정의 총 훈련시간 = 과정 정보 훈련시간 − 이 값
ALTER TABLE courses  ADD COLUMN IF NOT EXISTS cut_hours numeric(7,2) NOT NULL DEFAULT 0 CHECK (cut_hours >= 0);
ALTER TABLE courses  ADD COLUMN IF NOT EXISTS tentative boolean NOT NULL DEFAULT false;

-- 강사·멘토 명단 (강사정보 메뉴)
CREATE TABLE IF NOT EXISTS instructors (
  id          text PRIMARY KEY,
  name        text NOT NULL,
  job         text NOT NULL DEFAULT '',   -- 교육직무
  org         text NOT NULL DEFAULT '',   -- 소속
  title       text NOT NULL DEFAULT '',   -- 직책
  sort_order  integer NOT NULL DEFAULT 0, -- 강사정보 목록 순서
  updated_at  timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE instructors ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0;
-- 배정 과정의 날짜별 강사·멘토 투입 (hours가 비어 있으면 그날 훈련시간 전체)
CREATE TABLE IF NOT EXISTS course_staff (
  course_id     text NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  day           date NOT NULL,
  instructor_id text NOT NULL REFERENCES instructors(id) ON DELETE CASCADE,
  role          text NOT NULL DEFAULT 'lecturer' CHECK (role IN ('lecturer', 'mentor')),
  hours         numeric(4,2) CHECK (hours IS NULL OR (hours > 0 AND hours <= 24)),
  PRIMARY KEY (course_id, day, instructor_id, role)
);
CREATE INDEX IF NOT EXISTS course_staff_person_idx ON course_staff (instructor_id, day);
-- 시설 구분: 예전 DB의 구분 제약(강의실·임시)을 회의실까지 받도록 새로 맞춥니다
ALTER TABLE rooms DROP CONSTRAINT IF EXISTS rooms_kind_check;
ALTER TABLE rooms ADD CONSTRAINT rooms_kind_check CHECK (kind IN ('room', 'temp', 'meeting'));
-- 회의실 예약 (회의실 관리·회의실 현황표·타임라인)
CREATE TABLE IF NOT EXISTS room_bookings (
  id          text PRIMARY KEY,
  room_id     text NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  start_day   date NOT NULL,
  end_day     date NOT NULL,
  user_name   text NOT NULL DEFAULT '',   -- 사용자
  purpose     text NOT NULL DEFAULT '',   -- 사용목적
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CHECK (end_day >= start_day)
);
CREATE INDEX IF NOT EXISTS room_bookings_room_idx ON room_bookings (room_id, start_day);
-- 과정 정보와 연결되지 않은 기존 과정은 과정명·총시간이 같은 것끼리 과정 정보 하나로 묶어 연결합니다
WITH grp AS (
  SELECT c.name, c.total_hours,
         (array_agg(c.short_name ORDER BY c.start_date DESC NULLS LAST, c.created_at DESC))[1] AS short_name,
         bool_and(c.is_sample) AS is_sample, min(c.created_at) AS first_at
  FROM courses c WHERE c.program_id IS NULL
    AND NOT EXISTS (SELECT 1 FROM programs p WHERE p.id = 'P' || left(md5(c.name || '|' || c.total_hours::text), 12))
  GROUP BY c.name, c.total_hours
), base AS (
  SELECT coalesce(max(substring(code FROM '^P-([0-9]+)$')::int), 0) AS n FROM programs
)
INSERT INTO programs (id, code, business, name, short_name, total_hours, unit_price, is_sample)
SELECT 'P' || left(md5(g.name || '|' || g.total_hours::text), 12),
       'P-' || lpad((base.n + row_number() OVER (ORDER BY g.first_at, g.name))::text, 3, '0'),
       '기타', g.name, g.short_name, g.total_hours, NULL, g.is_sample
FROM grp g CROSS JOIN base
ON CONFLICT (id) DO NOTHING;
UPDATE courses c SET program_id = p.id FROM programs p
WHERE c.program_id IS NULL AND p.id = 'P' || left(md5(c.name || '|' || c.total_hours::text), 12);

-- 기본 강의장: rooms 테이블이 비어 있을 때만 넣습니다
INSERT INTO rooms (id, kind, name, capacity, area, room_no, sort_order)
SELECT * FROM (VALUES
  ('R1', 'room', '1강의실', 30, 62, '401호', 0),
  ('R2', 'room', '2강의실', 40, 80, '401호', 1),
  ('R3', 'room', '3강의실', 20, 64, '402호', 2),
  ('R4', 'room', '4강의실', 20, 69, '511호', 3),
  ('R5', 'room', '5강의실', 40, 85, '611호', 4),
  ('R6', 'room', '6강의실', 40, 92, '1101호', 5),
  ('R7', 'room', '실험실', 30, 90, '510호', 6),
  ('T1', 'temp', '임시 A', NULL, NULL, '', 0),
  ('T2', 'temp', '임시 B', NULL, NULL, '', 1)
) AS v (id, kind, name, capacity, area, room_no, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM rooms);

-- 기본 공휴일 2025~2030 (2029~2030년은 음력·대체공휴일 규칙으로 계산한 예상일, 선거일 미포함)
INSERT INTO holidays (day, name) VALUES
  ('2025-01-01','신정'), ('2025-01-27','징검다리'), ('2025-01-28','설'), ('2025-01-29','설'), ('2025-01-30','설'), ('2025-01-31','징검다리'),
  ('2025-03-01','삼일절'), ('2025-03-03','대체공휴일'), ('2025-05-01','노동절'), ('2025-05-02','징검다리'), ('2025-05-05','어린이날'), ('2025-05-06','대체공휴일'),
  ('2025-06-06','현충일'), ('2025-08-15','광복절'), ('2025-10-03','개천절'), ('2025-10-06','추석'), ('2025-10-07','추석'), ('2025-10-08','대체휴가'),
  ('2025-10-09','한글날'), ('2025-12-25','성탄절'), ('2026-01-01','신정'), ('2026-02-16','설'), ('2026-02-17','설'), ('2026-02-18','설'),
  ('2026-03-01','삼일절'), ('2026-03-02','대체공휴일'), ('2026-05-05','어린이날'), ('2026-05-25','석탄절 대체'), ('2026-06-03','지방선거'), ('2026-06-06','현충일'),
  ('2026-07-17','제헌절'), ('2026-08-15','광복절'), ('2026-08-17','대체휴일'), ('2026-09-24','추석'), ('2026-09-25','추석'), ('2026-09-26','추석'),
  ('2026-10-03','개천절'), ('2026-10-05','대체휴일'), ('2026-10-09','한글날'), ('2026-12-25','성탄절'), ('2027-01-01','신정'), ('2027-02-06','설'),
  ('2027-02-07','설'), ('2027-02-08','설'), ('2027-02-09','대체휴일'), ('2027-03-01','삼일절'), ('2027-05-01','노동절'), ('2027-05-03','대체휴일'),
  ('2027-05-05','어린이날'), ('2027-05-13','석탄절'), ('2027-06-06','현충일'), ('2027-07-17','제헌절'), ('2027-07-19','대체휴일'), ('2027-08-15','광복절'),
  ('2027-08-16','대체휴일'), ('2027-09-14','추석'), ('2027-09-15','추석'), ('2027-09-16','추석'), ('2027-10-03','개천절'), ('2027-10-04','대체휴일'),
  ('2027-10-09','한글날'), ('2027-10-11','대체휴일'), ('2027-12-25','성탄절'), ('2027-12-27','대체휴일'), ('2028-01-01','신정'), ('2028-01-26','설'),
  ('2028-01-27','설'), ('2028-01-28','설'), ('2028-03-01','삼일절'), ('2028-04-12','총선'), ('2028-05-01','노동절'), ('2028-05-02','석탄절'),
  ('2028-05-05','어린이날'), ('2028-06-06','현충일'), ('2028-07-17','제헌절'), ('2028-08-15','광복절'), ('2028-10-02','추석'), ('2028-10-03','추석'),
  ('2028-10-04','추석'), ('2028-10-05','대체휴일'), ('2028-10-09','한글날'), ('2028-12-25','성탄절'), ('2029-01-01','신정'), ('2029-02-12','설'),
  ('2029-02-13','설'), ('2029-02-14','설'), ('2029-03-01','삼일절'), ('2029-05-01','노동절'), ('2029-05-05','어린이날'), ('2029-05-07','대체휴일'),
  ('2029-05-20','석탄절'), ('2029-05-21','대체휴일'), ('2029-06-06','현충일'), ('2029-07-17','제헌절'), ('2029-08-15','광복절'), ('2029-09-21','추석'),
  ('2029-09-22','추석'), ('2029-09-23','추석'), ('2029-09-24','대체휴일'), ('2029-10-03','개천절'), ('2029-10-09','한글날'), ('2029-12-25','성탄절'),
  ('2030-01-01','신정'), ('2030-02-02','설'), ('2030-02-03','설'), ('2030-02-04','설'), ('2030-02-05','대체휴일'), ('2030-03-01','삼일절'),
  ('2030-05-01','노동절'), ('2030-05-05','어린이날'), ('2030-05-06','대체휴일'), ('2030-05-09','석탄절'), ('2030-06-06','현충일'), ('2030-07-17','제헌절'),
  ('2030-08-15','광복절'), ('2030-09-11','추석'), ('2030-09-12','추석'), ('2030-09-13','추석'), ('2030-10-03','개천절'), ('2030-10-09','한글날'),
  ('2030-12-25','성탄절')
ON CONFLICT (day) DO NOTHING;
