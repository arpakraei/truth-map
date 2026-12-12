import { allTruths } from '../../../lib/db.mjs';
import { json, handle, isAdmin } from '../_util.mjs';
export const dynamic = 'force-dynamic';
export const GET = handle(async (req) => (isAdmin(req) ? json({ truths: allTruths() }) : json({ error: 'unauthorized' }, 401)));
