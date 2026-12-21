// Config-driven form fields for the CMS (text, lists, images, repeaters …).
import { useMemo, useRef, useState } from 'react';
import { Plus, Trash2, Upload, X, ChevronUp, ChevronDown, FileText } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { api, get, assetUrl } from '../../lib/api';
import FormattedText from '../FormattedText';
import { useToast } from '../../context/ToastContext';
import { Field, Img, Spinner, ICONS, Icon } from '../ui';
import { useLeadTypes, optionsFor } from '../../lib/leadTypes';

const toDateInput = (v) => (v ? new Date(v).toISOString().slice(0, 10) : '');

const MAX_MB = 4; // Vercel accepts request bodies up to 4.5 MB, so images are sent one at a time

export async function uploadImages(files) {
  const urls = [];
  for (const f of [...files]) {
    if (f.size > MAX_MB * 1024 * 1024) throw new Error(`${f.name} is larger than ${MAX_MB} MB. Please compress it and try again.`);
    const fd = new FormData();
    fd.append('images', f);
    const r = await api.post('/admin/uploads/images', fd, { headers: { 'Content-Type': 'multipart/form-data' }, timeout: 60000 });
    urls.push(r.data.data[0].url);
  }
  return urls;
}

function ImageInput({ value, onChange, multiple }) {
  const toast = useToast();
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState('');
  const list = multiple ? value || [] : value ? [value] : [];
  const pick = async (e) => {
    if (!e.target.files?.length) return;
    setBusy(true);
    try {
      const urls = await uploadImages(e.target.files);
      onChange(multiple ? [...list, ...urls] : urls[0]);
    } catch (err) { toast(err.message, 'error'); } finally { setBusy(false); e.target.value = ''; }
  };
  const addUrl = () => { if (!url.trim()) return; onChange(multiple ? [...list, url.trim()] : url.trim()); setUrl(''); };
  return (
    <div>
      {list.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {list.map((src, i) => (
            <div key={src + i} className="relative">
              <Img src={src} alt="" className="h-20 w-28 rounded-lg border border-slate-200 object-cover" />
              <button type="button" onClick={() => onChange(multiple ? list.filter((_, j) => j !== i) : '')} className="absolute -right-2 -top-2 rounded-full bg-rose-600 p-0.5 text-white" aria-label="Remove image"><X className="h-3.5 w-3.5" /></button>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-outline btn-sm" onClick={() => ref.current?.click()} disabled={busy}>{busy ? <Spinner className="h-4 w-4" /> : <Upload className="h-4 w-4" />}Upload</button>
        <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" multiple={multiple} className="hidden" onChange={pick} />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…or paste an image URL" className="input min-w-0 flex-1 py-1.5 text-xs" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addUrl(); } }} />
        {url && <button type="button" className="btn-ghost btn-sm" onClick={addUrl}>Add</button>}
      </div>
    </div>
  );
}

export async function uploadPdf(file) {
  if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) throw new Error('Please choose a PDF file.');
  if (file.size > MAX_MB * 1024 * 1024) throw new Error(`${file.name} is larger than ${MAX_MB} MB. Please compress it and try again.`);
  const fd = new FormData();
  fd.append('file', file);
  const r = await api.post('/admin/uploads/pdf', fd, { headers: { 'Content-Type': 'multipart/form-data' }, timeout: 60000 });
  return r.data.data;
}

function PdfInput({ value, onChange, onName }) {
  const toast = useToast();
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [url, setUrl] = useState('');
  const pick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try { const saved = await uploadPdf(file); onChange(saved.url); onName?.(file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ')); } catch (err) { toast(err.message, 'error'); } finally { setBusy(false); e.target.value = ''; }
  };
  return (
    <div>
      {value && (
        <div className="mb-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
          <FileText className="h-4 w-4 shrink-0 text-rose-600" />
          <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-navy-700 hover:underline">{decodeURIComponent(value.split('/').pop() || value)}</a>
          <button type="button" onClick={() => onChange('')} className="rounded-full bg-rose-600 p-0.5 text-white" aria-label="Remove PDF"><X className="h-3.5 w-3.5" /></button>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-outline btn-sm" onClick={() => ref.current?.click()} disabled={busy}>{busy ? <Spinner className="h-4 w-4" /> : <Upload className="h-4 w-4" />}Upload PDF</button>
        <input ref={ref} type="file" accept="application/pdf,.pdf" className="hidden" onChange={pick} />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="…or paste a PDF link" className="input min-w-0 flex-1 py-1.5 text-xs" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (url.trim()) { onChange(url.trim()); setUrl(''); } } }} />
        {url && <button type="button" className="btn-ghost btn-sm" onClick={() => { onChange(url.trim()); setUrl(''); }}>Add</button>}
      </div>
    </div>
  );
}

