import {
  CheckIcon,
  ChevronDownIcon,
  DocumentTextIcon,
  PhotoIcon,
  QueueListIcon,
  Squares2X2Icon,
} from '@heroicons/react/24/outline';
import { MotionConfig } from 'motion/react';
import { useId, useState } from 'react';
import UserCard from '@/features/cards/components/UserCard';
import { getHexColorFromStyleText, upsertHexColorStyle } from '@/features/cards/services/styleText';
import { useLanguage } from '@/shared/i18n/useLanguage';
import { getEditorDemoCard } from '../../landingDemoData';
import type { LandingContent } from '../../landing.types';

const templateChoices = [
  { value: 'paper', label: 'cardTemplatePaperOption' },
  { value: 'feature', label: 'cardTemplateFeatureOption' },
  { value: 'glass', label: 'cardTemplateGlassOption' },
] as const;

const backgroundChoices = [
  { value: '#282023', name: 'warm' },
  { value: '#272440', name: 'violet' },
  { value: '#1c333d', name: 'blue' },
  { value: '#24382e', name: 'green' },
] as const;

const blockControls = {
  text: { label: 'blockTypeText', icon: DocumentTextIcon },
  image: { label: 'blockTypeImage', icon: PhotoIcon },
  list: { label: 'blockTypeList', icon: QueueListIcon },
} as const;

export function LandingEditorDemo({ content }: { content: LandingContent['customization'] }) {
  const { language, t } = useLanguage();
  const demoId = useId();
  const baseCard = getEditorDemoCard(language);
  const [template, setTemplate] = useState(baseCard.template ?? 'paper');
  const [background, setBackground] = useState(getHexColorFromStyleText(baseCard.styleText, 'bg'));
  const [hiddenBlockIds, setHiddenBlockIds] = useState<number[]>([]);
  const card = {
    ...baseCard,
    template,
    styleText: upsertHexColorStyle(baseCard.styleText, 'bg', background),
    blocks: baseCard.blocks.filter((block) => !hiddenBlockIds.includes(block.id)),
  };

  function toggleBlock(id: number) {
    setHiddenBlockIds((current) =>
      current.includes(id) ? current.filter((blockId) => blockId !== id) : [...current, id],
    );
  }

  return (
    <div className="landing-editor-demo">
      <div className="landing-editor-demo__panel">
        <header>
          <Squares2X2Icon aria-hidden="true" />
          <h3>{t('cardEdit')}</h3>
        </header>
        <p className="landing-editor-demo__hint">{content.tryDemo}</p>

        <div className="landing-editor-demo__controls">
          <label className="landing-editor-demo__field">
            <span>{t('cardTemplate')}</span>
            <span className="landing-editor-demo__select">
              <select value={template} onChange={(event) => setTemplate(event.target.value)}>
                {templateChoices.map((choice) => (
                  <option key={choice.value} value={choice.value}>{t(choice.label)}</option>
                ))}
              </select>
              <ChevronDownIcon aria-hidden="true" />
            </span>
          </label>

          <fieldset className="landing-editor-demo__field">
            <legend>{t('styleColorBackground')}</legend>
            <div className="landing-editor-demo__palette">
              {backgroundChoices.map(({ value, name }) => (
                <label key={value} className="landing-editor-demo__swatch" title={content.backgroundNames[name]}>
                  <input
                    type="radio"
                    name={`${demoId}-background`}
                    value={value}
                    aria-label={content.backgroundNames[name]}
                    checked={background === value}
                    onChange={() => setBackground(value)}
                  />
                  <span style={{ backgroundColor: value }} aria-hidden="true">
                    {value === background && <CheckIcon />}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="landing-editor-demo__field">
            <legend>{content.blocksLabel}</legend>
            <div className="landing-editor-demo__blocks">
              {baseCard.blocks.map((block) => {
                if (block.type !== 'text' && block.type !== 'image' && block.type !== 'list') {
                  return null;
                }
                const { icon: Icon, label } = blockControls[block.type];
                return (
                  <label key={block.id} className="landing-editor-demo__block">
                    <Icon aria-hidden="true" />
                    <span>{t(label)}</span>
                    <input
                      type="checkbox"
                      checked={!hiddenBlockIds.includes(block.id)}
                      onChange={() => toggleBlock(block.id)}
                    />
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>

      <section className="landing-editor-demo__result" aria-labelledby={`${demoId}-result`}>
        <h3 id={`${demoId}-result`}>{content.resultLabel}</h3>
        <MotionConfig reducedMotion="user">
          <UserCard card={card} className="landing-editor-demo__card" />
        </MotionConfig>
      </section>
    </div>
  );
}
