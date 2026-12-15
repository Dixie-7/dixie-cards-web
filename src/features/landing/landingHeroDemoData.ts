import type { UserCardDto } from '@/features/cards/types/userCard.types';
import type { ProjectDto } from '@/features/projects/types/project.types';
import type { SkillDto } from '@/features/skills/types/skill.types';
import portraitUrl from './assets/hero-portrait.webp';
import projectImageUrl from './assets/hero-dixie-cards.webp';
import { heroDemos } from './landingDemoData';
import type { LandingLanguage } from './landing.types';

export function getLandingHeroShowcase(language: LandingLanguage) {
  const es = language === 'es';
  const { mainCard, card } = heroDemos[language];

  const profile: UserCardDto = {
    ...mainCard,
    styleText: 'border-[#3c3659] bg-linear-to-br from-[#26203a] to-[#141724]',
    blocks: [
      {
        id: 3102,
        userCardId: mainCard.id,
        type: 'image',
        title: es ? 'Retrato de ejemplo' : 'Sample profile portrait',
        mediaUrl: portraitUrl,
        template: 'main-photo',
        styleText: '[&_[data-block-image]]:aspect-square',
        width: 24,
        sortOrder: 1,
      },
      {
        ...mainCard.blocks[0],
        content: es ? 'Desarrollador de videojuegos' : 'Videogames developer',
        styleText: '[&_[data-block-title]]:text-4xl [&_[data-block-title]]:font-bold [&_[data-block-content]]:text-lg',
        width: 76,
        sortOrder: 2,
      },
    ],
  };

  const project: ProjectDto = {
    id: 306,
    userId: 0,
    name: 'Black Rock Shooter',
    description: es
      ? 'Juego shooter con batallas pvp intensas y un sistema único de personalización de personajes.'
      : 'Shooter game with intense pvp battles and a unique character customization system.',
    technologies: 'React; Unity; CSS; CSharp',
    status: 'published',
    sortOrder: 1,
    images: [{
      id: 3302,
      imageUrl: projectImageUrl,
      altText: es
        ? 'Black Rock Shooter Screenshot'
        : 'Black Rock Shooter Screenshot',
      sortOrder: 1,
      isCover: true,
    }],
  };

  const skills: SkillDto[] = [
    { id: 311, userId: 0, skillName: 'React', skillIcon: 'react', skillColor: '#73d7e9', sortOrder: 1 },
    { id: 312, userId: 0, skillName: 'CSS', skillIcon: 'css', skillColor: '#a1aaff', sortOrder: 2 },
    { id: 313, userId: 0, skillName: 'C#', skillIcon: 'csharp', skillColor: '#bfa6f6', sortOrder: 3 },
    { id: 314, userId: 0, skillName: 'Unity', skillIcon: 'default', skillColor: '#ebc487', sortOrder: 4 },
  ];

  return { profile, project, skills, card };
}
