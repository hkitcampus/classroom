-- 강의장 사용 관리 · DB 업데이트 12: KDT 훈련직종(구분·산업분야·국기직종) + 확정·미확정 + 강사정보 목록 순서 + 시설 구분(강의실·회의실)·회의실 예약 + 강사·멘토 배정 + 덮어쓰기로 줄인 훈련시간 + 강의장 변경 + 목록 감추기 + 과정 정보 분리 + 수강생
-- Neon 콘솔 > SQL Editor 에 이 파일 내용 전체를 붙여넣고 Run 을 누르세요.
-- 여러 번 실행해도 안전합니다. 기존 과정·강사·배정·예약은 지우지 않습니다.
-- 002~011을 아직 하지 않았어도 이 파일 하나로 모두 적용됩니다.
-- 011까지 실행한 DB라면 이번에 새로 생기는 것은 과정 정보 표의 kdt_group·kdt_field·kdt_job(KDT 훈련직종) 열 세 개뿐입니다.
-- 011을 아직 하지 않았다면 배정 표의 tentative(미확정) 열도 함께 생기고, 기존 배정은 모두 '확정'으로 남습니다.

BEGIN;

-- 1) 대면·비대면 구조 (002와 같음, 이미 있으면 건너뜀)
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
UPDATE courses SET room_id = NULL WHERE delivery = 'online' AND room_id IS NOT NULL;

-- 2) 과정 정보 테이블 (사업명·과정명·현황표용·총시간·단가, 과정 코드)
CREATE TABLE IF NOT EXISTS programs (
  id           text PRIMARY KEY,
  code         text NOT NULL DEFAULT '',
  business     text NOT NULL DEFAULT '기타',
  name         text NOT NULL,
  short_name   text NOT NULL DEFAULT '',
  total_hours  numeric(7,2) NOT NULL CHECK (total_hours > 0),
  unit_price   integer CHECK (unit_price >= 0),
  is_sample    boolean NOT NULL DEFAULT false,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now()
);

-- 3) 배정(courses)이 어느 과정 정보인지 가리키는 열
ALTER TABLE courses ADD COLUMN IF NOT EXISTS program_id text REFERENCES programs(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS courses_program_idx ON courses (program_id);

-- 4) 기존 과정 → 과정 정보 만들기 (과정명·총시간이 같으면 하나로 묶음, 사업명은 '기타', 단가는 미정)
WITH grp AS (
  SELECT c.name, c.total_hours,
         (array_agg(c.short_name ORDER BY c.start_date DESC NULLS LAST, c.created_at DESC))[1] AS short_name,
         bool_and(c.is_sample) AS is_sample,
         min(c.created_at) AS first_at
  FROM courses c
  WHERE c.program_id IS NULL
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

UPDATE courses c
SET program_id = p.id
FROM programs p
WHERE c.program_id IS NULL
  AND p.id = 'P' || left(md5(c.name || '|' || c.total_hours::text), 12);

-- 5) 과정 관리(배정)의 수강생 수: 훈련비 = 단가 × 시간 × 수강생
ALTER TABLE courses ADD COLUMN IF NOT EXISTS trainees integer;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'courses_trainees_check') THEN
    ALTER TABLE courses ADD CONSTRAINT courses_trainees_check CHECK (trainees IS NULL OR trainees >= 0);
  END IF;
END $$;

-- 6) 목록 감추기: 과정 관리·과정 정보·강의장 정보 목록에서 숨긴 항목 (현황표에는 그대로 보임)
ALTER TABLE courses  ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;
ALTER TABLE programs ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;
ALTER TABLE rooms    ADD COLUMN IF NOT EXISTS hidden boolean NOT NULL DEFAULT false;

-- 7) 강의장 변경: 과정 중간에 강의장을 옮기는 날짜(하루·기간·과정 끝까지)와 옮겨 갈 강의장
--    end_day 가 비어 있으면 과정이 끝날 때까지입니다. 같은 날에 여러 변경이 겹치면 시작일이 늦은 것이 적용됩니다
CREATE TABLE IF NOT EXISTS course_room_moves (
  course_id  text NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  start_day  date NOT NULL,
  end_day    date CHECK (end_day IS NULL OR end_day >= start_day),
  room_id    text NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  memo       text NOT NULL DEFAULT '',
  PRIMARY KEY (course_id, start_day)
);
CREATE INDEX IF NOT EXISTS course_room_moves_room_idx ON course_room_moves (room_id);

