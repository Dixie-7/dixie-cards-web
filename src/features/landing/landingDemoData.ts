import type { UserCardDto } from '@/features/cards/types/userCard.types';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import type { UserContactDto } from '@/features/contact/types/contact.types';
import type { UserFileDto } from '@/features/files/types/userFile.types';
import type { UserLanguageDto } from '@/features/languages/types/language.types';
import type { ProjectDto } from '@/features/projects/types/project.types';
import type { SkillDto } from '@/features/skills/types/skill.types';
import type { LandingLanguage } from './landing.types';
import demoCvUrl from './assets/sofia-rios-cv.pdf?no-inline';
import linocutPhoto from './assets/editor-linocut.webp';

const workspacePhoto = 'https://images.pexels.com/photos/5473309/pexels-photo-5473309.jpeg?auto=compress&w=900';
const projectPhoto = 'https://images.pexels.com/photos/8657287/pexels-photo-8657287.jpeg?auto=compress&w=1000';
const dashboardPhoto = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80';
const studioPhoto = 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=720&q=80';

function getHeroDemo(language: LandingLanguage) {
  const es = language === 'es';
  const mainCard: UserCardDto = {
    id: 301,
    userId: 0,
    title: mainCardTitle,
    template: 'editorial',
    styleText: 'bg-[#141522] border-[#2e3047]',
    width: 100,
    sortOrder: 0,
    blocks: [{
      id: 3101,
      userCardId: 301,
      type: 'text',
      title: 'Mateo Vidal',
      content: es ? 'Diseño y programo experiencias sonoras para la web.' : 'I design and build sound experiences for the web.',
      template: 'compact',
      icon: 'none',
      width: 100,
      sortOrder: 1,
    }],
  };

  const card: UserCardDto = {
    id: 302,
    userId: 0,
    title: es ? 'Acerca de mi' : 'About me',
    template: 'editorial',
    styleText: 'bg-[#1b1826] border-[#38304a]',
    width: 100,
    sortOrder: 1,
    blocks: [{
      id: 3201,
      userCardId: 302,
      type: 'text',
      content: es ? 'Me dedico al desarrollo de videojuegos mobile tanto para android como para iOS.' : 'I develop mobile video games for both Android and iOS.',
      template: 'compact',
      icon: 'none',
      width: 100,
      sortOrder: 1,
    }],
  };

  const project: ProjectDto = {
    id: 303,
    userId: 0,
    name: es ? 'Mapa sonoro' : 'Sound Map',
    description: es ? 'Un archivo web de sonidos cotidianos de Buenos Aires.' : 'A web archive of everyday sounds from Buenos Aires.',
    technologies: 'Audacity; Amplitube; Soundcloud; Suno; Asio4All',
    status: 'published',
    sortOrder: 1,
    images: [{
      id: 3301,
      imageUrl: studioPhoto,
      altText: es ? 'Instrumentos y equipo de grabación en un estudio' : 'Instruments and recording equipment in a studio',
      sortOrder: 1,
      isCover: true,
    }],
  };

  const skills: SkillDto[] = [
    { id: 304, userId: 0, skillName: 'JavaScript', skillIcon: 'javascript', skillColor: '#edca76', sortOrder: 1 },
    { id: 305, userId: 0, skillName: 'CSS', skillIcon: 'css', skillColor: '#97a9fa', sortOrder: 2 },
  ];

  return { mainCard, card, project, skills };
}

export const heroDemos = {
  es: getHeroDemo('es'),
  en: getHeroDemo('en'),
};

export function getEditorDemoCard(language: LandingLanguage): UserCardDto {
  const es = language === 'es';
  return {
    id: 401,
    userId: 0,
    title: es ? 'Tinta y papel' : 'Ink and paper',
    description: es ? 'Ilustraciones hechas para imprimir.' : 'Illustrations made to be printed.',
    template: 'paper',
    styleText: 'bg-[#282023]',
    width: 100,
    sortOrder: 1,
    blocks: [
      {
        id: 4101,
        userCardId: 401,
        type: 'text',
        content: es
          ? 'Tiradas cortas, impresas a mano.'
          : 'Small editions, printed by hand.',
        template: 'compact',
        width: 100,
        sortOrder: 1,
      },
      {
        id: 4102,
        userCardId: 401,
        type: 'image',
        title: es ? 'Rodillo de linograbado con tinta violeta' : 'Linocut roller with purple ink',
        mediaUrl: linocutPhoto,
        template: 'main-photo',
        width: 100,
        sortOrder: 2,
      },
      {
        id: 4103,
        userCardId: 401,
        type: 'list',
        title: es ? 'Técnicas' : 'Techniques',
        content: es ? 'Risografía; Linograbado' : 'Risograph; Linocut',
        icon: 'paint',
        template: 'compact',
        width: 100,
        sortOrder: 3,
      },
    ],
  };
}

const demoContact: UserContactDto = {
  id: 701,
  userId: 0,
  publicEmail: 'sofia@example.com',
  site: 'sofiarios.example',
};

