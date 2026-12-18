// GET /api/restore -> the owner's notebook (notes + note groups) from the app's first version.
// The data lives in the private RESTORE_NOTEBOOK env var (JSON or base64 JSON: {owner, notes, noteGroups}),
// never in this public repo, and is served only to the owner's own sync code.
import { json, userDir } from './_lib.js';

export async function GET(request) {
  const raw = process.env.RESTORE_NOTEBOOK;
  if (!raw) return json(404, { error: 'none' });
  let d;
  try { d = JSON.parse(raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8')); } catch (e) { return json(404, { error: 'none' }); }
  if (!d || userDir(request) !== d.owner) return json(404, { error: 'none' });
  return json(200, { notes: d.notes || [], noteGroups: d.noteGroups || [] });
}
