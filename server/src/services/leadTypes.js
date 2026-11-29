// Lead types are stored in the database (Admin → Lead Types). Reads are cached briefly because every inquiry checks them.
import { LeadType } from '../models/content.js';
import { SERVICE_TYPES } from '../config/permissions.js';
import { ApiError } from '../utils/http.js';

let cache = { at: 0, slugs: null };
const TTL = 30 * 1000;

export const invalidateLeadTypes = () => { cache = { at: 0, slugs: null }; };

async function slugs() {
  if (cache.slugs && Date.now() - cache.at < TTL) return cache.slugs;
  const rows = await LeadType.find().select('value isPublished').lean();
  // Before the first migration has run the table is empty: fall back to the built-in list so nothing breaks.
  const all = rows.length ? rows : SERVICE_TYPES.map((value) => ({ value, isPublished: true }));
  cache = { at: Date.now(), slugs: { all: new Set(all.map((r) => r.value)), active: new Set(all.filter((r) => r.isPublished).map((r) => r.value)) } };
  return cache.slugs;
}

// Public forms may only use active types; staff may also keep using a hidden one on existing leads.
export async function assertLeadType(value, { allowHidden = false } = {}) {
  if (value === undefined) return;
  const s = await slugs();
  if (!(allowHidden ? s.all : s.active).has(value)) throw ApiError.badRequest('Please choose a valid service');
}

export async function isKnownLeadType(value) {
  return (await slugs()).all.has(value);
}
