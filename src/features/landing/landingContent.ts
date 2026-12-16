import type { LandingContent, LandingLanguage } from './landing.types';

export const landingContent: Record<LandingLanguage, LandingContent> = {
  es: {
    navigation: {
      possibilities: 'Qué podés mostrar',
      customization: 'Personalización',
      process: 'Cómo funciona',
      preview: 'Preview',
      login: 'Iniciar sesión',
      create: 'Crear portfolio',
      portfolio: 'Mi portfolio',
      openMenu: 'Abrir navegación',
      closeMenu: 'Cerrar navegación',
    },
    hero: {
      eyebrow: 'Portfolios con verdadera personalidad',
      title: 'Tu trabajo merece algo mejor que',
      highlight: 'un PDF.',
      description:
        'Diseñá un portfolio vivo, modular y listo para compartir. Mostrá proyectos, skills y todo lo que te hace diferente en un espacio realmente tuyo.',
      primaryCta: 'Crear mi portfolio',
      secondaryCta: 'Ver cómo funciona',
      reassurance: 'Sin plantillas rígidas. Editalo cuando quieras.',
      projectLabel: 'Proyecto destacado',
      skillsLabel: 'Habilidades',
    },
    possibilities: {
      eyebrow: 'Todo en un solo lugar',
      title: 'Mucho más que una presentación bonita.',
      description:
        'Proyectos, cards y datos profesionales reales, organizados en un portfolio público que podés actualizar cuando quieras.',
      items: [
        {
          title: 'Proyectos',
          description: 'Imágenes, estado, descripción, colaboradores y tecnologías.',
          detail: '01 / Trabajo',
        },
        {
          title: 'Skills',
          description: 'Nombre, icono, color, descripción y una nota propia.',
          detail: '02 / Expertise',
        },
        {
          title: 'Idiomas',
          description: 'Nivel y porcentaje configurables para cada idioma.',
          detail: '03 / Comunicación',
        },
        {
          title: 'Contenido propio',
          description: 'Cards con bloques de texto, listas, imágenes, video, archivos y citas.',
          detail: '04 / Tu formato',
        },
        {
          title: 'Contacto',
          description: 'Email, teléfono, web y tus redes profesionales.',
          detail: '05 / Conexión',
        },
        {
          title: 'CV',
          description: 'Un archivo principal listo para abrir o descargar.',
          detail: '06 / Trayectoria',
        },
      ],
    },
    customization: {
      eyebrow: 'Tu espacio, tus reglas',
      title: 'Una estructura flexible que se adapta a vos.',
      description:
        'Elegí qué secciones publicar y construí cards a tu medida con templates, anchos, estilos y bloques combinables.',
      bullets: [
        'Ordená cards, bloques, proyectos, skills e idiomas',
        'Activá solo las secciones y datos que quieras mostrar',
        'Combiná texto, listas, imágenes, video, archivos y citas',
      ],
      resultLabel: 'Resultado',
      tryDemo: 'Probá los controles y mirá cómo cambia la tarjeta.',
      blocksLabel: 'Bloques de contenido',
      backgroundNames: { warm: 'Tinta cálida', violet: 'Violeta', blue: 'Azul petróleo', green: 'Verde bosque' },
    },
    process: {
      eyebrow: 'Simple desde el primer minuto',
      title: 'De una cuenta vacía a un portfolio listo para compartir.',
      description: 'Tres pasos claros. El resto lo define tu trabajo.',
      steps: [
        {
          number: '01',
          title: 'Creá tu cuenta',
          description: 'Entrá a tu espacio y elegí cómo querés presentarte.',
        },
        {
          number: '02',
          title: 'Completá tu portfolio',
          description: 'Creá tu MainCard y sumá proyectos, skills, idiomas, CV y cards.',
        },
        {
          number: '03',
          title: 'Compartilo',
          description: 'Compartí tu URL pública y actualizá el contenido cuando quieras.',
        },
      ],
    },
    learn: {
      eyebrow: 'Dos videos, una mirada completa',
      title: 'Conocé Dixie Cards por dentro.',
      description:
        'Aprendé a crear tu portfolio paso a paso y descubrí las decisiones de producto y desarrollo detrás de la plataforma.',
      tutorialLabel: 'Ayúdame a crear un portfolio',
      storyLabel: 'Acerca de Dixie Cards',
      button: 'Enséñame!',
    },
    preview: {
      eyebrow: 'Esto podría ser tuyo',
      title: 'Tres maneras de mostrar tu trabajo.',
      description:
        'Explorá tres perfiles de ejemplo. Cada uno combina las plantillas, bloques y proyectos de Dixie Cards a su manera.',
      createCta: 'Creá el tuyo',
    },
    finalCta: {
      eyebrow: 'Tu próxima oportunidad puede empezar acá',
      title: 'Portafolios con personalidad con una mirada profesional. Dejá que hable por vos',
      description:
        'Dale a tu trabajo un lugar a la altura de todo lo que invertiste en crearlo.',
      button: 'Crear mi portfolio',
      note: 'Empezá hoy. Hacelo tuyo.',
    },
    footer: {
      tagline: 'Portafolios para personas que buscan calidad y originalidad.',
      product: 'Producto',
      possibilities: 'Qué podés mostrar',
      process: 'Cómo funciona',
      preview: 'Preview',
      access: 'Acceso',
      login: 'Iniciar sesión',
      create: 'Crear portfolio',
      copyright: 'Dixie Cards. Hecho por vos para el resto.',
    },
  },
  en: {
    navigation: {
      possibilities: 'What you can show',
      customization: 'Customization',
      process: 'How it works',
      preview: 'Preview',
      login: 'Sign in',
      create: 'Create portfolio',
      portfolio: 'My portfolio',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
    },
    hero: {
      eyebrow: 'Portfolios with true personality',
      title: 'Your work deserves better than',
      highlight: 'a PDF.',
      description:
        'Design a living, modular portfolio ready to share. Show projects, skills and everything that makes you different in a space that is truly yours.',
      primaryCta: 'Create my portfolio',
      secondaryCta: 'See how it works',
      reassurance: 'No rigid templates. Update it whenever you want.',
      projectLabel: 'Featured project',
      skillsLabel: 'Skills',
    },
    possibilities: {
      eyebrow: 'Everything in one place',
      title: 'Much more than a polished introduction.',
      description:
        'Real projects, cards and professional details organized into a public portfolio you can update whenever you want.',
      items: [
        {
          title: 'Projects',
          description: 'Images, status, description, collaborators and technologies.',
          detail: '01 / Work',
        },
        {
          title: 'Skills',
          description: 'Name, icon, color, description and your own note.',
          detail: '02 / Expertise',
        },
        {
          title: 'Languages',
          description: 'A configurable level and percentage for every language.',
          detail: '03 / Communication',
        },
        {
          title: 'Custom content',
          description: 'Cards with text, list, image, video, file and quote blocks.',
          detail: '04 / Your format',
        },
        {
          title: 'Contact',
          description: 'Email, phone, website and professional networks.',
          detail: '05 / Connection',
        },
        {
          title: 'Resume',
          description: 'A primary file ready to open or download.',
          detail: '06 / Experience',
        },
      ],
    },
    customization: {
      eyebrow: 'Your space, your rules',
      title: 'A flexible structure that adapts to you.',
      description:
        'Choose which sections to publish and build cards with templates, widths, styles and composable blocks.',
      bullets: [
        'Order cards, blocks, projects, skills and languages',
        'Enable only the sections and details you want to show',
        'Combine text, lists, images, video, files and quotes',
      ],
      resultLabel: 'Result',
      tryDemo: 'Try the controls and watch the card change.',
      blocksLabel: 'Content blocks',
      backgroundNames: { warm: 'Warm ink', violet: 'Violet', blue: 'Deep teal', green: 'Forest green' },
    },
    process: {
      eyebrow: 'Simple from the first minute',
      title: 'From an empty account to a portfolio ready to share.',
      description: 'Three clear steps. Your work defines the rest.',
      steps: [
        {
          number: '01',
          title: 'Create your account',
          description: 'Enter your space and choose how you want to show up.',
        },
        {
          number: '02',
          title: 'Build your portfolio',
          description: 'Create your MainCard and add projects, skills, languages, a resume and cards.',
        },
        {
          number: '03',
          title: 'Share it',
          description: 'Share your public URL and update the content whenever you want.',
        },
      ],
    },
    learn: {
      eyebrow: 'Two videos, the complete picture',
      title: 'Get to know Dixie Cards from the inside.',
      description:
        'Learn how to build your portfolio step by step and explore the product and development decisions behind the platform.',
      tutorialLabel: 'Product tutorial',
      storyLabel: 'How it was built',
      button: 'Teach me about Dixie Cards',
    },
    preview: {
      eyebrow: 'This could be yours',
      title: 'Three ways to show your work.',
      description:
        'Explore three sample profiles. Each puts Dixie Cards templates, blocks and projects together in its own way.',
      createCta: 'Create yours',
    },
    finalCta: {
      eyebrow: 'Your next opportunity can start here',
      title: 'Your portfolio should speak for you before you have to.',
      description:
        'Give your work a space worthy of everything you put into creating it.',
      button: 'Create my portfolio',
      note: 'Start today. Make it yours.',
    },
    footer: {
      tagline: 'Modular portfolios highlighting your work and your personality.',
      product: 'Product',
      possibilities: 'What you can show',
      process: 'How it works',
      preview: 'Preview',
      access: 'Access',
      login: 'Sign in',
      create: 'Create portfolio',
      copyright: 'Dixie Cards. Made by you for everyone else.',
    },
  },
};
