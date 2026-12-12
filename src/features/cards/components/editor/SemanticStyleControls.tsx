import { ChevronDownIcon, SwatchIcon } from '@heroicons/react/24/outline';
import { useId, useMemo, useState } from 'react';
import type { StyleOption } from '@/features/cards/constants/cardEditorOptions';
import {
  clearStyleOptionGroup,
  getHexColorFromStyleText,
  isValidHexColor,
  styleTextIncludes,
  toggleStyleOption,
  type HexColorTarget,
  upsertHexColorStyle,
} from '@/features/cards/services/styleText';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { TranslationKey } from '@/shared/i18n/translations';

type StyleCategory =
  | 'typography'
  | 'layout'
  | 'spacing'
  | 'appearance'
  | 'sizing'
  | 'behavior'
  | 'advanced';
type StyleControlKind = 'segmented' | 'scale' | 'swatches' | 'select';

interface StyleGroupMeta {
  category: StyleCategory;
  control: StyleControlKind;
  labelKey: TranslationKey;
}

const categoryOrder: StyleCategory[] = [
  'typography',
  'layout',
  'spacing',
  'appearance',
  'sizing',
  'behavior',
  'advanced',
];

const categoryLabelKeys: Record<StyleCategory, TranslationKey> = {
  typography: 'styleCategoryTypography',
  layout: 'styleCategoryLayout',
  spacing: 'styleCategorySpacing',
  appearance: 'styleCategoryAppearance',
  sizing: 'styleCategorySizing',
  behavior: 'styleCategoryBehavior',
  advanced: 'styleCategoryAdvanced',
};

const groupOrder = [
  'textAlign',
  'titleAlign',
  'titleSize',
  'titleWeight',
  'contentSize',
  'contentWeight',
  'contentAlign',
  'verticalPosition',
  'horizontalPosition',
  'blockDistribution',
  'titleSpacing',
  'titlePaddingX',
  'titlePaddingY',
  'descriptionSpacing',
  'descriptionPaddingX',
  'descriptionPaddingY',
  'contentSpacing',
  'contentPaddingX',
  'contentPaddingY',
  'headerSpacing',
  'spacingX',
  'spacingY',
  'margin',
  'marginTop',
  'marginBottom',
  'blockSpacing',
  'blockSpacingX',
  'surface',
  'accent',
  'opacity',
  'shadow',
  'radius',
  'height',
  'overflow',
] as const;

type KnownStyleGroup = (typeof groupOrder)[number];

