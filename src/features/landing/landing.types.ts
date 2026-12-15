import type { AppLanguage } from '@/shared/i18n/i18n.types';

export type LandingLanguage = AppLanguage;

export type AuthEntryMode = 'login' | 'register';

export interface LandingContent {
  navigation: {
    possibilities: string;
    customization: string;
    process: string;
    preview: string;
    login: string;
    create: string;
    portfolio: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    reassurance: string;
    projectLabel: string;
    skillsLabel: string;
  };
  possibilities: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      title: string;
      description: string;
      detail: string;
    }>;
  };
  customization: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    resultLabel: string;
    tryDemo: string;
    blocksLabel: string;
    backgroundNames: {
      warm: string;
      violet: string;
      blue: string;
      green: string;
    };
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  learn: {
    eyebrow: string;
    title: string;
    description: string;
    tutorialLabel: string;
    storyLabel: string;
    button: string;
  };
  preview: {
    eyebrow: string;
    title: string;
    description: string;
    createCta: string;
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    note: string;
  };
  footer: {
    tagline: string;
    product: string;
    possibilities: string;
    process: string;
    preview: string;
    access: string;
    login: string;
    create: string;
    copyright: string;
  };
}
