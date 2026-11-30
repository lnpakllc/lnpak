import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Languages, CheckCircle2, AlertCircle, Loader2, Circle } from 'lucide-react';
import { api, getData } from '../../lib/api';
import { useToast } from '../../context/ToastContext';
import { Skeleton, ConfirmModal } from '../../components/ui';
import { PageHeader } from './AdminLayout';

const LABELS = {
  settings: 'Site settings (hero, about, footer, offices, policies)', services: 'Services', leadTypes: 'Lead types', countries: 'Countries & visas', tours: 'Tour packages',
  researchServices: 'Research support', universities: 'Universities', scholarships: 'Scholarships', videos: 'Videos & reels', testimonials: 'Testimonials', faqs: 'FAQs', faqCategories: 'FAQ sections',
};

export default function TranslatePage() {
  const toast = useToast();
  const status = useQuery({ queryKey: ['translate-status'], queryFn: () => getData('/admin/translate/status') });
  const [rows, setRows] = useState({}); // type → { state, strings, error }
  const [running, setRunning] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const stop = useRef(false);

  const set = (type, patch) => setRows((r) => ({ ...r, [type]: { ...(r[type] || {}), ...patch } }));

  const run = async (overwrite) => {
    setConfirm(false); setRunning(true); stop.current = false; setRows({});
    const startedAt = Date.now();
    let failed = false;
    for (const type of status.data.types) {
      set(type, { state: 'running', strings: 0 });
      let total = 0;
      try {
        for (let i = 0; i < 300 && !stop.current; i += 1) {
          const r = (await api.post('/admin/translate/batch', { type, overwrite, startedAt })).data.data;
          total += r.translated;
          set(type, { strings: total, remaining: r.remaining });
          if (r.error) throw new Error(r.error);
          if (r.remaining === 0) break;
          if (!r.translated && i > 2) break; // nothing moved: do not loop forever
        }
        set(type, { state: 'done' });
      } catch (e) { set(type, { state: 'error', error: e.message }); failed = true; break; }
      if (stop.current) break;
    }
    setRunning(false);
    toast(failed ? 'Stopped because of an error' : stop.current ? 'Stopped' : 'All content translated', failed ? 'error' : 'success');
  };

  const provider = status.data?.provider;
  return (
    <>
      <PageHeader title="Translations" subtitle="Translate the whole website into Русский and 中文 automatically" />
      {status.isLoading ? <Skeleton className="h-40" /> : !provider ? (
        <div className="card space-y-3 p-6 text-sm text-slate-700">
          <p className="flex items-center gap-2 font-semibold text-amber-700"><AlertCircle className="h-5 w-5" />Automatic translation is not set up yet</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Create a free account at deepl.com/pro-api (the free API plan is enough) and copy your API key.</li>
            <li>In Vercel, open the <b>API project</b>, then Settings, then Environment Variables, and add <code>DEEPL_API_KEY</code> with that key.</li>
            <li>Redeploy the API project and reload this page.</li>
          </ol>
          <p className="text-slate-500">Instead of DeepL you can set <code>ANTHROPIC_API_KEY</code> to use Claude.</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="flex items-start gap-3"><Languages className="mt-0.5 h-6 w-6 text-navy-700" /><div className="text-sm"><p className="font-semibold text-navy-900">Translator: {provider === 'deepl' ? 'DeepL' : 'Claude'}</p><p className="text-slate-500">“Translate everything” fills only the empty Russian / Chinese fields. Texts you wrote yourself are kept.</p></div></div>
            <div className="flex gap-2">
              <button className="btn-primary" disabled={running} onClick={() => run(false)}>{running ? 'Translating…' : 'Translate everything'}</button>
              <button className="btn-outline" disabled={running} onClick={() => setConfirm(true)}>Re-translate all</button>
              {running && <button className="btn-outline" onClick={() => { stop.current = true; }}>Stop</button>}
            </div>
          </div>
          <div className="card divide-y divide-slate-100">
            {status.data.types.map((t) => {
              const r = rows[t] || {};
              return (
                <div key={t} className="flex items-center gap-3 px-4 py-3 text-sm">
                  {r.state === 'running' ? <Loader2 className="h-4 w-4 animate-spin text-navy-700" /> : r.state === 'done' ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : r.state === 'error' ? <AlertCircle className="h-4 w-4 text-rose-600" /> : <Circle className="h-4 w-4 text-slate-300" />}
                  <span className="flex-1 font-medium text-navy-900">{LABELS[t] || t}</span>
                  <span className="text-xs text-slate-500">{r.error || (r.strings != null ? `${r.strings} texts translated${r.remaining ? ` · ${r.remaining} items left` : ''}` : '')}</span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">Tip: keep this page open until every row shows a green tick. Open any item in the admin and use its <b>Translations</b> section to review or fix a translation.</p>
        </div>
      )}
      <ConfirmModal open={confirm} onClose={() => setConfirm(false)} onConfirm={() => run(true)} title="Re-translate everything?" text="This replaces ALL existing Russian and Chinese texts, including ones you wrote or corrected by hand." confirmText="Re-translate all" />
    </>
  );
}