const styleGroupMeta: Record<KnownStyleGroup, StyleGroupMeta> = {
  textAlign: { category: 'typography', control: 'segmented', labelKey: 'styleGroupTextAlign' },
  titleAlign: { category: 'typography', control: 'segmented', labelKey: 'styleGroupTitleAlign' },
  titleSize: { category: 'typography', control: 'scale', labelKey: 'styleGroupTitleSize' },
  titleWeight: { category: 'typography', control: 'segmented', labelKey: 'styleGroupTitleWeight' },
  contentSize: { category: 'typography', control: 'scale', labelKey: 'styleGroupContentSize' },
  contentWeight: { category: 'typography', control: 'segmented', labelKey: 'styleGroupContentWeight' },
  contentAlign: { category: 'layout', control: 'segmented', labelKey: 'styleGroupContentAlign' },
  verticalPosition: { category: 'layout', control: 'segmented', labelKey: 'styleGroupVerticalPosition' },
  horizontalPosition: { category: 'layout', control: 'segmented', labelKey: 'styleGroupHorizontalPosition' },
  blockDistribution: { category: 'layout', control: 'select', labelKey: 'styleGroupBlockDistribution' },
  titleSpacing: { category: 'spacing', control: 'scale', labelKey: 'styleGroupTitleSpacing' },
  titlePaddingX: { category: 'spacing', control: 'scale', labelKey: 'styleGroupTitlePaddingX' },
  titlePaddingY: { category: 'spacing', control: 'scale', labelKey: 'styleGroupTitlePaddingY' },
  descriptionSpacing: { category: 'spacing', control: 'scale', labelKey: 'styleGroupDescriptionSpacing' },
  descriptionPaddingX: { category: 'spacing', control: 'scale', labelKey: 'styleGroupDescriptionPaddingX' },
  descriptionPaddingY: { category: 'spacing', control: 'scale', labelKey: 'styleGroupDescriptionPaddingY' },
  contentSpacing: { category: 'spacing', control: 'scale', labelKey: 'styleGroupContentSpacing' },
  contentPaddingX: { category: 'spacing', control: 'scale', labelKey: 'styleGroupContentPaddingX' },
  contentPaddingY: { category: 'spacing', control: 'scale', labelKey: 'styleGroupContentPaddingY' },
  headerSpacing: { category: 'spacing', control: 'scale', labelKey: 'styleGroupHeaderSpacing' },
  spacingX: { category: 'spacing', control: 'scale', labelKey: 'styleGroupSpacingX' },
  spacingY: { category: 'spacing', control: 'scale', labelKey: 'styleGroupSpacingY' },
  margin: { category: 'spacing', control: 'scale', labelKey: 'styleGroupMargin' },
  marginTop: { category: 'spacing', control: 'scale', labelKey: 'styleGroupMarginTop' },
  marginBottom: { category: 'spacing', control: 'scale', labelKey: 'styleGroupMarginBottom' },
  blockSpacing: { category: 'spacing', control: 'scale', labelKey: 'styleGroupBlockSpacing' },
  blockSpacingX: { category: 'spacing', control: 'scale', labelKey: 'styleGroupBlockSpacingX' },
  surface: { category: 'appearance', control: 'swatches', labelKey: 'styleGroupSurface' },
  accent: { category: 'appearance', control: 'swatches', labelKey: 'styleGroupAccent' },
  opacity: { category: 'appearance', control: 'scale', labelKey: 'styleGroupOpacity' },
  shadow: { category: 'appearance', control: 'select', labelKey: 'styleGroupShadow' },
  radius: { category: 'sizing', control: 'scale', labelKey: 'styleGroupRadius' },
  height: { category: 'sizing', control: 'scale', labelKey: 'styleGroupHeight' },
  overflow: { category: 'behavior', control: 'select', labelKey: 'styleGroupOverflow' },
};

const colorControls: Array<{
  fallback: string;
  labelKey: TranslationKey;
  target: HexColorTarget;
}> = [
  { target: 'bg', labelKey: 'styleColorBackground', fallback: '#0f172a' },
  { target: 'text', labelKey: 'styleColorText', fallback: '#f8fafc' },
  { target: 'border', labelKey: 'styleColorBorder', fallback: '#06b6d4' },
  { target: 'ring', labelKey: 'styleColorRing', fallback: '#22c55e' },
];

const fieldClass =
  'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white';

function getSelectedOption(value: string, options: StyleOption[]) {
  return [...options]
    .sort(
      (current, next) =>
        next.styleText.split(/\s+/).length - current.styleText.split(/\s+/).length,
    )
    .find((option) => styleTextIncludes(value, option));
}

