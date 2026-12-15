import { Suspense, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { MotionConfig } from 'motion/react';
import MainCard from '@/features/cards/components/MainCard';
import LanguageSwitcher from '@/shared/components/LanguageSwitcher';
import LoadingState from '@/shared/components/LoadingState';
import ParticlesBackground from '@/shared/components/Background/ParticlesBackground';
import { useLanguage } from '@/shared/i18n/useLanguage';
import { getDemoMeta, isDemoSlug } from '../portfolioDemoCatalog';
import { PortfolioDemoData } from '../PortfolioDemoData';
import PortfolioDemoSections from '../components/PortfolioDemoSections';
import '../styles/portfolio-demos.css';

export default function PortfolioDemoPage() {
  const { profile } = useParams();
  const { language, t } = useLanguage();

  useEffect(() => {
    if (!isDemoSlug(profile)) return;
    const previousTitle = document.title;
    document.title = `${getDemoMeta(profile, language).name} | Dixie Cards`;
    return () => { document.title = previousTitle; };
  }, [profile, language]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [profile]);

  if (!isDemoSlug(profile)) {
    return <Navigate to="/#preview" replace />;
  }

  const meta = getDemoMeta(profile, language);
  const backLabel = language === 'es' ? 'Volver a la galería' : 'Back to the gallery';

  return (
    <main className="portfolio-demo-page" data-profile={profile}>
      <header className="portfolio-demo-page__header">
        <div>
          <Link to={`/?example=${profile}#preview`} className="portfolio-demo-page__back">
            <ArrowLeftIcon aria-hidden="true" /> {backLabel}
          </Link>
          <LanguageSwitcher />
        </div>
      </header>
      <div className="portfolio-demo-page__body">
        <h1 className="sr-only">{meta.name} · {meta.title}</h1>
        <MotionConfig reducedMotion="user">
          <Suspense fallback={<LoadingState label={t('loadingPortfolio')} />}>
            <PortfolioDemoData slug={profile}>
              {({ mainCard, portfolio }) => (
                <>
                  {portfolio.particles && (
                    <ParticlesBackground id={`portfolio-demo-${profile}`} config={portfolio.particles} />
                  )}
                  <div className="portfolio-demo-page__content">
                    <MainCard card={mainCard} />
                    <PortfolioDemoSections portfolio={portfolio} />
                  </div>
                </>
              )}
            </PortfolioDemoData>
          </Suspense>
        </MotionConfig>
      </div>
    </main>
  );
}
