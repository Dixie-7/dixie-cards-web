import { Suspense, useId } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CameraIcon, CodeBracketIcon, SwatchIcon } from '@heroicons/react/24/outline';
import MainCard from '@/features/cards/components/MainCard';
import UserCard from '@/features/cards/components/UserCard';
import {
  demoSelectorLabel,
  demoSlugs,
  getDemoMeta,
  isDemoSlug,
  type DemoSlug,
} from '@/features/portfolio-demo/portfolioDemoCatalog';
import { PortfolioDemoData } from '@/features/portfolio-demo/PortfolioDemoData';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { LandingContent } from '../../landing.types';

const profileIcons = {
  developer: CodeBracketIcon,
  designer: SwatchIcon,
  photographer: CameraIcon,
};

export function LandingPortfolioDemo({ content }: {
  content: LandingContent['preview'];
  
}) {
  const { language, t } = useLanguage();
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const requested = params.get('example');
  const slug: DemoSlug = isDemoSlug(requested) ? requested : 'developer';
  const groupId = useId();
  const previewId = `${groupId}-preview`;

  function selectDemo(value: DemoSlug) {
    params.set('example', value);
    navigate({ search: params.toString(), hash }, { replace: true, preventScrollReset: true });
  }

  return (
    <div className="portfolio-gallery" data-profile={slug}>
      <fieldset className="portfolio-gallery__selector">
        <legend className="sr-only">{demoSelectorLabel[language]}</legend>
        {demoSlugs.map((profile) => {
          const Icon = profileIcons[profile];
          const meta = getDemoMeta(profile, language);

          return (
            <label key={profile} className="portfolio-gallery__choice" data-choice={profile}>
              <input
                className="sr-only"
                type="radio"
                name={groupId}
                value={profile}
                checked={slug === profile}
                onChange={() => selectDemo(profile)}
                aria-controls={previewId}
              />
              <span className="portfolio-gallery__choice-body">
                <Icon aria-hidden="true" />
                <span>
                  <strong>{meta.title}</strong>
                  <small>{meta.detail}</small>
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <div id={previewId} className="portfolio-gallery__stage">
        <MotionConfig reducedMotion="user">
          <Suspense fallback={<div className="portfolio-gallery__loading" role="status">{t('loadingContent')}</div>}>
            <PortfolioDemoData slug={slug}>
              {({ mainCard, portfolio }) => {
                const project = portfolio.projects.find((item) => item.displaySettings?.showProject !== false);
                const cover = project?.images.find((item) => item.isCover) ?? project?.images[0];
                const [card, ...workCards] = portfolio.cards.filter((item) => item.title !== mainCardTitle);

                return (
                  <div className="portfolio-gallery__preview">
                    <div className="portfolio-gallery__cards">
                      <MainCard card={mainCard} standalone={false} />
                      {card && (
                        <UserCard
                          card={card}
                          className="portfolio-gallery__sample-card"
                        />
                      )}
                    </div>
                    {slug === 'designer' && (
                      <div className="portfolio-gallery__work">
                        {workCards.map((workCard) => (
                          <UserCard key={workCard.id} card={workCard} className="portfolio-gallery__art-card" />
                        ))}
                      </div>
                    )}
                    {project && slug !== 'designer' && (
                      <figure className="portfolio-gallery__project">
                        {cover && (
                          <img
                            src={cover.imageUrl}
                            alt={cover.altText ?? ''}
                            loading="lazy"
                            decoding="async"
                          />
                        )}
                        <figcaption>
                          <h3>{project.name}</h3>
                          <p>{project.description}</p>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                );
              }}
            </PortfolioDemoData>
          </Suspense>
        </MotionConfig>
      </div>

    </div>
  );
}
