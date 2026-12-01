// Cloudflare Worker: /api/* 요청은 NeonDB로, 나머지는 public/ 폴더의 화면 파일로 보냅니다.
// 필요한 환경변수 (Cloudflare > Worker > Settings > Variables and Secrets):
//   DATABASE_URL  Neon 연결 문자열 (Secret으로 저장)
//   APP_KEY       선택. 넣으면 화면에서 이 접속 키를 입력해야 데이터에 접근할 수 있습니다 (Secret으로 저장)
import { neon } from '@neondatabase/serverless';
import { handleApi } from './core.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

// 접속 키를 시간 차이 없이 비교합니다
async function sameKey(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    if (env.APP_KEY && !(await sameKey(request.headers.get('x-app-key') || '', env.APP_KEY))) {
      return json({ error: '접속 키가 맞지 않습니다' }, 401);
    }
    if (!env.DATABASE_URL) return json({ error: 'DATABASE_URL 환경변수가 설정되지 않았습니다' }, 500);

    let body = null;
    if (request.method === 'POST') {
      // 다른 사이트의 폼 전송을 막기 위해 JSON 요청만 받습니다
      if (!(request.headers.get('content-type') || '').includes('application/json')) return json({ error: 'JSON 요청만 받습니다' }, 415);
      if (+(request.headers.get('content-length') || 0) > 4_000_000) return json({ error: '요청이 너무 큽니다' }, 413);
      try { body = await request.json(); } catch { return json({ error: 'JSON 형식이 아닙니다' }, 400); }
    } else if (request.method !== 'GET') {
      return json({ error: '지원하지 않는 요청입니다' }, 405);
    }

    const sql = neon(env.DATABASE_URL);
    const run = (queries) => sql.transaction(queries.map((q) => sql.query(q.text, q.params || [])));
    const { status, data } = await handleApi({ method: request.method, path: url.pathname.slice(5), body, run });
    return json(data, status);
  },
};
