import { MotionConfig } from 'motion/react';
import MainCard from '@/features/cards/components/MainCard';
import UserCard from '@/features/cards/components/UserCard';
import { getSkillAccentColor, getSkillIconSource } from '@/features/skills/components/skillUi';
import { useLanguage } from '@/shared/i18n/useLanguage';
import { getLandingHeroShowcase } from '../../landingHeroDemoData';
import type { LandingContent } from '../../landing.types';

export function LandingHeroDemo({ content }: { content: LandingContent['hero'] }) {
  const { language } = useLanguage();
  const { profile, project, skills, card } = getLandingHeroShowcase(language);
  const cover = project.images.find((image) => image.isCover);

  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-hero-demo">
        <div className="landing-hero-demo__profile">
          <MainCard card={profile} standalone={false} manageWidth={false} />
        </div>

        <section className="landing-hero-demo__project" aria-label={content.projectLabel}>
          {cover && (
            <div className="landing-hero-demo__cover">
              <img src={cover.imageUrl} alt={cover.altText ?? ''} width={760} height={456} />
            </div>
          )}
          <div className="landing-hero-demo__project-copy">
            <p>{content.projectLabel}</p>
            <h3>{project.name}</h3>
            <span>{project.description}</span>
          </div>
        </section>

        <div className="landing-hero-demo__notes">
          <UserCard card={card} className="landing-hero-demo__card" />

          <section className="landing-hero-demo__skills" aria-label={content.skillsLabel}>
            <h3>{content.skillsLabel}</h3>
            <ul>
              {skills.map((skill) => (
                <li key={skill.id}>
                  <span style={{ borderColor: getSkillAccentColor(skill.skillColor) }}>
                    <img src={getSkillIconSource(skill.skillIcon, skill.skillName)} alt="" />
                  </span>
                  {skill.skillName}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
