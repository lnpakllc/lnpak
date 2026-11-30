import { ApiError, asyncHandler, ok } from '../utils/http.js';
import { audit } from '../middleware/common.js';
import { Setting } from '../models/system.js';
import { CONTENT_TYPES } from './contentController.js';
import { provider, fillI18n, pendingCount } from '../services/translate.js';

const TYPES = ['settings', ...Object.keys(CONTENT_TYPES)];
const BUDGET_MS = 7000; // stay well inside a serverless time limit; the admin page simply calls again for the rest

const need = () => { if (!provider()) throw ApiError.badRequest('Automatic translation is not set up. Add DEEPL_API_KEY (or ANTHROPIC_API_KEY) to the API project and redeploy.'); };

export const translateStatus = asyncHandler(async (_req, res) => {
  ok(res, { provider: provider(), types: TYPES });
});

// Translate the English text of one form (not saved yet) so the admin can review it.
export const translateRecord = asyncHandler(async (req, res) => {
  need();
  const { values, i18n, overwrite } = req.body || {};
  if (!values || typeof values !== 'object') throw ApiError.badRequest('Nothing to translate');
  const { i18n: out, translated, complete } = await fillI18n(values, i18n, { overwrite: !!overwrite, deadline: Date.now() + 25000 });
  ok(res, { i18n: out, translated, complete });
});

// Translate every record of one content type (or the website settings), a few at a time.
export const translateBatch = asyncHandler(async (req, res) => {
  need();
  const { type, overwrite = false, startedAt = 0 } = req.body || {};
  if (!TYPES.includes(type)) throw ApiError.badRequest('Unknown content type');
  const isSettings = type === 'settings';
  const Model = isSettings ? Setting : CONTENT_TYPES[type].Model;
  const docs = await Model.find(isSettings ? { key: 'site' } : {}).lean();

  const queue = [];
  for (const d of docs) {
    const { i18n, ...rec } = d;
    if (overwrite && i18n?._at && new Date(i18n._at).getTime() >= startedAt) continue; // already redone in this run
    if (pendingCount(rec, i18n, overwrite) > 0) queue.push({ d, rec, i18n });
  }

  const deadline = Date.now() + BUDGET_MS;
  let done = 0; let translated = 0; let error = '';
  for (const { d, rec, i18n } of queue) {
    if (Date.now() > deadline) break;
    try {
      const r = await fillI18n(rec, i18n, { overwrite, deadline: Date.now() + BUDGET_MS });
      await Model.updateOne({ _id: d._id }, { $set: { i18n: r.i18n } });
      translated += r.translated;
      if (r.complete) done += 1;
    } catch (e) { error = e.message; break; }
  }
  if (error && !done) throw ApiError.badRequest(error);
  await audit(req, 'translate.batch', type, null, { records: done, strings: translated });
  ok(res, { type, translated, remaining: Math.max(0, queue.length - done), error: error || undefined });
});
