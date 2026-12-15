import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { LandingContent } from '../landing.types';
import { Reveal, SectionHeading } from './LandingPrimitives';
import { LandingPortfolioDemo } from './product/LandingPortfolioDemo';
import '@/features/portfolio-demo/styles/portfolio-demos.css';

export function PortfolioPreviewSection({
  content,
  onCreate,
}: {
  content: LandingContent['preview'];
  onCreate: () => void;
}) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#preview') {
      document.getElementById('preview')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [hash]);

  return (
    <section id="preview" className="landing-section preview-section">
      <div className="landing-container">
        <Reveal>
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
        </Reveal>

        <Reveal className="portfolio-gallery-wrap" delay={0.1}>
          <LandingPortfolioDemo content={content} />
        </Reveal>
      </div>
    </section>
  );
}
