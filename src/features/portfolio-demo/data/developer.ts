import { fullDemos } from '@/features/landing/landingDemoData';
import dashboard from '@/features/landing/assets/gallery/gallery-dashboard.webp';
import pharmacy from '@/features/landing/assets/gallery/gallery-pharmacy.webp';
import { defaultUserParticlesConfig } from '@/features/user-config/types/userConfig.types';
import type { PortfolioDemoFactory } from '../portfolioDemo.types';

export const getDemo: PortfolioDemoFactory = (language) => {
  const es = language === 'es';
  const base = fullDemos[language];
  const mainCard = {
    ...base.mainCard,
    template: 'editorial',
    styleText: 'bg-[#142029] border-[#315365]',
    blocks: base.mainCard.blocks.map((block) => ({
      ...block,
      template: 'compact',
      styleText: 'text-[#f0f7fc] [&_[data-block-title]]:text-4xl [&_[data-block-title]]:font-bold',
      content: es ? 'Desarrollo web para equipos que trabajan por turnos.' : 'Web development for teams that work in shifts.',
    })),
  };
  const [caseStudy, checklist] = base.cards;
  const cards = [
    { ...checklist, sortOrder: 1 },
    {
      ...caseStudy,
      sortOrder: 2,
      blocks: caseStudy.blocks.map((block) =>
        block.type === 'media'
          ? {
              ...block,
              title: es ? 'Referencia de interfaz' : 'Interface reference',
              mediaUrl: dashboard,
            }
          : block,
      ),
    },
  ];
  const project = {
    ...base.project,
    displaySettings: {
      id: 301,
      projectId: base.project.id,
      showStatusTag: true,
      showIcons: false,
      showTechnologies: true,
      showProject: true,
    },
    images: [
      { ...base.project.images[0], imageUrl: pharmacy },
      { ...base.project.images[1], imageUrl: dashboard },
    ],
  };

  return {
    mainCard,
    portfolio: {
      username: 'sofia-rios',
      name: 'Sofía',
      lastName: 'Ríos',
      showCardNumber: false,
      particles: {
        ...defaultUserParticlesConfig,
        count: 32,
        color: '#69d4ef',
        opacity: 0.19,
        speed: 0.25,
        linksEnabled: true,
        linksColor: '#4b8198',
        hoverEnabled: false,
      },
      projects: [project],
      cards: [mainCard, ...cards],
      skills: base.skills.map((skill) =>
        skill.skillIcon === 'typescript' ? { ...skill, skillIcon: 'coding' } : skill,
      ),
      languages: base.languages,
      contact: base.contact,
      cv: base.cv,
    },
  };
};
