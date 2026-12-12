import { publicTruths } from '../../../lib/db.mjs';
import { json, handle } from '../_util.mjs';
export const dynamic = 'force-dynamic';
export const GET = handle(() => json({ truths: publicTruths() }));
