import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { motion, useReducedMotion } from 'motion/react';
import type { LandingContent } from '../landing.types';
import { LandingHeroDemo } from './product/LandingHeroDemo';

interface HeroSectionProps {
  content: LandingContent['hero'];
  onCreate: () => void;
}

export function HeroSection({ content, onCreate }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="top" className="landing-hero">
      <div className="landing-hero__glow" aria-hidden="true" />
      <div className="landing-container landing-hero__grid">
        <motion.div
          className="landing-hero__copy"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="landing-eyebrow">
            <i /> {content.eyebrow}
          </span>
          <h1>
            {content.title}{' '}
            <span className="landing-gradient-text">{content.highlight}</span>
          </h1>
          <p>{content.description}</p>
          <div className="landing-hero__actions">
            <button
              type="button"
              className="landing-button landing-button--primary"
              onClick={onCreate}
            >
              {content.primaryCta}
              <ArrowUpRightIcon />
            </button>
            <a className="landing-button landing-button--ghost" href="#process">
              {content.secondaryCta}
              <ArrowDownIcon />
            </a>
          </div>
          <span className="landing-hero__note">
            <CheckIcon /> {content.reassurance}
          </span>
        </motion.div>

        <motion.div
          className="hero-product-demo-wrap"
          initial={
            shouldReduceMotion
              ? undefined
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <LandingHeroDemo content={content} />
        </motion.div>
      </div>
    </section>
  );
}
