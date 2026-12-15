import ferragudo from '@/features/landing/assets/gallery/gallery-coast-ferragudo.webp';
import nordeste from '@/features/landing/assets/gallery/gallery-coast-nordeste.webp';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import type { UserCardDto } from '@/features/cards/types/userCard.types';
import type { PortfolioDemoFactory } from '../portfolioDemo.types';

export const getDemo: PortfolioDemoFactory = (language) => {
  const es = language === 'es';
  const ferragudoAlt = es ? 'Costa de Ferragudo al atardecer' : 'The Ferragudo coast at sunset';
  const nordesteAlt = es ? 'Faro y acantilados de Nordeste, en las Azores' : 'The lighthouse and cliffs of Nordeste in the Azores';
  const mainCard: UserCardDto = {
    id: 901,
    userId: 0,
    title: mainCardTitle,
    template: 'editorial',
    styleText: 'bg-[#f2f3ee] border-[#acbcb9]',
    width: 100,
    sortOrder: 0,
    blocks: [{
      id: 9011,
      userCardId: 901,
      type: 'text',
      title: 'Bruno Valle',
      content: es ? 'Fotografía de paisaje y territorio.' : 'Landscape photography and a sense of place.',
      icon: 'none',
      template: 'compact',
      styleText: 'text-[#203639] [&_[data-block-title]]:text-4xl [&_[data-block-title]]:font-medium',
      width: 100,
      sortOrder: 1,
    }],
  };
  const cards: UserCardDto[] = [{
    id: 902,
    userId: 0,
    title: es ? 'Apuntes de costa' : 'Coastal notes',
    template: 'editorial',
    styleText: 'bg-[#edf0ee] text-[#203639] border-[#acbcb9]',
    width: 50,
    sortOrder: 1,
    blocks: [{
      id: 9021,
      userCardId: 902,
      type: 'image',
      title: nordesteAlt,
      mediaUrl: nordeste,
      caption: 'Nordeste, Azores',
      template: 'main-photo',
      width: 100,
      sortOrder: 1,
    }],
  }, {
    id: 903,
    userId: 0,
    title: es ? 'Luz de la tarde' : 'Late light',
    template: 'editorial',
    styleText: 'bg-[#edf0ee] text-[#203639] border-[#acbcb9]',
    width: 50,
    sortOrder: 2,
    blocks: [{
      id: 9031,
      userCardId: 903,
      type: 'image',
      title: ferragudoAlt,
      mediaUrl: ferragudo,
      caption: 'Ferragudo, Algarve',
      template: 'main-photo',
      width: 100,
      sortOrder: 1,
    }],
  }];

  return {
    mainCard,
    portfolio: {
      username: 'bruno-valle',
      name: 'Bruno',
      lastName: 'Valle',
      showCardNumber: false,
      particles: null,
      cards: [mainCard, ...cards],
      projects: [{
        id: 910,
        userId: 0,
        name: es ? 'Entre mareas' : 'Between Tides',
        description: es
          ? 'Una serie sobre la luz que cambia entre el Atlántico y la orilla portuguesa.'
          : 'A series about shifting light along Portugal’s Atlantic coast.',
        technologies: '',
        status: 'published',
        sortOrder: 1,
        displaySettings: { id: 911, projectId: 910, showStatusTag: false, showIcons: false, showTechnologies: false, showProject: true },
        images: [
          { id: 912, imageUrl: ferragudo, altText: ferragudoAlt, sortOrder: 1, isCover: true },
          { id: 913, imageUrl: nordeste, altText: nordesteAlt, sortOrder: 2, isCover: false },
        ],
      }],
      skills: [],
      languages: [],
      contact: { id: 941, userId: 0, publicEmail: 'bruno@example.com' },
      cv: null,
    },
  };
};
