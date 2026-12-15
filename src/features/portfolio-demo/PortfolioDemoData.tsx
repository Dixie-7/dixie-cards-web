import { lazy, type ReactNode } from 'react';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { DemoSlug } from './portfolioDemoCatalog';
import type { PortfolioDemo, PortfolioDemoFactory } from './portfolioDemo.types';

type DemoDataProps = { children: (demo: PortfolioDemo) => ReactNode };

function lazyDemo(load: () => Promise<{ getDemo: PortfolioDemoFactory }>) {
  return lazy(async () => {
    const { getDemo } = await load();

    function DemoData({ children }: DemoDataProps) {
      const { language } = useLanguage();
      return children(getDemo(language));
    }

    return { default: DemoData };
  });
}

const dataByProfile = {
  developer: lazyDemo(() => import('./data/developer')),
  designer: lazyDemo(() => import('./data/designer')),
  photographer: lazyDemo(() => import('./data/photographer')),
};

export function PortfolioDemoData({ slug, children }: DemoDataProps & { slug: DemoSlug }) {
  const Data = dataByProfile[slug];
  return <Data>{children}</Data>;
}
