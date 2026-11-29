// Admin-written translations. A record keeps its English fields and an optional `i18n` object:
//   { ru: { title: '…', features: ['…'], faqs: [{ question: '…', answer: '…' }] }, zh: { … } }
// For a visitor reading Russian or Chinese the translated, non-empty values are merged over the English ones.
// Empty translations fall back to English, and fields that are not text (images, slugs, prices …) can never be replaced.
export const TRANSLATION_LANGS = ['ru', 'zh'];

const LOCKED = /^(_id|id|slug|image|images|logo|ogImage|icon|url|youtubeId|serviceType|value|category|kind|currency|feeCurrency|availability|status|email|phone|whatsapp|mapUrl)$/;

function merge(orig, tr) {
  if (Array.isArray(orig) && Array.isArray(tr)) return orig.map((o, i) => (i < tr.length ? merge(o, tr[i]) : o));
  if (orig && typeof orig === 'object' && !Array.isArray(orig) && !(orig instanceof Date) && tr && typeof tr === 'object' && !Array.isArray(tr)) {
    const out = { ...orig };
    for (const k of Object.keys(tr)) if (!LOCKED.test(k) && k in orig) out[k] = merge(orig[k], tr[k]);
    return out;
  }
  if (typeof orig === 'string' && typeof tr === 'string' && tr.trim()) return tr;
  return orig;
}

export function localize(item, lang) {
  if (!item) return item;
  const { i18n, ...rest } = item;
  const tr = TRANSLATION_LANGS.includes(lang) ? i18n?.[lang] : null;
  return tr ? merge(rest, tr) : rest;
}

// Extra select so list queries (which often use an inclusive field list) still load the translations.
export const withI18nSelect = (select) => (!select ? '' : select.trim().startsWith('-') ? select : `${select} i18n`);
