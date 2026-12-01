-- 강의장 사용 관리 · DB 업데이트 002: 대면·비대면 구분
-- 이미 운영 중인 DB에만 실행합니다. (새로 설치할 때는 schema.sql 에 들어 있습니다)
-- Neon 콘솔 > SQL Editor 에 이 파일 내용 전체를 붙여넣고 Run 을 누르세요.
-- 여러 번 실행해도 안전합니다. 기존 과정과 특정일 교육시간은 모두 '대면'(face)으로 채워집니다.

BEGIN;

-- 1) 과정의 교육 방식: face(대면) | online(비대면)
ALTER TABLE courses ADD COLUMN IF NOT EXISTS delivery text NOT NULL DEFAULT 'face';

-- 2) 특정일 교육시간에 방식 추가, 시간은 비워 둘 수 있게(비우면 1일 훈련시간 사용)
ALTER TABLE course_hour_overrides ADD COLUMN IF NOT EXISTS delivery text NOT NULL DEFAULT 'face';
ALTER TABLE course_hour_overrides ALTER COLUMN hours DROP NOT NULL;

-- 3) 허용 값 제한 (이미 있으면 건너뜀)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'courses_delivery_check') THEN
    ALTER TABLE courses ADD CONSTRAINT courses_delivery_check CHECK (delivery IN ('face', 'online'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'course_hour_overrides_delivery_check') THEN
    ALTER TABLE course_hour_overrides ADD CONSTRAINT course_hour_overrides_delivery_check CHECK (delivery IN ('face', 'online'));
  END IF;
END $$;

-- 4) 비대면 과정은 강의장을 쓰지 않습니다
UPDATE courses SET room_id = NULL WHERE delivery = 'online' AND room_id IS NOT NULL;

COMMIT;

-- 확인: 아래 4줄이 보이면 성공입니다
-- courses.delivery / course_hour_overrides.delivery = NO, 'face'
-- course_hour_overrides.hours = YES (비워 둘 수 있음)
SELECT table_name, column_name, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND ((table_name = 'courses' AND column_name = 'delivery')
    OR (table_name = 'course_hour_overrides' AND column_name IN ('delivery', 'hours')))
ORDER BY table_name, column_name;
