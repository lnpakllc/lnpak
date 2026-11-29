import { Seo } from '../../components/ui';
import { PageHero } from '../../components/public/PublicLayout';
import FaqSection from '../../components/public/FaqSection';
import { useI18n } from '../../context/I18nContext';

export default function FaqPage() {
  const { t } = useI18n();
  return (
    <>
      <Seo title="Frequently Asked Questions" description="Answers to common questions about visas, study abroad, scholarships, tours and our services." />
      <PageHero eyebrow="Help" title="Frequently Asked Questions" subtitle="Answers to the questions we hear most. Cannot find yours? Our team is happy to help." />
      <FaqSection title={t('All questions')} filter className="py-16" />
      <div className="pb-24" />
    </>
  );
}
