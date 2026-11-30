import { env } from '../config/env.js';
import { TRANSLATION_LANGS } from '../utils/i18n.js';

// Machine translation of website content into Russian and Chinese.
// A record keeps its English text and gets `i18n: { ru: {…}, zh: {…} }` with the same shape, filled only where blank.

const LANG_NAME = { ru: 'Russian', zh: 'Simplified Chinese' };
const DEEPL_CODE = { ru: 'RU', zh: 'ZH-HANS' };

const maxChars = () => (provider() === 'deepl' ? 5000 : 1800);
const maxItems = () => (provider() === 'deepl' ? 40 : 12);

export const provider = () => (env.translate.deeplKey ? 'deepl' : env.translate.anthropicKey ? 'anthropic' : null);

// ---- providers ----
async function deepl(texts, lang) {
  const key = env.translate.deeplKey;
  const host = key.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
  const out = [];
  for (let i = 0; i < texts.length; i += 40) {
    const r = await fetch(`https://${host}/v2/translate`, {
      method: 'POST',
      headers: { Authorization: `DeepL-Auth-Key ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: texts.slice(i, i + 40), source_lang: 'EN', target_lang: DEEPL_CODE[lang], preserve_formatting: true }),
    });
    if (!r.ok) throw new Error(`DeepL error ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    out.push(...j.translations.map((x) => x.text));
  }
  return out;
}

async function claude(texts, lang) {
  const prompt = `Translate each string in this JSON array from English into ${LANG_NAME[lang]} for the website of LN PAK LLC, a visa, travel, education and immigration consultancy.
Rules: keep the meaning, a professional friendly tone, line breaks and any markdown/list symbols. Keep brand names (LN PAK LLC), university, organisation and person names, URLs, emails, phone numbers and numbers unchanged. Translate country and city names normally.
Return ONLY a JSON array of exactly ${texts.length} strings in the same order, nothing else.

${JSON.stringify(texts)}`;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.translate.anthropicKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: env.translate.model, max_tokens: 8000, messages: [{ role: 'user', content: prompt }] }),
  });
  if (!r.ok) throw new Error(`Claude error ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const j = await r.json();
  let txt = (j.content?.[0]?.text || '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const arr = JSON.parse(txt);
  if (!Array.isArray(arr) || arr.length !== texts.length || arr.some((x) => typeof x !== 'string')) throw new Error('Unexpected translation format');
  return arr;
}

// Translate a list; if a batch comes back malformed, split it and try again.
async function translateList(texts, lang) {
  if (!texts.length) return [];
  try {
    return provider() === 'deepl' ? await deepl(texts, lang) : await claude(texts, lang);
  } catch (e) {
    if (provider() === 'anthropic' && texts.length > 1 && /format|JSON/i.test(e.message)) {
      const mid = Math.ceil(texts.length / 2);
      return [...(await translateList(texts.slice(0, mid), lang)), ...(await translateList(texts.slice(mid), lang))];
    }
    throw e;
  }
}

// ---- walking a record ----
const LOCKED = /^(_id|id|__v|slug|image|images|logo|ogImage|icon|url|youtubeId|serviceType|value|category|kind|currency|feeCurrency|availability|status|email|phone|whatsapp|mapUrl|website|createdAt|updatedAt|i18n|destination|country|seo_|code|type|key|sortOrder|isPublished)$/;
const isPlain = (x) => x && typeof x === 'object' && Object.getPrototypeOf(x) === Object.prototype;
// Things that are not prose: numbers, links, emails, codes (enum-like values such as "single" or "full").
const skipText = (s) => !s.trim() || /^[\d\s.,:;/+()%$€£-]+$/.test(s) || /^(https?:\/\/|www\.|mailto:)\S+$/i.test(s) || /^[a-z0-9_.-]+@[a-z0-9.-]+$/i.test(s) || /^[a-z0-9_-]+$/.test(s);

const get = (o, path) => path.reduce((a, k) => (a == null ? undefined : a[k]), o);
function put(root, path, value) {
  let cur = root;
  path.forEach((k, i) => {
    if (i === path.length - 1) { cur[k] = value; return; }
    if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = typeof path[i + 1] === 'number' ? [] : {};
    cur = cur[k];
  });
}

function collect(orig, existing, overwrite, path = [], acc = []) {
  if (Array.isArray(orig)) orig.forEach((v, i) => collect(v, existing, overwrite, [...path, i], acc));
  else if (isPlain(orig)) for (const [k, v] of Object.entries(orig)) { if (!LOCKED.test(k)) collect(v, existing, overwrite, [...path, k], acc); }
  else if (typeof orig === 'string' && !skipText(orig)) {
    const have = get(existing, path);
    if (overwrite || typeof have !== 'string' || !have.trim()) acc.push({ path, text: orig });
  }
  return acc;
}

/**
 * Fill the missing ru/zh translations of one record.
 * @returns {{ i18n, translated: number, complete: boolean }}
 */
export async function fillI18n(record, currentI18n = {}, { overwrite = false, deadline = Infinity } = {}) {
  const i18n = JSON.parse(JSON.stringify(currentI18n || {}));
  let translated = 0;
  let complete = true;
  for (const lang of TRANSLATION_LANGS) {
    const tr = (i18n[lang] = i18n[lang] || {});
    const pending = collect(record, tr, overwrite);
    // Small batches keep every request short (the API runs as a serverless function with a time limit).
    let batch = []; let size = 0;
    const flush = async () => {
      if (!batch.length) return;
      const res = await translateList(batch.map((b) => b.text), lang);
      batch.forEach((b, i) => put(tr, b.path, res[i]));
      translated += batch.length; batch = []; size = 0;
    };
    for (const item of pending) {
      if (Date.now() > deadline) { complete = false; break; }
      batch.push(item); size += item.text.length;
      if (size > maxChars() || batch.length >= maxItems()) await flush();
    }
    if (complete) await flush(); else break;
  }
  i18n._at = new Date().toISOString();
  return { i18n, translated, complete };
}

export const pendingCount = (record, i18n, overwrite = false) => TRANSLATION_LANGS.reduce((n, l) => n + collect(record, i18n?.[l] || {}, overwrite).length, 0);