-- 8) 덮어쓰기로 줄인 훈련시간: 감춘 과정을 다시 보이게 하며 '덮어쓰기'를 고르면,
--    겹친 기존 과정은 겹친 날만큼 교육기간을 줄입니다. 배정 과정의 총 훈련시간 = 과정 정보 훈련시간 − cut_hours
ALTER TABLE courses ADD COLUMN IF NOT EXISTS cut_hours numeric(7,2) NOT NULL DEFAULT 0 CHECK (cut_hours >= 0);

-- 9) 강사·멘토: 명단(instructors)과 배정 과정의 날짜별 투입(course_staff)
-- 강사·멘토 명단 (강사정보 메뉴)
CREATE TABLE IF NOT EXISTS instructors (
  id          text PRIMARY KEY,
  name        text NOT NULL,
  job         text NOT NULL DEFAULT '',   -- 교육직무
  org         text NOT NULL DEFAULT '',   -- 소속
  title       text NOT NULL DEFAULT '',   -- 직책
  updated_at  timestamptz NOT NULL DEFAULT now()
);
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

-- 10) 시설 구분: 시설 정보의 '구분'(강의실·회의실). 회의실은 rooms.kind = 'meeting'
ALTER TABLE rooms DROP CONSTRAINT IF EXISTS rooms_kind_check;
ALTER TABLE rooms ADD CONSTRAINT rooms_kind_check CHECK (kind IN ('room', 'temp', 'meeting'));

-- 11) 회의실 예약: 회의실·사용일(시작~끝)·사용자·사용목적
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

-- 12) 강사정보 목록 순서 (끌어서 바꾼 순서를 저장)
ALTER TABLE instructors ADD COLUMN IF NOT EXISTS sort_order integer NOT NULL DEFAULT 0;

-- 13) 확정·미확정 (미확정이면 현황표·타임라인에서 점 무늬로 구분, 기능은 같음)
ALTER TABLE courses ADD COLUMN IF NOT EXISTS tentative boolean NOT NULL DEFAULT false;

-- 14) KDT 훈련직종 (2026 K-디지털 트레이닝 훈련직종(전략산업 분야) 연계표: 구분 · 산업분야 · 국기직종)
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_group text NOT NULL DEFAULT '';
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_field text NOT NULL DEFAULT '';
ALTER TABLE programs ADD COLUMN IF NOT EXISTS kdt_job   text NOT NULL DEFAULT '';

-- 화면에 바뀐 내용이 바로 보이도록 변경 번호를 올립니다
UPDATE app_meta SET revision = revision + 1, updated_at = now() WHERE id = 1;

COMMIT;

-- 확인: '연결 안 된 배정'이 0이고 '수강생 열'·'감추기 열'·'강의장 변경 표'·'줄인 시간 열'·'강사 표'·'회의실 예약 표'·'강사 순서 열'·'미확정 열'·'훈련직종 열'이 모두 있음이면 끝입니다
SELECT (SELECT count(*) FROM programs) AS "과정 정보",
       (SELECT count(*) FROM courses) AS "배정",
       (SELECT count(*) FROM courses WHERE program_id IS NULL) AS "연결 안 된 배정",
       CASE WHEN EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'courses' AND column_name = 'trainees') THEN '있음' ELSE '없음' END AS "수강생 열",
       CASE WHEN (SELECT count(*) FROM information_schema.columns WHERE column_name = 'hidden' AND table_name IN ('courses', 'programs', 'rooms')) = 3 THEN '있음' ELSE '없음' END AS "감추기 열",
       CASE WHEN to_regclass('public.course_room_moves') IS NOT NULL THEN '있음' ELSE '없음' END AS "강의장 변경 표",
       CASE WHEN EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'courses' AND column_name = 'cut_hours') THEN '있음' ELSE '없음' END AS "줄인 시간 열",
       CASE WHEN to_regclass('public.instructors') IS NOT NULL AND to_regclass('public.course_staff') IS NOT NULL THEN '있음' ELSE '없음' END AS "강사 표",
       CASE WHEN to_regclass('public.room_bookings') IS NOT NULL THEN '있음' ELSE '없음' END AS "회의실 예약 표",
       CASE WHEN EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'instructors' AND column_name = 'sort_order') THEN '있음' ELSE '없음' END AS "강사 순서 열",
       CASE WHEN EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'courses' AND column_name = 'tentative') THEN '있음' ELSE '없음' END AS "미확정 열",
       CASE WHEN (SELECT count(*) FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'programs' AND column_name IN ('kdt_group', 'kdt_field', 'kdt_job')) = 3 THEN '있음' ELSE '없음' END AS "훈련직종 열";
