import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, CalendarDays, GraduationCap, ExternalLink } from 'lucide-react';
import { Icon, Img, Badge } from '../ui';
import { fmtDate, fundingLabel, fundingSourceLabel, languageLabel } from '../../lib/constants';
import FeeDisplay from './FeeDisplay';
import Price from './Price';
import { useConsult } from '../../context/ConsultContext';
import { useI18n } from '../../context/I18nContext';

export function ServiceCard({ s, detailed = false }) {
  const consult = useConsult();
  const { t } = useI18n();
  return (
    <div className="card group flex flex-col p-5 transition hover:-translate-y-1 hover:shadow-lift">
      {detailed && s.image && <Img src={s.image} alt={s.title} className="-mx-5 -mt-5 mb-5 h-40 w-[calc(100%+2.5rem)] rounded-t-2xl object-cover" fallbackIcon={s.icon} />}
      <div className={`flex ${detailed ? 'items-center gap-3' : 'flex-col items-center text-center'}`}>
        <span className={`flex items-center justify-center rounded-2xl bg-navy-50 text-navy-900 ${detailed ? 'h-11 w-11' : 'mb-3 h-14 w-14'}`}><Icon name={s.icon} className="h-7 w-7" /></span>
        <h3 className="text-base">{t(s.title)}</h3>
      </div>
      <p className={`mt-2 flex-1 text-sm text-slate-500 ${detailed ? '' : 'text-center'}`}>{t(s.shortDescription)}</p>
      <div className={`mt-4 flex items-center gap-2 ${detailed ? '' : 'justify-center'}`}>
        <Link to={`/services/${s.slug}`} className="btn-outline btn-sm">{t('Learn More')}</Link>
        <button onClick={() => consult({ service: s.serviceType, formType: 'service_card_apply', title: `${t('Apply Now')}: ${s.title}`, reference: { kind: 'service', title: s.title, slug: s.slug } })} className="btn-primary btn-sm">{t('Apply Now')}</button>
      </div>
    </div>
  );
}

