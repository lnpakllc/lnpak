import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CheckCircle2, ChevronRight, Stethoscope, GraduationCap, BookOpen, Users, Building2, Landmark, FileText, Search, Layers, BadgeCheck, Rocket, ShieldCheck, Lock, Clock, Headphones, Activity, Send } from 'lucide-react';
import { api, getData } from '../../lib/api';
import { getUtm } from '../../lib/utm';
import { paragraphs } from '../../lib/constants';
import { Seo, Icon, List, PageLoader, ErrorState, Skeleton, Spinner } from '../../components/ui';
import FaqSection from '../../components/public/FaqSection';
import { useConsult } from '../../context/ConsultContext';
import { FaqList, SidebarForm } from './ServicesPages';
import NotFound from './NotFound';
import { PageHero } from '../../components/public/PublicLayout';
import { useI18n } from '../../context/I18nContext';
import { COPY, HERO_CHECKS, LEVELS, WHO, MEDICAL, TOOLS, PROCESS, WHY, PARTNER_POINTS, INTEGRITY, pick } from './researchPageContent';

const ICON = { Stethoscope, GraduationCap, BookOpen, Users, Building2, Landmark, FileText, Search, Layers, BadgeCheck, Rocket, ShieldCheck, Lock, Clock, Headphones };
const I = ({ name, className }) => { const C = ICON[name] || BookOpen; return <C className={className} />; };

const useResearchServices = () => useQuery({ queryKey: ['content', 'researchServices'], queryFn: () => getData('/content/researchServices', { limit: 50 }), staleTime: 5 * 60 * 1000 });

const Heading = ({ title, sub, light }) => (
  <div className="mb-8 text-center">
    <h2 className={`flex items-center justify-center gap-4 text-2xl sm:text-3xl ${light ? 'text-white' : 'text-navy-900'}`}>
      <span className="hidden h-px w-12 bg-gold-500 sm:block" />{title}<span className="hidden h-px w-12 bg-gold-500 sm:block" />
    </h2>
    {sub && <p className={`mx-auto mt-2 max-w-2xl text-sm ${light ? 'text-white/70' : 'text-slate-500'}`}>{sub}</p>}
  </div>
);

function InquiryForm({ level, setLevel }) {
  const { lang } = useI18n();
  const c = (k) => pick(lang, COPY[k]);
  const [f, setF] = useState({ fullName: '', email: '', phone: '', topic: '', website: '' });
  const [state, setState] = useState({ busy: false, done: false, error: '' });
  const [started] = useState(() => Date.now());
  const submit = async (e) => {
    e.preventDefault();
    if (!f.fullName.trim() || !f.email.trim() || !f.phone.trim() || !level || !f.topic.trim()) return setState({ busy: false, done: false, error: c('err') });
    setState({ busy: true, done: false, error: '' });
    try {
      await api.post('/leads', {
        fullName: f.fullName, email: f.email, phone: f.phone, whatsapp: f.phone, service: 'research_support', website: f.website,
        message: `Academic level: ${LEVELS[level - 1][0]}\nResearch area / topic: ${f.topic}`,
        formType: 'research_project_form', sourcePage: window.location.pathname, utm: getUtm(), startedAt: started,
      });
      setState({ busy: false, done: true, error: '' });
    } catch (ex) { setState({ busy: false, done: false, error: ex.message }); }
  };
  if (state.done) return <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-6 text-emerald-800" role="status"><CheckCircle2 className="h-8 w-8 shrink-0" /><p className="font-semibold">{c('thanks')}</p></div>;
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }));
  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
      <label className="block"><span className="label">{c('fName')} *</span><input className="input" value={f.fullName} onChange={set('fullName')} autoComplete="name" /></label>
      <label className="block"><span className="label">{c('fEmail')} *</span><input type="email" className="input" value={f.email} onChange={set('email')} autoComplete="email" /></label>
      <label className="block"><span className="label">{c('fWhats')} *</span><input className="input" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
      <label className="block"><span className="label">{c('fLevel')} *</span>
        <select className="input" value={level} onChange={(e) => setLevel(Number(e.target.value) || '')}>
          <option value="">{c('fSelect')}</option>{LEVELS.map((l, i) => <option key={l[0]} value={i + 1}>{pick(lang, l)}</option>)}
        </select>
      </label>
      <label className="block"><span className="label">{c('fTopic')} *</span><input className="input" value={f.topic} onChange={set('topic')} placeholder={c('fTopicPh')} /></label>
      <input type="text" name="website" value={f.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex items-end"><button className="btn-gold w-full" disabled={state.busy}>{state.busy ? <Spinner className="h-4 w-4" /> : <Send className="h-4 w-4" />}{state.busy ? c('sending') : c('fSubmit')}</button></div>
      {state.error && <p className="field-error sm:col-span-3" role="alert">{state.error}</p>}
    </form>
  );
}

