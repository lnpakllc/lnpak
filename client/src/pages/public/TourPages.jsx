import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Clock, MapPin, Hotel, Bus, CalendarDays, CheckCircle2, XCircle, Plane, TrainFront, Car, Ship, Star, Users } from 'lucide-react';
import { get, getData } from '../../lib/api';
import { TOUR_CATEGORIES, tourCategoryLabel, transportLabel, fmtDate } from '../../lib/constants';
import Price from '../../components/public/Price';
import FaqSection from '../../components/public/FaqSection';
import { Seo, Skeleton, ErrorState, EmptyState, Img, PageLoader, Pagination } from '../../components/ui';
import { TourCard } from '../../components/public/Cards';
import { PageHero } from '../../components/public/PublicLayout';
import { SidebarForm } from './ServicesPages';
import NotFound from './NotFound';
import { useI18n } from '../../context/I18nContext';

const TRANSPORT_ICONS = { plane: Plane, train: TrainFront, car: Car, bus: Bus, boat: Ship };

// "2" for one value, "1–3" for a range.
export const peopleLabel = (h) => (h.peopleMax != null && h.peopleMax !== h.peopleMin ? `${h.peopleMin}–${h.peopleMax}` : String(h.peopleMin));

export function ToursPage() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const destination = params.get('destination') || '';
  const page = Number(params.get('page') || 1);
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['content', 'tours', category, destination, page],
    queryFn: () => get('/content/tours', { category, destination, page, limit: 12 }),
  });
  const { data: facets } = useQuery({ queryKey: ['content', 'tours', 'facets'], queryFn: () => getData('/content/tours/facets'), staleTime: 5 * 60 * 1000 });
  const destinations = facets?.destination || [];
  const update = (next) => {
    const n = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next)) { if (v) n.set(k, v); else n.delete(k); }
    n.delete('page');
    setParams(n, { replace: true });
  };
  const setCat = (c) => update({ category: c });
  return (
    <>
      <Seo title={t('Travel & Tourism')} description="Family, honeymoon, group, luxury and budget holidays, medical and religious tourism, Umrah, Hajj, business travel and MICE packages from LN PAK LLC." />
      <PageHero eyebrow="Travel & Tourism" title="Explore Our Packages" subtitle="Curated holidays and spiritual journeys — hotels, transport and guided tours arranged for you." image="/images/tour-banner.jpg" />
      <section className="container-x py-12">
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {[['', 'All Packages'], ...TOUR_CATEGORIES].map(([k, l]) => (
            <button key={k} onClick={() => setCat(k)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${category === k ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-900 hover:bg-navy-100'}`}>{t(l)}</button>
          ))}
        </div>
        {destinations.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <label htmlFor="tour-destination" className="flex items-center gap-1.5 text-sm font-semibold text-navy-900"><MapPin className="h-4 w-4" /> {t('Destination')}</label>
            <select id="tour-destination" value={destination} onChange={(e) => update({ destination: e.target.value })} className="rounded-full border border-navy-100 bg-white px-4 py-2 text-sm font-semibold text-navy-900">
              <option value="">{t('All Destinations')}</option>
              {destinations.map((d) => <option key={d} value={d}>{t(d)}</option>)}
            </select>
          </div>
        )}
        {error ? <ErrorState error={error} onRetry={refetch} /> : isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-72" />)}</div>
        ) : data.data.length ? (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data.data.map((x) => <TourCard key={x._id} t={x} />)}</div>
            <Pagination meta={data.meta} onPage={(p) => { const n = new URLSearchParams(params); n.set('page', p); setParams(n); }} />
          </>
        ) : <EmptyState title={`${t('No packages available right now')}${category ? ` — ${t(tourCategoryLabel(category))}` : ''}${destination ? ` — ${t(destination)}` : ''}`} text={t('New departures are added regularly. Send us an inquiry and we will plan a custom package.')} />}
      </section>
      <FaqSection page="tours" />
      <div className="pb-24" />
    </>
  );
}