function getOptionLabelKey(option: StyleOption): TranslationKey | null {
  const { id, group, styleText } = option;

  if (group === 'opacity') {
    if (styleText.includes('opacity-100')) return 'styleValue100';
    if (styleText.includes('opacity-90')) return 'styleValue90';
    if (styleText.includes('opacity-75')) return 'styleValue75';
    if (styleText.includes('opacity-60')) return 'styleValue60';
  }

  const endings: Array<[string, TranslationKey]> = [
    ['gradient-cyan', 'styleValueGradientCyan'],
    ['gradient-rose', 'styleValueGradientRose'],
    ['gradient-amber', 'styleValueGradientAmber'],
    ['medium-weight', 'styleValueMedium'],
    ['semibold', 'styleValueSemibold'],
    ['justify-between', 'styleValueBetween'],
    ['justify-around', 'styleValueAround'],
    ['justify-evenly', 'styleValueEvenly'],
    ['shape-circle', 'styleValueCircle'],
    ['overflow-hidden', 'styleValueHidden'],
    ['overflow-visible', 'styleValueVisible'],
    ['horizontal-left', 'styleValueLeft'],
    ['horizontal-center', 'styleValueCenter'],
    ['horizontal-right', 'styleValueRight'],
    ['content-start', 'styleValueStart'],
    ['content-center', 'styleValueCenter'],
    ['content-end', 'styleValueEnd'],
    ['pos-top', 'styleValueTop'],
    ['pos-center', 'styleValueCenter'],
    ['pos-bottom', 'styleValueBottom'],
    ['pos-stretch', 'styleValueStretch'],
    ['ring-cyan', 'styleValueCyan'],
    ['ring-emerald', 'styleValueEmerald'],
    ['ring-blue', 'styleValueBlue'],
    ['ring-amber', 'styleValueAmber'],
    ['ring-rose', 'styleValueRose'],
    ['surface-clean', 'styleValueClean'],
    ['surface-soft', 'styleValueSoft'],
    ['surface-cyan', 'styleValueCyan'],
    ['surface-emerald', 'styleValueEmerald'],
    ['surface-sky', 'styleValueBlue'],
    ['surface-blue', 'styleValueBlue'],
    ['surface-amber', 'styleValueAmber'],
    ['surface-rose', 'styleValueRose'],
    ['surface-glass', 'styleValueGlass'],
    ['shadow-none', 'styleValueNone'],
    ['shadow-soft', 'styleValueSoft'],
    ['shadow-cyan', 'styleValueCyan'],
    ['shadow-emerald', 'styleValueEmerald'],
    ['text-left', 'styleValueLeft'],
    ['text-center', 'styleValueCenter'],
    ['text-right', 'styleValueRight'],
    ['title-left', 'styleValueLeft'],
    ['title-center', 'styleValueCenter'],
    ['title-right', 'styleValueRight'],
    ['align-start', 'styleValueStart'],
    ['align-center', 'styleValueCenter'],
    ['align-between', 'styleValueBetween'],
    ['align-around', 'styleValueAround'],
    ['align-evenly', 'styleValueEvenly'],
    ['rounded-full', 'styleValuePill'],
    ['radius-pill', 'styleValuePill'],
    ['rounded-pill', 'styleValuePill'],
    ['radius-2xl', 'styleValue2xl'],
    ['rounded-2xl', 'styleValue2xl'],
    ['radius-xl', 'styleValueExtraLarge'],
    ['rounded-xl', 'styleValueExtraLarge'],
    ['radius-md', 'styleValueMedium'],
    ['radius-sm', 'styleValueSmall'],
    ['rounded-soft', 'styleValueSoft'],
    ['rounded-none', 'styleValueNone'],
    ['radius-none', 'styleValueNone'],
    ['height-small', 'styleValueSmall'],
    ['height-medium', 'styleValueMedium'],
    ['min-height', 'styleValueMedium'],
    ['height-large', 'styleValueLarge'],
    ['-xs', 'styleValueExtraSmall'],
    ['-sm', 'styleValueSmall'],
    ['-md', 'styleValueMedium'],
    ['-lg', 'styleValueLarge'],
    ['-xl', 'styleValueExtraLarge'],
    ['-normal', 'styleValueRegular'],
    ['-medium', 'styleValueMedium'],
    ['-bold', 'styleValueBold'],
    ['-none', 'styleValueNone'],
    ['-tight', 'styleValueTight'],
    ['-soft', 'styleValueSoft'],
    ['-large', 'styleValueLarge'],
    ['-left', 'styleValueLeft'],
    ['-center', 'styleValueCenter'],
    ['-right', 'styleValueRight'],
    ['-top', 'styleValueTop'],
    ['-bottom', 'styleValueBottom'],
    ['-stretch', 'styleValueStretch'],
  ];

  return endings.find(([ending]) => id.endsWith(ending))?.[1] ?? null;
}

function getSwatchStyle(option: StyleOption) {
  const id = option.id;
  const color = id.includes('emerald')
    ? '#10b981'
    : id.includes('rose')
      ? '#f43f5e'
      : id.includes('amber')
        ? '#f59e0b'
        : id.includes('blue') || id.includes('sky')
          ? '#3b82f6'
          : id.includes('cyan')
            ? '#06b6d4'
            : id.includes('soft')
              ? '#a1a1aa'
              : '#fafafa';

  return {
    background: id.includes('gradient')
      ? `linear-gradient(135deg, ${color}, #ffffff)`
      : color,
  };
}