export default function ResearchSupportPage() {
  const { lang } = useI18n();
  const c = (k) => pick(lang, COPY[k]);
  const consult = useConsult();
  const { data, isLoading } = useResearchServices();
  const [level, setLevel] = useState('');
  const goForm = (lvl) => { if (lvl !== undefined) setLevel(lvl + 1); document.getElementById('research-inquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const goServices = () => document.getElementById('academic-services')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Seo title={c('title1') + ' ' + c('title2')} description="Research design, statistical analysis, thesis and dissertation guidance, scientific publications and medical research support for students, doctors and researchers." />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <img src="/images/education-students.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/50" />
        <div className="container-x relative grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_300px] lg:items-center">
          <div>
            <nav className="mb-5 flex items-center gap-1.5 text-xs text-white/70" aria-label="Breadcrumb"><Link to="/" className="hover:text-white">{c('crumbHome')}</Link><ChevronRight className="h-3 w-3" /><span>{c('crumbHere')}</span></nav>
            <h1 className="max-w-2xl text-3xl leading-tight text-white sm:text-5xl"><span className="block">{c('title1')}</span><span className="block text-gold-500">{c('title2')}</span></h1>
            <p className="mt-4 max-w-2xl text-base font-semibold text-white/90">{c('tagline')}</p>
            <p className="mt-3 max-w-2xl text-sm text-white/70">{c('intro')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => goForm()} className="btn-gold">{c('ctaSubmit')} <ArrowRight className="h-4 w-4" /></button>
              <button onClick={goServices} className="btn border border-white/40 text-white hover:bg-white/10">{c('ctaExplore')} <ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
          <ul className="rounded-2xl border border-white/15 bg-navy-950/70 p-5 backdrop-blur">
            {HERO_CHECKS.map((h) => <li key={h[0]} className="flex items-center gap-3 py-1.5 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" />{pick(lang, h)}</li>)}
          </ul>
        </div>
      </section>

      {/* ---------- Who we support ---------- */}
      <section className="container-x py-14">
        <Heading title={c('whoTitle')} sub={c('whoSub')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {WHO.map(([icon, title, d, lvl]) => (
            <button key={title[0]} onClick={() => goForm(lvl)} className="card group flex flex-col items-center p-4 text-center transition hover:-translate-y-0.5 hover:shadow-lift">
              <I name={icon} className="mb-3 h-9 w-9 text-navy-800" />
              <h3 className="text-sm leading-snug">{pick(lang, title)}</h3>
              <p className="mt-1 flex-1 text-xs text-slate-500">{pick(lang, d)}</p>
              <span className="mt-3 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-navy-950"><ArrowRight className="h-4 w-4" /></span>
            </button>
          ))}
        </div>
      </section>

      {/* ---------- Academic services (editable in the admin) ---------- */}
      <section id="academic-services" className="bg-navy-50/60 py-14">
        <div className="container-x">
          <Heading title={c('svcTitle')} sub={c('svcSub')} />
          {isLoading ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">{[0, 1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-40" />)}</div> : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {(data || []).map((s) => (
                <Link key={s._id || s.slug} to={`/academic-research-support/${s.slug}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
                  <div className="relative h-24 bg-gradient-to-br from-navy-900 to-navy-700">
                    {s.image ? <img src={s.image} alt="" className="h-full w-full object-cover" loading="lazy" /> : <Icon name={s.icon || 'BookOpen'} className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 text-white/80" />}
                  </div>
                  <div className="flex flex-1 flex-col items-center p-3 text-center">
                    <h3 className="text-sm leading-snug">{s.title}</h3>
                    <span className="mt-auto flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 pt-0 text-navy-950"><ArrowRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- Medical + tools ---------- */}
      <section className="container-x grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <div className="mb-5 flex items-start gap-3"><Activity className="mt-1 h-8 w-8 shrink-0 text-gold-600" /><div><h2 className="text-xl sm:text-2xl">{c('medTitle')}</h2><p className="mt-1 text-sm text-slate-500">{c('medSub')}</p></div></div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {MEDICAL.map((m) => <li key={m[0]} className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-navy-900"><CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" />{pick(lang, m)}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl">{c('toolsTitle')}</h2><p className="mb-5 mt-1 text-sm text-slate-500">{c('toolsSub')}</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TOOLS.map((tn) => <div key={tn} className="flex h-20 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-center text-sm font-bold text-navy-900 shadow-card">{tn}</div>)}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="bg-navy-950 py-14 text-white">
        <div className="container-x">
          <Heading light title={c('procTitle')} sub={c('procSub')} />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map(([title, d, icon], i) => (
              <li key={title[0]} className="text-center">
                <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-500 ring-1 ring-gold-500/40"><I name={icon} className="h-6 w-6" /></span>
                <p className="text-lg font-extrabold text-gold-500">0{i + 1}</p>
                <h3 className="text-base text-white">{pick(lang, title)}</h3>
                <p className="mt-1 text-sm text-white/70">{pick(lang, d)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Why + partner ---------- */}
      <section className="container-x grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-xl sm:text-2xl">{c('whyTitle')}</h2><p className="mb-5 mt-1 text-sm text-slate-500">{c('whySub')}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {WHY.map(([icon, title, d]) => (
              <div key={title[0]} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"><I name={icon} className="h-6 w-6 shrink-0 text-gold-600" /><div><h3 className="text-sm">{pick(lang, title)}</h3><p className="text-xs text-slate-500">{pick(lang, d)}</p></div></div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-navy-50 to-white p-6 ring-1 ring-navy-100">
          <h2 className="text-xl sm:text-2xl">{c('partTitle')}</h2><p className="mb-4 mt-1 text-sm text-slate-600">{c('partSub')}</p>
          <ul className="space-y-2">{PARTNER_POINTS.map((p) => <li key={p[0]} className="flex items-center gap-2.5 text-sm"><CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" />{pick(lang, p)}</li>)}</ul>
          <button className="btn-gold mt-5" onClick={() => consult({ service: 'research_support', formType: 'academic_partner', title: c('partBtn') })}>{c('partBtn')} <ArrowRight className="h-4 w-4" /></button>
        </div>
      </section>

      {/* ---------- Integrity + FAQ ---------- */}
      <section className="bg-navy-50/60 py-14">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-start gap-3"><ShieldCheck className="mt-1 h-8 w-8 shrink-0 text-gold-600" /><div><h2 className="text-xl sm:text-2xl">{c('intTitle')}</h2><p className="mt-1 text-sm text-slate-600">{c('intSub')}</p></div></div>
            <ul className="space-y-2.5">{INTEGRITY.map((p) => <li key={p[0]} className="flex items-center gap-2.5 text-sm font-medium text-navy-900"><CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" />{pick(lang, p)}</li>)}</ul>
          </div>
          <FaqSection page="research-support" title={c('faqTitle')} className="!bg-transparent !py-0" />
        </div>
      </section>

      {/* ---------- Inquiry form ---------- */}
      <section id="research-inquiry" className="container-x scroll-mt-28 py-14">
        <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
          <h2 className="text-xl sm:text-2xl">{c('formTitle')}</h2><p className="mb-5 mt-1 text-sm text-slate-500">{c('formSub')}</p>
          <InquiryForm level={level} setLevel={setLevel} />
        </div>
      </section>

      {/* ---------- Closing band ---------- */}
      <section className="bg-navy-950 py-10 text-white">
        <div className="container-x flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div><h2 className="text-xl text-white sm:text-2xl">{c('footTitle')}</h2><p className="mt-1 max-w-2xl text-sm text-white/70">{c('footSub')}</p></div>
          <button onClick={goServices} className="btn border border-gold-500 text-gold-500 hover:bg-gold-500/10">{c('ctaExplore')} <ChevronRight className="h-4 w-4" /></button>
        </div>
      </section>
    </>
  );
}

export function ResearchDetail() {
  const { slug } = useParams();
  const { t } = useI18n();
  const { data: s, isLoading, error } = useQuery({ queryKey: ['content', 'researchServices', slug], queryFn: () => getData(`/content/researchServices/${slug}`), retry: false });
  if (isLoading) return <PageLoader />;
  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-x py-16"><ErrorState error={error} /></div>;
  return (
    <>
      <Seo title={s.seo?.metaTitle || s.title} description={s.seo?.metaDescription || s.shortDescription} image={s.seo?.ogImage || s.image} />
      <PageHero eyebrow={t('Academic Research & Professional Support')} title={s.title} subtitle={s.shortDescription} image={s.image || '/images/education-students.jpg'} />
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_380px]">
        <div className="space-y-12">
          <div className="prose-body text-slate-600">{paragraphs(s.description).map((p, i) => <p key={i}>{p}</p>)}</div>
          {s.features?.length > 0 && <div><h2 className="mb-4 text-xl">{t('What is included')}</h2><div className="card p-6"><List items={s.features} /></div></div>}
          {s.process?.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl">{t('How the process works')}</h2>
              <ol className="grid gap-3 sm:grid-cols-2">
                {s.process.map((p, i) => <li key={i} className="flex gap-3 rounded-2xl bg-navy-50 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">{i + 1}</span><span className="pt-1 font-medium text-navy-900">{p}</span></li>)}
              </ol>
            </div>
          )}
          {s.documents?.length > 0 && <div><h2 className="mb-4 text-xl">{t('What we may ask you for')}</h2><List items={s.documents} icon="FileText" /></div>}
          {s.faqs?.length > 0 && <div><h2 className="mb-4 text-xl">{t('Frequently asked questions')}</h2><FaqList faqs={s.faqs} /></div>}
          <Link to="/academic-research-support" className="inline-flex items-center gap-2 font-semibold text-navy-700 hover:underline">{t('All research & professional support')} <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <SidebarForm attachments={s.attachments} title={t('Request this support')} service="research_support" formType={`research_page_${s.slug}`} reference={{ kind: 'service', title: s.title, slug: s.slug }} showService={false} submitLabel={t('Send Request')} />
      </section>
    </>
  );
}