function Repeater({ field, value = [], onChange }) {
  const blank = () => Object.fromEntries(field.fields.map((f) => [f.name, f.default ?? (f.type === 'list' ? [] : '')]));
  const set = (i, k, v) => onChange(value.map((row, j) => (j === i ? { ...row, [k]: v } : row)));
  const move = (i, d) => { const n = [...value]; [n[i], n[i + d]] = [n[i + d], n[i]]; onChange(n); };
  return (
    <div className="space-y-3">
      {value.map((row, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">{field.numbered ? `Day ${i + 1}` : `${field.label} #${i + 1}`}</span>
            <div className="flex gap-1">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="rounded p-1 hover:bg-white disabled:opacity-30" aria-label="Move up"><ChevronUp className="h-4 w-4" /></button>
              <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} className="rounded p-1 hover:bg-white disabled:opacity-30" aria-label="Move down"><ChevronDown className="h-4 w-4" /></button>
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-1 text-rose-600 hover:bg-white" aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">{field.fields.filter((f) => !f.showIf || f.showIf(row)).map((f) => <FormField key={f.name} field={f} value={row[f.name]} onChange={(v) => set(i, f.name, v)} onName={f.type === 'pdf' ? (n) => { if (!row.title) set(i, 'title', n); } : undefined} />)}</div>
        </div>
      ))}
      <button type="button" className="btn-outline btn-sm" onClick={() => onChange([...value, blank()])}><Plus className="h-4 w-4" />Add {field.numbered ? 'day' : 'item'}</button>
    </div>
  );
}

// A select whose options come from another content type (e.g. FAQ categories managed under FAQ Sections).
function ContentSelect({ field: f, value, onChange }) {
  const { data } = useQuery({ queryKey: ['admin-options', f.optionsFrom], queryFn: () => get(`/admin/content/${f.optionsFrom}`, { limit: 100 }), staleTime: 30 * 1000 });
  const names = (data?.data || []).map((x) => x[f.optionLabel || 'name']);
  const all = value && !names.includes(value) ? [value, ...names] : names; // keep a value that is no longer in the list
  return <select className="input" value={value || ''} onChange={(e) => onChange(e.target.value)}><option value="">— Select —</option>{all.map((n) => <option key={n} value={n}>{n}</option>)}</select>;
}

// A select of the lead types managed under Website → Lead Types.
function LeadTypeSelect({ value, onChange }) {
  const types = useLeadTypes({ admin: true });
  return <select className="input" value={value || ''} onChange={(e) => onChange(e.target.value)}><option value="">— Select —</option>{optionsFor(types, value).map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}</select>;
}