function CustomColorControls({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  const { t } = useLanguage();
  const editorId = useId().replace(/:/g, '');
  const [activeTarget, setActiveTarget] = useState<HexColorTarget | null>(null);
  const selectedControl = colorControls.find(
    (control) => control.target === activeTarget,
  );
  const selectedColor = activeTarget
    ? getHexColorFromStyleText(value, activeTarget)
    : '';
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 flex items-center gap-2">
        <SwatchIcon className="h-4 w-4 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
        <h4 className="text-xs font-semibold text-zinc-800 dark:text-zinc-100">
          {t('styleCustomColors')}
        </h4>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {colorControls.map((control) => {
          const color = getHexColorFromStyleText(value, control.target);
          const isOpen = activeTarget === control.target;

          return (
            <button
              key={control.target}
              type="button"
              className={`flex min-w-0 flex-col items-center gap-1.5 rounded-lg border p-2 text-[0.68rem] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${
                isOpen
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:border-cyan-300 dark:bg-cyan-400/10 dark:text-cyan-100'
                  : 'border-zinc-200 text-zinc-600 hover:border-cyan-300 dark:border-zinc-800 dark:text-zinc-300'
              }`}
              aria-expanded={isOpen}
              aria-controls={`${editorId}-color-editor`}
              onClick={() =>
                setActiveTarget((current) =>
                  current === control.target ? null : control.target,
                )
              }
            >
              <span
                className="h-6 w-6 rounded-full border border-zinc-300 shadow-inner dark:border-zinc-600"
                style={{ backgroundColor: color || 'transparent' }}
                aria-hidden="true"
              />
              <span className="truncate">{t(control.labelKey)}</span>
            </button>
          );
        })}
      </div>
      <div
        id={`${editorId}-color-editor`}
        className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900"
        hidden={!selectedControl || !activeTarget}
      >
        {selectedControl && activeTarget && (
          <>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200">
                {t(selectedControl.labelKey)}
              </span>
              {selectedColor && (
                <button
                  type="button"
                  className="text-xs font-semibold text-cyan-700 hover:text-cyan-600 dark:text-cyan-300"
                  onClick={() =>
                    onChange(upsertHexColorStyle(value, activeTarget, ''))
                  }
                >
                  {t('styleReset')}
                </button>
              )}
            </div>
            <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2">
              <input
                type="color"
                value={
                  isValidHexColor(selectedColor)
                    ? selectedColor
                    : selectedControl.fallback
                }
                onChange={(event) => {
                  onChange(
                    upsertHexColorStyle(value, activeTarget, event.target.value),
                  );
                }}
                className="h-10 w-12 cursor-pointer rounded-lg border border-zinc-200 bg-transparent p-1 dark:border-zinc-700"
                aria-label={t(selectedControl.labelKey)}
              />
              <input
                key={`${activeTarget}-${selectedColor}`}
                defaultValue={selectedColor}
                placeholder={selectedControl.fallback}
                aria-label={t('styleHexValue')}
                pattern="^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$"
                onChange={(event) => {
                  const nextColor = event.target.value.trim();
                  if (!nextColor || isValidHexColor(nextColor)) {
                    onChange(
                      upsertHexColorStyle(value, activeTarget, nextColor),
                    );
                  }
                }}
                className={fieldClass}
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function StyleGroupControl({
  meta,
  onChange,
  options,
  value,
}: {
  meta: StyleGroupMeta;
  onChange: (value: string) => void;
  options: StyleOption[];
  value: string;
}) {
  const { language, t } = useLanguage();
  const selectedOption = getSelectedOption(value, options);
  const getLabel = (option: StyleOption) => {
    const labelKey = getOptionLabelKey(option);
    return labelKey
      ? t(labelKey)
      : language === 'es'
        ? option.label
        : t('styleValueCustom');
  };
  const selectOption = (option: StyleOption) =>
    onChange(toggleStyleOption(value, option, options));
  const reset = () =>
    onChange(clearStyleOptionGroup(value, options[0]?.group ?? '', options));

  return (
    <fieldset className="min-w-0">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <legend className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
          {t(meta.labelKey)}
        </legend>
        {selectedOption && (
          <button
            type="button"
            onClick={reset}
            className="text-[0.7rem] font-semibold text-cyan-700 hover:text-cyan-600 dark:text-cyan-300"
          >
            {t('styleReset')}
          </button>
        )}
      </div>

      {meta.control === 'segmented' && (
        <div className="flex min-w-0 overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900">
          {options.map((option) => {
            const selected = option.id === selectedOption?.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`min-h-9 flex-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                  selected
                    ? 'bg-white text-cyan-800 shadow-sm dark:bg-zinc-800 dark:text-cyan-200'
                    : 'text-zinc-600 hover:text-cyan-700 dark:text-zinc-300'
                }`}
                aria-pressed={selected}
                onClick={() => selectOption(option)}
              >
                {getLabel(option)}
              </button>
            );
          })}
        </div>
      )}

      {(meta.control === 'scale' || meta.control === 'select') && (
        <select
          value={selectedOption?.id ?? ''}
          onChange={(event) => {
            const option = options.find(
              (candidate) => candidate.id === event.target.value,
            );
            if (option) selectOption(option);
            else reset();
          }}
          className={fieldClass}
        >
          <option value="">{t('styleNoOverride')}</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {getLabel(option)}
            </option>
          ))}
        </select>
      )}

      {meta.control === 'swatches' && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {options.map((option) => {
            const selected = option.id === selectedOption?.id;
            return (
              <button
                key={option.id}
                type="button"
                className={`flex min-h-11 items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cyan-500 ${
                  selected
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:border-cyan-300 dark:bg-cyan-400/10 dark:text-cyan-100'
                    : 'border-zinc-200 text-zinc-600 hover:border-cyan-300 dark:border-zinc-800 dark:text-zinc-300'
                }`}
                aria-pressed={selected}
                onClick={() => selectOption(option)}
              >
                <span
                  className="h-6 w-6 shrink-0 rounded-md border border-zinc-300 dark:border-zinc-600"
                  style={getSwatchStyle(option)}
                  aria-hidden="true"
                />
                <span>{getLabel(option)}</span>
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}

export default function SemanticStyleControls({
  onChange,
  options,
  value,
}: {
  onChange: (value: string) => void;
  options: StyleOption[];
  value: string;
}) {
  const { language, t } = useLanguage();
  const componentId = useId().replace(/:/g, '');
  const [openCategories, setOpenCategories] = useState<
    Partial<Record<StyleCategory, boolean>>
  >({});
  const categories = useMemo(() => {
    const grouped = new Map<string, StyleOption[]>();
    options.forEach((option) => {
      grouped.set(option.group, [
        ...(grouped.get(option.group) ?? []),
        option,
      ]);
    });

    return categoryOrder
      .map((category) => ({
        category,
        groups: [...grouped.entries()]
          .filter(([group]) => {
            const meta = styleGroupMeta[group as KnownStyleGroup];
            return (meta?.category ?? 'advanced') === category;
          })
          .sort(
            ([currentGroup], [nextGroup]) =>
              groupOrder.indexOf(currentGroup as KnownStyleGroup) -
              groupOrder.indexOf(nextGroup as KnownStyleGroup),
          ),
      }))
      .filter(({ groups }) => groups.length > 0);
  }, [options]);

  const getLabel = (option: StyleOption) => {
    const labelKey = getOptionLabelKey(option);
    return labelKey
      ? t(labelKey)
      : language === 'es'
        ? option.label
        : t('styleValueCustom');
  };

  return (
    <div className="space-y-3">
      <CustomColorControls value={value} onChange={onChange} />

      {categories.map(({ category, groups }) => {
        const selectedOptions = groups
          .map(([, groupOptions]) => getSelectedOption(value, groupOptions))
          .filter((option): option is StyleOption => Boolean(option));
        const isOpen = openCategories[category] ?? selectedOptions.length > 0;
        const contentId = `${componentId}-${category}-styles`;
        const summary = selectedOptions.length
          ? selectedOptions.slice(0, 2).map(getLabel).join(', ') +
            (selectedOptions.length > 2
              ? ` +${selectedOptions.length - 2}`
              : '')
          : t('styleNoSelection');

        return (
          <section
            key={category}
            className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() =>
                setOpenCategories((current) => ({
                  ...current,
                  [category]: !isOpen,
                }))
              }
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                  {t(categoryLabelKeys[category])}
                </span>
                <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {summary}
                </span>
              </span>
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={contentId}
              className="space-y-4 border-t border-zinc-200 px-3 py-3 dark:border-zinc-800"
              hidden={!isOpen}
            >
              {groups.map(([group, groupOptions]) => {
                const meta = styleGroupMeta[group as KnownStyleGroup] ?? {
                  category: 'advanced',
                  control: 'select',
                  labelKey: 'styleGroupOther',
                };
                return (
                  <StyleGroupControl
                    key={group}
                    meta={meta}
                    options={groupOptions}
                    value={value}
                    onChange={onChange}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
