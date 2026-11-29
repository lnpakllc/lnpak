import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight } from 'lucide-react';
import { getData } from '../../lib/api';
import { paragraphs } from '../../lib/constants';
import { Seo, SectionHeading, Icon, List, PageLoader, ErrorState, Skeleton } from '../../components/ui';
import { FaqList, SidebarForm } from './ServicesPages';
import NotFound from './NotFound';
import { PageHero } from '../../components/public/PublicLayout';
import FaqSection from '../../components/public/FaqSection';
import LeadForm from '../../components/LeadForm';
import { useI18n } from '../../context/I18nContext';

// Fallback copy, only used until the admin-managed cards (Admin → Research Support) load or if none exist.
const SERVICES = [
  ['BookOpen', 'Research Guidance', 'Choosing a topic, shaping a research question and planning the work from proposal to submission.'],
  ['FileText', 'Literature Review & Referencing', 'Finding credible sources, organising the review and citing correctly in the style your university requires.'],
  ['Compass', 'Research Proposals & Study Plans', 'Clear, well-structured proposals and statements of purpose for admissions and scholarship applications.'],
  ['Award', 'Publication & Journal Support', 'Formatting, journal selection and guidance on responding to reviewers.'],
  ['Briefcase', 'Professional Documents', 'CVs, cover letters, recommendation-letter guidance and professional profiles that present your work well.'],
  ['Users', 'One-to-One Mentoring', 'Regular sessions with an experienced mentor to keep your research or career plan on track.'],
];

const useResearchServices = () => useQuery({ queryKey: ['content', 'researchServices'], queryFn: () => getData('/content/researchServices', { limit: 50 }), staleTime: 5 * 60 * 1000 });

export default function ResearchSupportPage() {
  const { t } = useI18n();
  const { data, isLoading } = useResearchServices();
  const cards = data?.length ? data : null;
  return (
    <>
      <Seo title={t('Academic Research & Professional Support')} description="Research guidance, proposals, publication support and professional documents for students and professionals." />
      <PageHero eyebrow={t('Academic & Professional')} title={t('Academic Research & Professional Support')} subtitle={t('Guidance for students and professionals — from your first research idea to a polished proposal, paper or professional profile.')} image="/images/education-students.jpg" />
      <section className="container-x py-16">
        <SectionHeading title={t('How we can support you')} subtitle={t('We guide and coach you. The work, and the credit for it, stays yours.')} />
        {isLoading ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-44" />)}</div> : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards ? cards.map((c) => (
              <Link key={c._id || c.slug} to={`/academic-research-support/${c.slug}`} className="card group p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-900"><Icon name={c.icon || 'BookOpen'} className="h-6 w-6" /></span>
                <h3 className="text-lg">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{c.shortDescription}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 group-hover:underline">{t('Learn More')} <ArrowRight className="h-4 w-4" /></span>
              </Link>
            )) : SERVICES.map(([icon, title, d]) => (
              <div key={title} className="card p-6"><span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-900"><Icon name={icon} className="h-6 w-6" /></span><h3 className="text-lg">{t(title)}</h3><p className="mt-1 text-sm text-slate-500">{t(d)}</p></div>
            ))}
          </div>
        )}
      </section>
      <section className="bg-navy-50 py-16">
        <div className="container-x mx-auto max-w-2xl">
          <div className="card p-6">
            <h2 className="text-xl">{t('Tell us what you need')}</h2>
            <p className="mb-4 mt-1 text-sm text-slate-500">{t('Share your topic or goal and our team will reply within one working day. Your request goes straight to our admin team.')}</p>
            <LeadForm service="research_support" formType="research_support_page" submitLabel={t('Send Request')} messagePlaceholder={t('Your field, what you need help with and any deadline…')} />
          </div>
        </div>
      </section>
      <FaqSection page="research-support" className="py-16" />
      <div className="pb-24" />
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
        <SidebarForm title={t('Request this support')} service="research_support" formType={`research_page_${s.slug}`} reference={{ kind: 'service', title: s.title, slug: s.slug }} showService={false} submitLabel={t('Send Request')} />
      </section>
    </>
  );
}
