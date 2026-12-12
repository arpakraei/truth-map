export const json = (data, status = 200) => Response.json(data, { status });

export async function body(req) {
  try { return await req.json(); } catch { return {}; }
}

export function handle(fn) {
  return async (req, ctx) => {
    try { return await fn(req, ctx); } catch (e) { console.error(e); return json({ error: 'server' }, 500); }
  };
}

export function isAdmin(req) {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw) && req.headers.get('x-admin-password') === pw;
}
