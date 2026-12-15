import { CheckIcon } from '@heroicons/react/24/outline';
import type { LandingContent } from '../landing.types';
import { Reveal, SectionHeading } from './LandingPrimitives';
import { LandingEditorDemo } from './product/LandingEditorDemo';

export function CustomizationSection({
  content,
}: {
  content: LandingContent['customization'];
}) {
  return (
    <section id="customization" className="landing-section customization-section">
      <div className="landing-container customization-layout">
        <Reveal className="customization-copy">
          <SectionHeading
            eyebrow={content.eyebrow}
            title={content.title}
            description={content.description}
          />
          <ul className="customization-list">
            {content.bullets.map((bullet) => (
              <li key={bullet}>
                <span>
                  <CheckIcon />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="customization-demo" delay={0.12}>
          <LandingEditorDemo content={content} />
        </Reveal>
      </div>
    </section>
  );
}
