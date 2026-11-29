import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Seo } from '../../components/ui';
import { useI18n } from '../../context/I18nContext';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="container-x flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
      <Seo title="Page not found" noindex />
      <Compass className="mb-4 h-14 w-14 text-navy-700" />
      <h1 className="text-3xl">{t('This page took a different route')}</h1>
      <p className="mt-2 max-w-md text-slate-500">{t('The page you are looking for does not exist or has been moved.')}</p>
      <div className="mt-6 flex gap-3"><Link to="/" className="btn-primary">{t('Go home')}</Link><Link to="/contact" className="btn-outline">{t('Contact us')}</Link></div>
    </section>
  );
}
