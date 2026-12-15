import type { UserCardDto } from '@/features/cards/types/userCard.types';
import type { PublicPortfolio } from '@/features/public-portfolio/types/publicPortfolio.types';
import type { AppLanguage } from '@/shared/i18n/i18n.types';

export interface PortfolioDemo {
  portfolio: PublicPortfolio;
  mainCard: UserCardDto;
}

export type PortfolioDemoFactory = (language: AppLanguage) => PortfolioDemo;
