import pixelArt from '@/features/landing/assets/gallery/designer-pixel-art.webp';
import anime from '@/features/landing/assets/gallery/designer-anime.webp';
import vector from '@/features/landing/assets/gallery/designer-vector.webp';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import type { UserCardDto } from '@/features/cards/types/userCard.types';
import type { PortfolioDemoFactory } from '../portfolioDemo.types';

const illustrations = [
  {
    title: { es: 'Pixel art', en: 'Pixel art' },
    alt: { es: 'Puesto nocturno iluminado bajo la lluvia', en: 'A glowing night market stall in the rain' },
    image: pixelArt,
    colors: 'bg-[#231b35] text-[#f2e8ff] border-[#594478]',
  },
  {
    title: { es: 'Anime', en: 'Anime' },
    alt: { es: 'Mensajera junto a su bicicleta bajo flores coral', en: 'A courier beside their bike under coral flowers' },
    image: anime,
    colors: 'bg-[#30202d] text-[#ffe7ee] border-[#674056]',
  },
  {
    title: { es: 'Arte vectorial', en: 'Vector art' },
    alt: { es: 'Velero azul entre olas geométricas', en: 'A blue sailboat among geometric waves' },
    image: vector,
    colors: 'bg-[#152b30] text-[#ddf8ef] border-[#345b60]',
  },
];

export const getDemo: PortfolioDemoFactory = (language) => {
  const es = language === 'es';
  const mainCard: UserCardDto = {
    id: 801,
    userId: 0,
    title: mainCardTitle,
    template: 'editorial',
    styleText: 'bg-[#221d35] border-[#55446f] rounded-xl',
    width: 100,
    sortOrder: 0,
    blocks: [{
      id: 8011,
      userCardId: 801,
      type: 'text',
      title: 'Malena Robles',
      content: es ? 'Diseñadora gráfica e ilustradora digital.' : 'Graphic designer and digital illustrator.',
      icon: 'none',
      template: 'compact',
      styleText: 'text-[#f5edff] [&_[data-block-title]]:text-4xl [&_[data-block-title]]:font-bold',
      width: 100,
      sortOrder: 1,
    }],
  };
  const practice: UserCardDto = {
    id: 802,
    userId: 0,
    title: es ? 'Qué hago' : 'What I Do',
    description: es
      ? 'Diseño banners, personajes personalizados, emotes de twitch y otras plataformas de streamings. Elijo la técnica según la necesidad del cliente.'
      : 'I design banners, customized characters, Twitch emotes, and other streaming platforms. I choose the technique based on the client\'s needs.',
    template: 'editorial',
    styleText: 'bg-[#191824] text-[#eee8fc] border-[#3b344e] rounded-xl',
    width: 100,
    sortOrder: 1,
    blocks: [{
      id: 8021,
      userCardId: 802,
      type: 'list',
      title: es ? 'Herramientas' : 'Tools',
      content: 'Illustrator; Procreate; Aseprite',
      icon: 'paint',
      template: 'compact',
      styleText: 'text-[#e6d9ff] [&_li]:bg-[#2b2440] [&_li]:border-[#55446f] [&_[data-block-icon]]:bg-[#302547] [&_[data-block-icon]]:text-[#d2baff]',
      width: 100,
      sortOrder: 1,
    }],
  };
  const work = illustrations.map<UserCardDto>((piece, index) => {
    const id = 803 + index;

    return {
      id,
      userId: 0,
      title: piece.title[language],
      template: 'editorial',
      styleText: `${piece.colors} rounded-xl`,
      width: 33.3,
      sortOrder: index + 2,
      blocks: [{
        id: id * 10 + 1,
        userCardId: id,
        type: 'image',
        title: piece.alt[language],
        mediaUrl: piece.image,
        template: 'main-photo',
        styleText: '[&_[data-block-image]]:aspect-[2/3]',
        width: 100,
        sortOrder: 1,
      }],
    };
  });

  return {
    mainCard,
    portfolio: {
      username: 'ines-robles',
      name: 'Inés',
      lastName: 'Robles',
      showCardNumber: false,
      particles: null,
      cards: [mainCard, practice, ...work],
      projects: [],
      skills: [
        { id: 821, userId: 0, skillName: es ? 'Identidad visual' : 'Visual identity', skillIcon: 'product', skillColor: '#d89376', sortOrder: 1 },
        { id: 822, userId: 0, skillName: es ? 'Ilustración digital' : 'Digital illustration', skillIcon: 'photoshop', skillColor: '#ad89db', sortOrder: 2 },
      ],
      languages: [{
        id: 831, userId: 0, language: es ? 'Español' : 'Spanish', level: es ? 'Nativo' : 'Native', sortOrder: 1,
      }],
      contact: { id: 841, userId: 0, publicEmail: 'ines@example.com' },
      cv: null,
    },
  };
};