export function FormField({ field: f, value, onChange, onName }) {
  const span = f.half ? '' : 'sm:col-span-2';
  const count = f.max && typeof value === 'string' ? `${value.length}/${f.max}` : null;
  let input;
  switch (f.type) {
    case 'textarea':
      input = (
        <>
          <textarea className="input" rows={f.rows || 3} maxLength={f.max} value={value || ''} onChange={(e) => onChange(e.target.value)} />
          {f.preview && (value || '').trim() && <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm"><p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">How visitors will see it</p><FormattedText text={value} /></div>}
        </>
      ); break;
    case 'number':
      input = <input type="number" className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))} />; break;
    case 'leadType':
      input = <LeadTypeSelect value={value} onChange={onChange} />; break;
    case 'contentSelect':
      input = <ContentSelect field={f} value={value} onChange={onChange} />; break;
    case 'checkboxes':
      input = (
        <div className="flex flex-wrap gap-x-5 gap-y-2">{f.options.map(([v, l]) => {
          const on = (value || []).includes(v);
          return <label key={v} className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-navy-900" checked={on} onChange={() => onChange(on ? value.filter((x) => x !== v) : [...(value || []), v])} />{l}</label>;
        })}</div>
      ); break;
    case 'select':
      input = <select className="input" value={value || ''} onChange={(e) => onChange(e.target.value)}><option value="">— Select —</option>{f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>; break;
    case 'checkbox':
      return <label className={`flex items-center gap-2 text-sm font-medium text-slate-700 ${span}`}><input type="checkbox" className="h-4 w-4 accent-navy-900" checked={!!value} onChange={(e) => onChange(e.target.checked)} />{f.label}</label>;
    case 'date':
      input = <input type="date" className="input" value={toDateInput(value)} onChange={(e) => onChange(e.target.value || null)} />; break;
    case 'dates':
      input = (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">{(value || []).map((d, i) => <span key={i} className="inline-flex items-center gap-1 rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-900">{toDateInput(d)}<button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Remove date"><X className="h-3 w-3" /></button></span>)}</div>
          <input type="date" className="input" onChange={(e) => { if (e.target.value) { onChange([...(value || []), e.target.value]); e.target.value = ''; } }} />
        </div>
      ); break;
    case 'list':
      input = <textarea className="input font-mono text-xs leading-relaxed" rows={Math.max(3, Math.min(10, (value || []).length + 1))} value={(value || []).join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} placeholder="One item per line" />; break;
    case 'pdf':
      input = <PdfInput value={value} onChange={onChange} onName={onName} />; break;
    case 'image':
      input = <ImageInput value={value} onChange={onChange} />; break;
    case 'images':
      input = <ImageInput value={value} onChange={onChange} multiple />; break;
    case 'icon':
      input = (
        <div className="flex flex-wrap gap-1.5">{Object.keys(ICONS).map((n) => (
          <button type="button" key={n} title={n} onClick={() => onChange(n)} className={`rounded-lg border p-2 ${value === n ? 'border-navy-900 bg-navy-900 text-white' : 'border-slate-200 text-navy-900 hover:bg-navy-50'}`}><Icon name={n} className="h-5 w-5" /></button>
        ))}</div>
      ); break;
    case 'repeater':
      return <div className={span}><p className="label">{f.label}</p><Repeater field={f} value={value} onChange={onChange} /></div>;
    case 'group':
      return (
        <fieldset className={`rounded-xl border border-slate-200 p-4 ${span}`}>
          <legend className="px-1 text-xs font-bold uppercase tracking-wide text-slate-500">{f.label}</legend>
          <div className="grid gap-3 sm:grid-cols-2">{f.fields.map((sf) => <FormField key={sf.name} field={sf} value={value?.[sf.name]} onChange={(v) => onChange({ ...(value || {}), [sf.name]: v })} />)}</div>
        </fieldset>
      );
    default:
      input = <input className="input" maxLength={f.max} value={value || ''} onChange={(e) => onChange(e.target.value)} />;
  }
  return <Field label={`${f.label}${f.required ? ' *' : ''}${count ? ` (${count})` : ''}`} hint={f.hint} className={span}>{input}</Field>;
}

// Clean values before saving: trim list items, drop empty rows.
export function prepare(fields, values) {
  const out = {};
  for (const f of fields) {
    let v = values[f.name];
    if (f.showIf && !f.showIf(values)) { // hidden fields: clear stale values so old data cannot reappear
      if (f.type === 'number') out[f.name] = null;
      else if (f.type === 'text' || f.type === 'textarea' || f.clearable) out[f.name] = '';
      continue;
    }
    if (f.type === 'list') v = (v || []).map((s) => s.trim()).filter(Boolean);
    if (f.type === 'repeater' && f.requires) v = (v || []).filter((row) => row[f.requires]);
    if (f.type === 'repeater') v = (v || []).map((row, i) => ({ ...prepare(f.fields, row), ...(f.numbered ? { [f.numbered]: i + 1 } : {}) }));
    if (f.type === 'group') v = prepare(f.fields, v || {});
    if (f.name === 'slug' && !v) continue;
    out[f.name] = v === '' && f.type === 'select' && !f.clearable ? undefined : v;
  }
  return out;
}

export function initialValues(fields, item) {
  return Object.fromEntries(fields.map((f) => {
    const v = item?.[f.name];
    if (v !== undefined && v !== null) return [f.name, f.type === 'group' ? initialValues(f.fields, v) : v];
    if (f.type === 'group') return [f.name, initialValues(f.fields, {})];
    return [f.name, f.default ?? (['list', 'repeater', 'images', 'dates', 'checkboxes'].includes(f.type) ? [] : f.type === 'checkbox' ? false : '')];
  }));
}

// ---------- Translations (Русский / 中文) ----------
// Mirrors the English form for the text fields only. Anything left blank falls back to English on the public site.
const NO_TRANSLATE = /^(_id|id|slug|image|images|logo|ogImage|icon|url|youtubeId|serviceType|value|category|kind|currency|feeCurrency|availability|status|email|phone|whatsapp|mapUrl)$/;
export const TR_LANGS = [['ru', 'Русский'], ['zh', '中文']];

