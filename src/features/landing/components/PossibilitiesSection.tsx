import {
  BriefcaseIcon,
  ChatBubbleLeftRightIcon,
  CodeBracketIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline';
import type { ComponentType, CSSProperties, SVGProps } from 'react';
import { useLanguage } from '@/shared/i18n/useLanguage';
import { fullDemos, heroDemos } from '../landingDemoData';
import type { LandingContent } from '../landing.types';
import { Reveal, SectionHeading } from './LandingPrimitives';

const icons: Array<ComponentType<SVGProps<SVGSVGElement>>> = [
  FolderOpenIcon,
  CodeBracketIcon,
  ChatBubbleLeftRightIcon,
  Squares2X2Icon,
  BriefcaseIcon,
  DocumentTextIcon,
];

function CapabilityPreview({ index }: { index: number }) {
  const { language, t } = useLanguage();
  const { languages, contact, cv } = fullDemos[language];
  const { project, skills, card } = heroDemos[language];

  if (index === 0) {
    const technologies = project.technologies
      .split(';')
      .map((technology) => technology.trim())
      .slice(0, 3);

    return (
      <div className="possibility-real-project">
        <div className="possibility-real-project__image">
          <img
            src={project.images[0]?.imageUrl}
            alt=""
            loading="lazy"
          />
          <span>{t('projectPublished')}</span>
        </div>
        <div>
          <strong>{project.name}</strong>
          <div className="possibility-chip-row">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="possibility-real-skills">
        {skills.map((skill) => (
          <span
            key={skill.id}
            style={{ '--skill-color': skill.skillColor } as CSSProperties}
          >
            <i />
            <span>
              <strong>{skill.skillName}</strong>
            </span>
          </span>
        ))}
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="possibility-real-languages">
        {languages.map((language) => (
          <div key={language.id}>
            <span>
              <strong>{language.language}</strong>
              <small>{language.level}</small>
            </span>
            <i>
              <b style={{ width: `${language.skillPercent}%` }} />
            </i>
          </div>
        ))}
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="possibility-real-blocks">
        <span className="possibility-real-blocks__card">
          {card.title}
        </span>
        <div>
          {card.blocks.map((block) => (
            <article key={block.id}>
              {block.title && <span>{block.title}</span>}
              {block.content && <p>{block.content}</p>}
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (index === 4) {
    return (
      <div className="possibility-real-contact">
        <span>
          <small>Email</small>
          <span>{contact.publicEmail}</span>
        </span>
        {contact.site && (
          <span>
            <small>{t('contactWebsite')}</small>
            <span>{contact.site}</span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="possibility-real-document">
      <DocumentTextIcon />
      <span>
        <strong>{cv.name}</strong>
        <small>PDF</small>
      </span>
    </div>
  );
}

export function PossibilitiesSection({
  content,
}: {
  content: LandingContent['possibilities'];
}) {
  return (
    <section id="possibilities" className="landing-section possibilities-section">
      <div className="landing-container">
        <Reveal>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>

        <div className="possibilities-grid">
          {content.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Reveal
                key={item.title}
                delay={(index % 3) * 0.07}
                className={`possibility-card possibility-card--${index + 1}`}
              >
                <article>
                  <div className="possibility-card__top">
                    <span>{item.detail}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <CapabilityPreview index={index} />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
