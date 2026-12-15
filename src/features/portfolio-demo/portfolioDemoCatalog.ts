import type { AppLanguage } from '@/shared/i18n/i18n.types';

export const demoSlugs = ['developer', 'designer', 'photographer'] as const;
export type DemoSlug = (typeof demoSlugs)[number];

const catalog = {
  developer: {
    name: 'Sofía Ríos',
    title: { es: 'Desarrolladora', en: 'Developer' },
    detail: { es: 'Sistemas y producto', en: 'Systems & product' },
  },
  designer: {
    name: 'Inés Robles',
    title: { es: 'Diseñadora', en: 'Designer' },
    detail: { es: 'Diseño gráfico e ilustración', en: 'Graphic design & illustration' },
  },
  photographer: {
    name: 'Bruno Valle',
    title: { es: 'Fotógrafo', en: 'Photographer' },
    detail: { es: 'Paisaje y territorio', en: 'Landscape & place' },
  },
};

export function isDemoSlug(value?: string | null): value is DemoSlug {
  return demoSlugs.some((slug) => slug === value);
}

export function getDemoMeta(slug: DemoSlug, language: AppLanguage) {
  const { name, title, detail } = catalog[slug];
  return { name, title: title[language], detail: detail[language] };
}

export const demoSelectorLabel = { es: 'Elegí un portfolio de ejemplo', en: 'Choose a sample portfolio' };