function getFullDemo(language: LandingLanguage) {
  const es = language === 'es';
  const mainCard: UserCardDto = {
    id: 101,
    userId: 0,
    title: mainCardTitle,
    template: 'feature',
    styleText: 'ring-1 ring-violet-500/20',
    width: 100,
    sortOrder: 0,
    blocks: [{
      id: 1001,
      userCardId: 101,
      type: 'text',
      title: 'Flor Nieva',
      content: es
        ? 'Soy desarrolladora. Me gusta entender cómo trabaja un equipo antes de escribir la primera línea de código.'
        : 'I’m a developer. I like to see how a team works before writing the first line of code.',
      icon: 'none',
      template: 'main-presentation',
      width: 100,
      sortOrder: 1,
    }],
  };

  const cards: UserCardDto[] = [
    {
      id: 102,
      userId: 0,
      title: es ? 'Diseñar para una guardia' : 'Designing for a shift',
      description: es
        ? 'Antes de diseñar EasyFarm, seguí un cambio de turno para ver qué quedaba sin anotar.'
        : 'Before designing EasyFarm, I shadowed a shift handover to see what went unwritten.',
      template: 'spotlight',
      styleText: 'ring-1 ring-cyan-500/20 self-start',
      width: 55,
      sortOrder: 1,
      blocks: [
        {
          id: 1101,
          userCardId: 102,
          type: 'media',
          title: es ? 'Cuaderno de trabajo' : 'Work in progress',
          mediaUrl: workspacePhoto,
          caption: es ? 'Primero probé el flujo con el equipo. Después armé el panel.' : 'I tested the workflow with the team first. Then I built the dashboard.',
          icon: 'photo',
          template: 'wide',
          width: 100,
          sortOrder: 1,
        },
        {
          id: 1102,
          userCardId: 102,
          type: 'quote',
          content: es
            ? 'Al empezar el turno, lo primero que necesito saber es qué quedó pendiente.'
            : 'At the start of a shift, I need to know what’s still outstanding.',
          caption: es ? 'Nota de la entrevista' : 'Interview note',
          template: 'aurora',
          width: 100,
          sortOrder: 2,
        },
      ],
    },
    {
      id: 103,
      userId: 0,
      title: es ? 'Código Limpio y bonito' : 'Clean and Beautiful Code',
      description: es ? 'No solo hago que se vea bien, también lo hago eficiente.' : 'I not only make it look good, but I also make it efficient.',
      template: 'editorial',
      styleText: 'ring-1 ring-emerald-500/20 self-start',
      width: 45,
      sortOrder: 2,
      blocks: [{
        id: 1201,
        userCardId: 103,
        type: 'list',
        title: es ? 'Habilidades principales' : 'Main Technologies',
        content: es ? 'Experta en UX; Creadora de librerías; Observadora de detalles; Diseños Responsives' : 'UX Expert; Library Creator; Detail Observer; Responsive Designs',
        icon: 'list',
        template: 'highlight',
        width: 100,
        sortOrder: 1,
      }],
    },
  ];

  const project: ProjectDto = {
    id: 201,
    userId: 0,
    name: 'EasyFarm',
    description: es
      ? 'Un panel que facilita la gestión de turnos, medicamentos y personal dentro de una farmacia. Posee una interfaz clara y accesible, que permite una navegación intuitiva.'
      : 'A dashboard that helps a pharmacy hand over a shift without losing track of requests or expiry dates.',
    technologies: 'React; TypeScript; ASP.NET Core; PostgreSQL',
    releaseDate: '2026-08-18T00:00:00.000Z',
    status: 'published',
    collaborators: 'Camila Torres',
    sortOrder: 1,
    displaySettings: {
      id: 301,
      projectId: 201,
      showStatusTag: true,
      showIcons: true,
      showTechnologies: true,
      showProject: true,
    },
    images: [
      {
        id: 401,
        imageUrl: projectPhoto,
        altText: es ? 'Dos personas trabajan al mostrador de una farmacia' : 'Two people working at a pharmacy counter',
        sortOrder: 1,
        isCover: true,
      },
      {
        id: 402,
        imageUrl: dashboardPhoto,
        altText: es ? 'Foto ilustrativa de un panel de datos en una notebook' : 'Illustrative photo of a data dashboard on a laptop',
        sortOrder: 2,
        isCover: false,
      },
    ],
  };

  const skills: SkillDto[] = [
    {
      id: 501, userId: 0, skillName: 'React', skillIcon: 'react', skillColor: '#65d9e8', sortOrder: 1,
      skillDescription: es ? 'Componentes reutilizables y accesibles.' : 'Reusable, accessible components.',
      skillNote: 'Frontend',
    },
    {
      id: 502, userId: 0, skillName: 'TypeScript', skillIcon: 'typescript', skillColor: '#7c9cff', sortOrder: 2,
      skillDescription: es ? 'Tipos que ayudan a detectar errores temprano.' : 'Types that help catch errors early.',
      skillNote: es ? 'Tipado' : 'Typing',
    },
    {
      id: 503, userId: 0, skillName: 'PostgreSQL', skillIcon: 'sql', skillColor: '#bdb0f5', sortOrder: 3,
      skillDescription: es ? 'Consultas y modelos de datos.' : 'Queries and data models.',
      skillNote: es ? 'Datos' : 'Data',
    },
  ];

  const languages: UserLanguageDto[] = [
    { id: 601, userId: 0, language: es ? 'Español' : 'Spanish', level: es ? 'Nativo' : 'Native', skillPercent: 100, sortOrder: 1 },
    { id: 602, userId: 0, language: es ? 'Inglés' : 'English', level: 'B2', skillPercent: 78, sortOrder: 2 },
  ];

  const cv: UserFileDto = {
    id: 801,
    userId: 0,
    name: 'Sofia-Rios.pdf',
    description: es ? 'CV de ejemplo en español e inglés.' : 'Sample résumé in English and Spanish.',
    fileUrl: demoCvUrl,
    fileType: 'application/pdf',
    isPrimaryCv: true,
    uploadedAt: '2026-09-01T00:00:00.000Z',
  };

  return { mainCard, cards, project, skills, languages, contact: demoContact, cv };
}

export const fullDemos = {
  es: getFullDemo('es'),
  en: getFullDemo('en'),
};
