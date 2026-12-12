import { addTruth } from '../../../lib/db.mjs';
import { validateTruth } from '../../../lib/validate.mjs';
import { json, body, handle } from '../_util.mjs';
export const POST = handle(async (req) => {
  const { errors, value } = validateTruth(await body(req));
  if (errors.length) return json({ error: 'invalid', fields: errors }, 400);
  return json({ id: addTruth(value) });
});
