import { setHidden } from '../../../../lib/db.mjs';
import { json, body, handle, isAdmin } from '../../_util.mjs';
export const POST = handle(async (req, { params }) => {
  if (!isAdmin(req)) return json({ error: 'unauthorized' }, 401);
  const ok = setHidden((await params).id, Boolean((await body(req)).hidden));
  return ok ? json({ ok: true }) : json({ error: 'not-found' }, 404);
});