export function TourCard({ t: tour }) {
  const { t } = useI18n();
  return (
    <Link to={`/tours/${tour.slug}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative h-44 overflow-hidden">
        <Img src={tour.images?.[0]} alt={tour.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" fallbackIcon="Plane" />
        {tour.availability === 'on_request' && <Badge className="absolute left-3 top-3 bg-white text-navy-900">{t('Available on request')}</Badge>}
        {tour.availability === 'limited' && <Badge className="absolute left-3 top-3 bg-gold-500 text-navy-950">{t('Limited seats')}</Badge>}
        {tour.availability === 'sold_out' && <Badge className="absolute left-3 top-3 bg-slate-900 text-white">{t('Sold out')}</Badge>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base">{tour.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
          {tour.durationDays ? <><Clock className="h-3.5 w-3.5" />{tour.durationDays} {t('Days')}{tour.durationNights ? ` / ${tour.durationNights} ${t('Nights')}` : ''}</> : null}
          {tour.destination && <><MapPin className="ml-2 h-3.5 w-3.5" />{tour.destination}</>}
        </p>
        <div className="mt-auto pt-4">
          {tour.price != null ? (
            <span className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3 py-1.5 text-sm font-bold text-white">{t('From')} <Price amount={tour.price} currency={tour.currency} /><ArrowRight className="h-4 w-4" /></span>
          ) : <span className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3 py-1.5 text-sm font-bold text-white">{t('View details')}<ArrowRight className="h-4 w-4" /></span>}
        </div>
      </div>
    </Link>
  );
}

export function CountryCard({ c }) {
  const { t } = useI18n();
  return (
    <Link to={`/destinations/${c.slug}`} className="group relative block h-48 overflow-hidden rounded-2xl shadow-card">
      <Img src={c.image} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" fallbackIcon="Globe2" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        {c.isoCode && <span className="mb-1 inline-block rounded bg-white/15 px-1.5 text-[10px] font-bold tracking-widest">{c.isoCode}</span>}
        <h3 className="text-lg text-white">{c.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-white/80">{(c.visas || []).length} {t('visa categories')} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></p>
      </div>
    </Link>
  );
}

export function UniversityCard({ u }) {
  const { t } = useI18n();
  const degrees = [...new Set((u.programs || []).map((p) => p.degree).filter(Boolean))];
  return (
    <Link to={`/universities/${u.slug}`} className="card flex gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
      <Img src={u.logo} alt={`${u.name} logo`} className="h-16 w-16 shrink-0 rounded-xl border border-slate-100 object-contain p-1" fallbackIcon="GraduationCap" />
      <div className="min-w-0 flex-1">
        <h3 className="text-base leading-snug">{u.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" />{[u.city, u.country].filter(Boolean).join(', ')}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {u.isMedical && <Badge className="bg-emerald-50 text-emerald-700">{t('Medical')}</Badge>}
          {degrees.map((d) => <Badge key={d} className="bg-navy-50 text-navy-800">{t(d)}</Badge>)}
          {u.scholarshipType && <Badge className="bg-amber-50 text-amber-700">{t(fundingLabel(u.scholarshipType))} {t('scholarship')}{u.scholarshipSource ? ` · ${t(fundingSourceLabel(u.scholarshipSource))}` : ''}</Badge>}
          {u.teachingLanguages?.map((l) => <Badge key={l}>{t(languageLabel(l))}</Badge>)}
          {u.admissionOpen ? <Badge className="bg-sky-50 text-sky-700">{t('Admissions open')}</Badge> : <Badge>{t('Admissions closed')}</Badge>}
        </div>
        <p className="mt-2 text-sm text-slate-600">{t('Tuition')}: <FeeDisplay u={u} /></p>
      </div>
    </Link>
  );
}

export function ScholarshipCard({ s }) {
  const { t } = useI18n();
  const passed = s.deadline && new Date(s.deadline) < new Date();
  return (
    <div className="card flex flex-col p-5 transition hover:shadow-lift">
      <div className="mb-2 flex flex-wrap gap-1.5">
        {s.fundingType && <Badge className={s.fundingType === 'fully_funded' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}>{t(fundingLabel(s.fundingType))}</Badge>}
        {s.fundingSource ? <Badge>{t(fundingSourceLabel(s.fundingSource))}</Badge> : s.scholarshipType ? <Badge>{s.scholarshipType}</Badge> : null}
        {s.languages?.map((l) => <Badge key={l}>{t(languageLabel(l))}</Badge>)}
      </div>
      <Link to={`/scholarships/${s.slug}`} className="hover:underline"><h3 className="text-base leading-snug">{s.title}</h3></Link>
      <p className="mt-1 text-sm text-slate-500">{[s.provider, s.country].filter(Boolean).join(' · ')}</p>
      <div className="mt-3 space-y-1 text-xs text-slate-600">
        {s.degreeLevels?.length > 0 && <p className="flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5" />{s.degreeLevels.map((d) => t(d)).join(', ')}</p>}
        <p className={`flex items-center gap-1.5 ${passed ? 'text-rose-600' : ''}`}><CalendarDays className="h-3.5 w-3.5" />{s.deadline ? `${t('Deadline')}: ${fmtDate(s.deadline)}${passed ? ` (${t('passed')})` : ''}` : t('Deadline: check official website')}</p>
      </div>
      <div className="mt-4 flex gap-2 pt-1">
        <Link to={`/scholarships/${s.slug}`} className="btn-primary btn-sm">{t('View details')}</Link>
        {s.officialUrl && <a href={s.officialUrl} target="_blank" rel="noreferrer" className="btn-ghost btn-sm">{t('Official site')} <ExternalLink className="h-3.5 w-3.5" /></a>}
      </div>
    </div>
  );
}
