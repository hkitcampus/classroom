# 강의장 사용 관리 (Cloudflare Workers + NeonDB)

강의장 현황표, 과정 정보(사업명·과정명·현황표용·총시간·단가), 과정 관리(회차별 강의장 배정·수강생·사업별 훈련비 계산), 임시 편성, 공휴일을 NeonDB(PostgreSQL)에 저장하는 웹 프로그램입니다.
과정마다 대면·비대면을 고를 수 있고, 대면 과정끼리는 같은 날 같은 강의장에 배정할 수 없습니다.
같은 주소로 접속한 사람은 모두 같은 데이터를 보고, 다른 사람이 바꾼 내용은 1분마다(또는 탭으로 돌아올 때) 불러옵니다.

## 폴더 구성

| 경로 | 내용 |
| --- | --- |
| `public/index.html` | 화면 뼈대(HTML). 탭·대화상자 구조와 글꼴·`style.css`·`app.js` 불러오기만 담습니다. 화면(현황표·과정 정보·과정 관리·강의장 정보·임시 편성·공휴일). 운영 데이터는 DB에만 저장. 파일로 열거나 claude.ai 안에서 열면 저장하지 않는 예시 화면 |
| `public/style.css` | 화면 디자인(CSS): 색·글꼴·간격·색상 테마 5개 |
| `public/app.js` | 화면 동작(JavaScript): 현황표 그리기, 배정·훈련비 계산, DB 저장·불러오기 |
| `public/classroom-board.jpg` | 링크를 카카오톡·슬랙 등에 보낼 때 보이는 미리보기 이미지 (직접 올리는 파일, 1200×630px 권장) |
| `src/worker.js` | Cloudflare Worker. `/api/*`는 NeonDB로, 나머지는 `public/` 파일로 연결 |
| `src/core.js` | API 처리와 SQL (입력값 검사 포함) |
| `db/schema.sql` | 테이블 생성 + 기본 강의장 7곳 + 2025~2030 공휴일 (새로 설치할 때, 최신 구조 포함) |
| `db/migrate-002-delivery.sql` | 이미 운영 중인 DB에 대면·비대면 구분을 추가하는 업데이트 SQL |
| `db/migrate-003-programs.sql` | 이미 운영 중인 DB에 과정 정보(programs)를 추가하고 기존 과정을 연결하는 업데이트 SQL (002 내용 포함) |
| `db/migrate-004-trainees.sql` | 과정 관리에 수강생 열을 추가하는 업데이트 SQL (002·003 내용 포함) |
| `db/migrate-005-hidden.sql` | 과정 관리·과정 정보·강의장 목록 감추기 열을 추가하는 업데이트 SQL (002~004 내용 포함) |
| `db/migrate-006-room-moves.sql` | 과정 중간에 강의장을 옮기는 ‘강의장 변경’ 표(course_room_moves)를 추가하는 업데이트 SQL (002~005 내용 포함, 이 파일 하나만 실행하면 최신 구조) |
| `wrangler.jsonc` | Worker 설정 (이름: `classroom-board`) |
| `.dev.vars.example` | 내 PC에서 실행할 때 쓰는 환경변수 예시 |

## 처음 설정

자세한 화면별 안내는 함께 전달한 문서 「강의장 사용 관리 · NeonDB 세팅 안내」를 따르세요. 요약하면:

1. Neon에서 프로젝트를 만들고 SQL Editor에서 `db/schema.sql` 전체를 실행합니다.
2. 이 폴더를 GitHub 저장소에 올립니다.
3. Cloudflare > Workers & Pages > Create application > GitHub 연결로 저장소를 가져옵니다.
   - Project name: `classroom-board` (다르게 하려면 `wrangler.jsonc`의 `name`도 같게 수정)
   - Build command: `npm ci` / Deploy command: `npx wrangler deploy`
4. Worker > Settings > Variables and Secrets에서 **Secret** 형식으로 추가합니다.
   - `DATABASE_URL`: Neon 연결 문자열
   - `APP_KEY`: (선택) 접속 키. 넣으면 처음 접속할 때 이 키를 물어봅니다.

## 내 PC에서 실행

```bash
npm ci
cp .dev.vars.example .dev.vars   # DATABASE_URL 값을 채웁니다
npx wrangler dev                 # http://localhost:8787
```

## API

| 요청 | 설명 |
| --- | --- |
| `GET /api/state` | 강의장·임시 강의장·과정(휴강일, 특정일 시간 포함)·공휴일·변경 번호 |
| `GET /api/revision` | 현재 변경 번호 (다른 사람의 변경 확인용) |
| `POST /api/sync` | 화면에서 바뀐 항목만 묶어서 저장. 한 트랜잭션으로 처리 후 최신 상태를 돌려줌 |
| `GET /api/health` | 연결 확인 |

`APP_KEY`를 설정하면 모든 API 요청에 `x-app-key` 헤더가 필요합니다.

## 주의

- `DATABASE_URL`(DB 비밀번호 포함)은 화면 코드나 GitHub에 올리지 말고 Cloudflare Secret에만 저장하세요. `.dev.vars`는 `.gitignore`에 들어 있습니다.
- 같은 항목을 두 사람이 동시에 고치면 먼저 저장된 DB 내용이 남고, 나중에 저장한 쪽에는 그 사실을 알려 줍니다.
- 운영 데이터(과정·강의장·공휴일·임시 편성)와 저장 대기 중인 변경은 브라우저에 남기지 않습니다. 브라우저에는 화면 설정(열 너비, 표시 기간, 색상 테마, 과정 목록 정렬과 직접 정한 순서)만 기기별로 저장됩니다.
- 접속 키는 탭을 닫으면 지워집니다(sessionStorage). 새 탭에서는 다시 입력합니다.
- DB 연결이 끊기면 화면이 '연결 끊김 · 읽기 전용'으로 바뀌고 편집이 막힙니다. 끊기기 직전 변경은 연결되면 자동 저장되며, 그 전에 창을 닫으면 사라집니다.