export function translatableFields(fields = []) {
  const out = [];
  for (const f of fields) {
    if (f.noTranslate || NO_TRANSLATE.test(f.name)) continue;
    if (['text', 'textarea', 'list'].includes(f.type || 'text')) out.push(f);
    else if (f.type === 'repeater' || f.type === 'group') {
      const sub = translatableFields(f.fields);
      if (sub.length) out.push({ ...f, fields: sub });
    }
  }
  return out;
}

const refText = (en) => (Array.isArray(en) ? en.join(' · ') : typeof en === 'string' ? en : '');

function TrField({ field: f, en, value, onChange }) {
  if (f.type === 'repeater') {
    const rows = Array.isArray(en) ? en : [];
    if (!rows.length) return null;
    return (
      <div className="sm:col-span-2">
        <p className="label">{f.label}</p>
        <div className="space-y-3">{rows.map((row, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-slate-200 p-3 sm:grid-cols-2">
            {f.fields.map((sf) => <TrField key={sf.name} field={sf} en={row?.[sf.name]} value={value?.[i]?.[sf.name]} onChange={(v) => { const next = rows.map((_, j) => ({ ...(value?.[j] || {}) })); next[i][sf.name] = v; onChange(next); }} />)}
          </div>
        ))}</div>
      </div>
    );
  }
  if (f.type === 'group') {
    return (
      <fieldset className="rounded-xl border border-slate-200 p-4 sm:col-span-2">
        <legend className="px-1 text-xs font-bold uppercase tracking-wide text-slate-500">{f.label}</legend>
        <div className="grid gap-3 sm:grid-cols-2">{f.fields.map((sf) => <TrField key={sf.name} field={sf} en={en?.[sf.name]} value={value?.[sf.name]} onChange={(v) => onChange({ ...(value || {}), [sf.name]: v })} />)}</div>
      </fieldset>
    );
  }
  if (!refText(en).trim()) return null; // nothing in English to translate
  const hint = <span className="line-clamp-2 text-slate-400">EN: {refText(en)}</span>;
  if (f.type === 'list') {
    // One line per English item, in the same order, so every line lines up with its English item.
    return <Field label={f.label} hint={hint} className="sm:col-span-2"><textarea className="input text-sm" rows={Math.max(3, Math.min(10, (en || []).length))} value={(value || []).join('\n')} onChange={(e) => onChange(e.target.value.split('\n'))} placeholder={(en || []).join('\n')} /></Field>;
  }
  const span = f.half ? '' : 'sm:col-span-2';
  return (
    <Field label={f.label} hint={hint} className={span}>
      {f.type === 'textarea'
        ? <textarea className="input" rows={f.rows || 3} value={value || ''} onChange={(e) => onChange(e.target.value)} />
        : <input className="input" value={value || ''} onChange={(e) => onChange(e.target.value)} />}
    </Field>
  );
}

export function TranslationsEditor({ fields, values, i18n, onChange, onAuto }) {
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(() => TR_LANGS.some(([k]) => i18n?.[k] && Object.keys(i18n[k]).length));
  const [lang, setLang] = useState('ru');
  const tf = useMemo(() => translatableFields(fields), [fields]);
  if (!tf.length) return null;
  return (
    <div className="rounded-2xl border border-slate-200 sm:col-span-2">
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-navy-900">
        <span>Translations — Русский / 中文 <span className="font-normal text-slate-500">(optional; blank fields show in English)</span></span>
        <span className="text-slate-400">{open ? '–' : '+'}</span>
      </button>
      {open && (
        <div className="border-t border-slate-100 p-4">
          {onAuto && (
            <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl bg-navy-50 p-3 text-sm">
              <button type="button" className="btn-primary btn-sm" disabled={busy} onClick={async () => { setBusy(true); try { await onAuto(); } finally { setBusy(false); } }}>{busy ? 'Translating…' : 'Auto-translate blank fields'}</button>
              <span className="text-slate-600">Fills only the empty fields in both languages. Please review, then save.</span>
            </div>
          )}
          <div className="mb-4 flex gap-2">{TR_LANGS.map(([k, l]) => <button type="button" key={k} onClick={() => setLang(k)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${lang === k ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-700'}`}>{l}</button>)}</div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tf.map((f) => <TrField key={`${lang}-${f.name}`} field={f} en={values[f.name]} value={i18n?.[lang]?.[f.name]} onChange={(v) => onChange({ ...(i18n || {}), [lang]: { ...(i18n?.[lang] || {}), [f.name]: v } })} />)}
          </div>
        </div>
      )}
    </div>
  );
}