export function TourDetail() {
  const { slug } = useParams();
  const { t } = useI18n();
  const { data: tour, isLoading, error } = useQuery({ queryKey: ['content', 'tours', slug], queryFn: () => getData(`/content/tours/${slug}`), retry: false });
  const [img, setImg] = useState(0);
  if (isLoading) return <PageLoader />;
  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-x py-16"><ErrorState error={error} /></div>;
  const upcoming = (tour.departureDates || []).filter((d) => new Date(d) >= new Date()).sort((a, b) => new Date(a) - new Date(b));
  const facts = [
    [Clock, t('Duration'), tour.durationDays ? `${tour.durationDays} ${t('Days')}${tour.durationNights ? ` / ${tour.durationNights} ${t('Nights')}` : ''}` : null],
    [MapPin, t('Destination'), tour.destination ? t(tour.destination) : null],
    // Older packages keep a single free-text hotel/transport; newer ones use the structured lists below.
    [Hotel, t('Hotel'), !tour.hotels?.length ? tour.hotel : null],
    [Bus, t('Transport'), !tour.transports?.length ? tour.transport : null],
  ].filter(([, , v]) => v);

  return (
    <>
      <Seo title={tour.seo?.metaTitle || tour.title} description={tour.seo?.metaDescription || tour.summary} image={tour.images?.[0]} />
      <section className="container-x py-10">
        <p className="eyebrow mb-2">{t(tourCategoryLabel(tour.category))}</p>
        <h1 className="text-3xl sm:text-4xl">{tour.title}</h1>
        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_200px]">
          <Img src={tour.images?.[img]} alt={tour.title} className="h-72 w-full rounded-3xl object-cover sm:h-[420px]" fallbackIcon="Plane" loading="eager" />
          {tour.images?.length > 1 && (
            <div className="flex gap-3 overflow-x-auto lg:flex-col">
              {tour.images.map((src, i) => (
                <button key={src} onClick={() => setImg(i)} className={`shrink-0 overflow-hidden rounded-2xl ring-2 ${i === img ? 'ring-navy-700' : 'ring-transparent'}`} aria-label={`${t('Photo')} ${i + 1}`}>
                  <Img src={src} alt="" className="h-24 w-36 object-cover lg:w-full" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="container-x grid gap-10 pb-14 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl bg-navy-50 p-5">
            <div>
              {tour.price != null ? <p className="text-3xl font-extrabold text-navy-900"><Price amount={tour.price} currency={tour.currency} /></p> : <p className="text-lg font-bold text-navy-900">{t('Price on request')}</p>}
              <p className="text-xs text-slate-500">{tour.price != null ? tour.priceNote : t('Send a booking inquiry and our team will share the package price and dates.')}</p>
            </div>
            {tour.availability !== 'available' && <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">{t({ limited: 'Limited seats', on_request: 'Available on request' }[tour.availability] || 'Sold out')}</span>}
          </div>
          {tour.summary && <p className="text-lg text-slate-600">{tour.summary}</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            {facts.map(([I, l, v]) => <div key={l} className="flex gap-3 rounded-2xl border border-slate-100 p-4"><I className="h-5 w-5 shrink-0 text-navy-700" /><div><p className="text-xs text-slate-500">{l}</p><p className="font-semibold text-navy-900">{v}</p></div></div>)}
          </div>
          {tour.transports?.length > 0 && (
            <div>
              <h2 className="mb-3 text-xl">{t('Transportation')}</h2>
              <div className="flex flex-wrap gap-2">{tour.transports.map((k) => { const I = TRANSPORT_ICONS[k] || Bus; return <span key={k} className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-2 text-sm font-semibold text-navy-900"><I className="h-4 w-4" />{t(transportLabel(k))}</span>; })}</div>
            </div>
          )}
          {tour.hotels?.length > 0 && (
            <div>
              <h2 className="mb-3 text-xl">{t(tour.hotels.length > 1 ? 'Hotels' : 'Hotel')}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {tour.hotels.map((h, i) => (
                  <li key={i} className="rounded-2xl border border-slate-100 p-4">
                    <p className="flex items-center gap-2 font-semibold text-navy-900"><Hotel className="h-4 w-4 shrink-0 text-navy-700" />{h.name}</p>
                    {(h.city || h.stars) && <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">{h.city}{h.stars ? <span className="inline-flex items-center gap-0.5 text-gold-600" aria-label={`${h.stars} star hotel`}>{Array.from({ length: h.stars }).map((_, k) => <Star key={k} className="h-3.5 w-3.5 fill-current" />)}</span> : null}</p>}
                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-600"><Users className="h-4 w-4 shrink-0" />{peopleLabel(h)} {t(peopleLabel(h) === '1' ? 'person' : 'people')} {t('per room')}</p>
                    {h.notes && <p className="mt-1 text-xs text-slate-500">{h.notes}</p>}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {upcoming.length > 0 && (
            <div><h2 className="mb-3 text-xl">{t('Departure dates')}</h2><div className="flex flex-wrap gap-2">{upcoming.map((d) => <span key={d} className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1.5 text-sm font-semibold text-navy-900"><CalendarDays className="h-4 w-4" />{fmtDate(d)}</span>)}</div></div>
          )}
          {tour.itinerary?.length > 0 && (
            <div>
              <h2 className="mb-4 text-xl">{t('Day-wise itinerary')}</h2>
              <ol className="relative space-y-6 border-l-2 border-navy-100 pl-6">
                {tour.itinerary.map((d) => (
                  <li key={d.day} className="relative">
                    <span className="absolute -left-[37px] flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-white">{d.day}</span>
                    <h3 className="text-base">{t('Day {n}').replace('{n}', d.day)}: {d.title}</h3>
                    {d.description && <p className="mt-1 text-sm text-slate-600">{d.description}</p>}
                  </li>
                ))}
              </ol>
            </div>
          )}
          <div className="grid gap-6 md:grid-cols-2">
            {tour.included?.length > 0 && <div className="card p-5"><h2 className="mb-3 text-base">{t('Included')}</h2><ul className="space-y-2">{tour.included.map((x) => <li key={x} className="flex gap-2 text-sm"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />{x}</li>)}</ul></div>}
            {tour.excluded?.length > 0 && <div className="card p-5"><h2 className="mb-3 text-base">{t('Not included')}</h2><ul className="space-y-2">{tour.excluded.map((x) => <li key={x} className="flex gap-2 text-sm"><XCircle className="h-4 w-4 shrink-0 text-rose-500" />{x}</li>)}</ul></div>}
          </div>
        </div>
        <SidebarForm
          attachments={tour.attachments}
          title={t('Book this package')}
          service={['umrah', 'hajj'].includes(tour.category) ? 'hajj_umrah' : 'tour_booking'}
          destination={tour.destination}
          showService={false}
          showDestination={false}
          formType="tour_booking"
          reference={{ kind: 'tour', title: tour.title, slug: tour.slug }}
          submitLabel={t('Send Booking Inquiry')}
          messagePlaceholder={t('Preferred dates, number of travellers, room type…')}
        />
      </section>
      <div className="pb-24" />
    </>
  );
}
