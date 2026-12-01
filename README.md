# 강의장 사용 관리 (Cloudflare Workers + NeonDB)

강의장 현황표, 과정 정보, 임시 편성, 공휴일을 NeonDB(PostgreSQL)에 저장하는 웹 프로그램입니다.
같은 주소로 접속한 사람은 모두 같은 데이터를 보고, 다른 사람이 바꾼 내용은 1분마다(또는 탭으로 돌아올 때) 불러옵니다.

## 폴더 구성

| 경로 | 내용 |
| --- | --- |
| `public/index.html` | 화면(현황표·과정 관리·강의장 정보·임시 편성·공휴일). DB가 없으면 브라우저 저장 모드로 동작 |
| `src/worker.js` | Cloudflare Worker. `/api/*`는 NeonDB로, 나머지는 `public/` 파일로 연결 |
| `src/core.js` | API 처리와 SQL (입력값 검사 포함) |
| `db/schema.sql` | 테이블 생성 + 기본 강의장 7곳 + 2025~2030 공휴일 |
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
- 같은 항목을 두 사람이 동시에 고치면 나중에 저장한 쪽이 남습니다.
- 화면 설정(열 너비, 표시 기간 등)은 각자 브라우저에만 저장됩니다.
