import { EnvelopeIcon } from '@heroicons/react/24/outline';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import UserCardsSection from '@/features/cards/components/UserCardsSection';
import LanguagesSection from '@/features/languages/components/LanguagesSection';
import ProjectsCarousel from '@/features/projects/components/ProjectsCarousel';
import CvSection from '@/features/public-portfolio/components/CvSection';
import type { PublicPortfolio } from '@/features/public-portfolio/types/publicPortfolio.types';
import SkillsSection from '@/features/skills/components/SkillsSection';
import { useLanguage } from '@/shared/i18n/useLanguage';

export default function PortfolioDemoSections({ portfolio }: { portfolio: PublicPortfolio }) {
  const { t } = useLanguage();
  const cards = portfolio.cards.filter((card) => card.title !== mainCardTitle);

  return (
    <>
      {portfolio.projects.length > 0 && (
        <div className="portfolio-demo-page__projects">
          <ProjectsCarousel projects={portfolio.projects} />
        </div>
      )}
      <UserCardsSection cards={cards} />
      {portfolio.skills.length > 0 && <SkillsSection skills={portfolio.skills} />}
      {portfolio.languages.length > 0 && <LanguagesSection languages={portfolio.languages} />}
      {portfolio.cv && <CvSection cv={portfolio.cv} />}
      {portfolio.contact?.publicEmail && (
        <section className="portfolio-demo-page__contact">
          <h2>{t('contactTitle')}</h2>
          <p><EnvelopeIcon aria-hidden="true" /> {portfolio.contact.publicEmail}</p>
        </section>
      )}
    </>
  );
}
