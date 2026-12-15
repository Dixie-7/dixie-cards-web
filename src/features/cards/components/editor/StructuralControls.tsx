import {
  BoltIcon,
  ChartBarIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CpuChipIcon,
  DocumentArrowDownIcon,
  DocumentTextIcon,
  GlobeAltIcon,
  LightBulbIcon,
  PaintBrushIcon,
  PhotoIcon,
  QueueListIcon,
  RocketLaunchIcon,
  SparklesIcon,
  Squares2X2Icon,
  VideoCameraIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from 'react';
import {
  blockIconOptions,
  blockTemplateOptions,
  cardTemplateOptions,
} from '@/features/cards/constants/cardEditorOptions';
import type { UserCardBlockType } from '@/features/cards/types/userCard.types';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { TranslationKey } from '@/shared/i18n/translations';

type ControlIcon = ComponentType<SVGProps<SVGSVGElement>>;

const fieldClass =
  'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white';
const labelClass =
  'mb-1.5 block text-xs font-semibold text-zinc-600 dark:text-zinc-300';

interface PickerOption<TValue extends string> {
  description?: string;
  icon: ControlIcon;
  label: string;
  value: TValue;
}

function OptionPicker<TValue extends string>({
  grid = false,
  label,
  onChange,
  options,
  value,
}: {
  grid?: boolean;
  label: string;
  onChange: (value: TValue) => void;
  options: Array<PickerOption<TValue>>;
  value: TValue;
}) {
  const pickerId = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [placement, setPlacement] = useState({
    maxHeight: 288,
    openAbove: false,
  });
  const selectedOption = options.find((option) => option.value === value);
  const SelectedIcon = selectedOption?.icon ?? Squares2X2Icon;

  const updatePlacement = useCallback(() => {
    const trigger = triggerRef.current;
    const editor = rootRef.current?.closest('[data-slot="floating-editor"]');

    if (!trigger) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();
    const editorRect = editor?.getBoundingClientRect() ?? {
      bottom: window.innerHeight - 8,
      top: 8,
    };
    const actions = editor?.querySelector('[data-slot="editor-actions"]');
    const actionsRect = actions?.getBoundingClientRect();
    const lowerBoundary = Math.min(
      editorRect.bottom,
      actionsRect?.top ?? editorRect.bottom,
      window.innerHeight - 8,
    );
    const upperBoundary = Math.max(editorRect.top, 8);
    const availableBelow = Math.max(0, lowerBoundary - triggerRect.bottom - 8);
    const availableAbove = Math.max(0, triggerRect.top - upperBoundary - 8);
    const openAbove = availableAbove > availableBelow;
    const availableSpace = openAbove ? availableAbove : availableBelow;

    setPlacement({
      maxHeight: Math.max(120, Math.min(288, availableSpace)),
      openAbove,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handleViewportChange = () => setIsOpen(false);
    const handleScroll = (event: Event) => {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target)
      ) {
        return;
      }
      setIsOpen(false);
    };
    const animationFrame = window.requestAnimationFrame(updatePlacement);

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('scroll', handleScroll, true);
    window.addEventListener('resize', handleViewportChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, [isOpen, updatePlacement]);

  return (
    <div ref={rootRef} className="relative">
      <span className={labelClass}>{label}</span>
      <button
        ref={triggerRef}
        type="button"
        className={`${fieldClass} flex min-h-11 items-center justify-between gap-3 text-left`}
        aria-expanded={isOpen}
        aria-controls={`${pickerId}-options`}
        aria-haspopup="dialog"
        onClick={() => {
          if (!isOpen) {
            updatePlacement();
          }
          setIsOpen((currentValue) => !currentValue);
        }}
      >
        <span className="flex min-w-0 items-center gap-2">
          <SelectedIcon className="h-5 w-5 shrink-0 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
          <span className="truncate">{selectedOption?.label ?? value}</span>
        </span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400" aria-hidden="true">
          {isOpen ? '-' : '+'}
        </span>
      </button>

      <div
        id={`${pickerId}-options`}
        className={`absolute left-0 right-auto z-30 w-full max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-zinc-200 bg-white p-2 shadow-2xl shadow-zinc-950/20 md:w-[22rem] dark:border-zinc-700 dark:bg-zinc-950 dark:shadow-black/50 ${
          placement.openAbove
            ? 'bottom-[calc(100%+0.5rem)]'
            : 'top-[calc(100%+0.5rem)]'
        } ${
          grid ? 'grid grid-cols-2 gap-2 sm:grid-cols-3' : 'space-y-1'
        }`}
        role="dialog"
        aria-label={label}
        hidden={!isOpen}
        style={{ maxHeight: placement.maxHeight }}
      >
        {options.map((option) => {
          const Icon = option.icon;
          const selected = option.value === value;

          return (
            <button
              key={option.value || 'auto'}
              type="button"
              className={`flex w-full gap-2 rounded-lg border transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-cyan-500 ${
                grid
                  ? 'min-h-16 flex-col items-center justify-center px-2 py-2 text-center'
                  : 'min-h-11 items-start px-3 py-2 text-left'
              } ${
                selected
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:border-cyan-300 dark:bg-cyan-400/10 dark:text-cyan-100'
                  : 'border-transparent text-zinc-700 hover:border-cyan-200 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:border-cyan-400/30 dark:hover:bg-zinc-900'
              }`}
              aria-pressed={selected}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <Icon
                className={`${grid ? 'h-5 w-5' : 'mt-0.5 h-4 w-4'} shrink-0`}
                aria-hidden="true"
              />
              <span className="min-w-0">
                <span className="block text-xs font-semibold leading-4">
                  {option.label}
                </span>
                {option.description && (
                  <span className="mt-0.5 block text-[0.7rem] leading-4 text-zinc-500 dark:text-zinc-400">
                    {option.description}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const cardTemplateLabelKeys: Record<string, TranslationKey> = {
  default: 'cardTemplateDefaultOption',
  feature: 'cardTemplateFeatureOption',
  editorial: 'cardTemplateEditorialOption',
  showcase: 'cardTemplateShowcaseOption',
  aurora: 'cardTemplateAuroraOption',
  sunset: 'cardTemplateSunsetOption',
  glass: 'cardTemplateGlassOption',
  spotlight: 'cardTemplateSpotlightOption',
  'neo-brutalist': 'cardTemplateNeoBrutalistOption',
  paper: 'cardTemplatePaperOption',
};

const blockTemplateLabelKeys: Record<string, TranslationKey> = {
  default: 'blockTemplateDefaultOption',
  featured: 'blockTemplateFeaturedOption',
  wide: 'blockTemplateWideOption',
  compact: 'blockTemplateCompactOption',
  highlight: 'blockTemplateHighlightOption',
  split: 'blockTemplateSplitOption',
  main: 'blockTemplateMainOption',
  'main-wide': 'blockTemplateMainWideOption',
  'main-highlight': 'blockTemplateMainHighlightOption',
  'main-presentation': 'blockTemplateMainPresentationOption',
  'main-skills': 'blockTemplateMainSkillsOption',
  'main-photo': 'blockTemplateMainPhotoOption',
  bento: 'blockTemplateBentoOption',
  aurora: 'blockTemplateAuroraOption',
  sunset: 'blockTemplateSunsetOption',
  glass: 'blockTemplateGlassOption',
};

const templatePreviewStyles: Record<string, string> = {
  default:
    'border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200',
  feature:
    'border-cyan-300 bg-cyan-50 text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-950/30 dark:text-cyan-200',
  featured:
    'border-cyan-300 bg-cyan-50 text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-950/30 dark:text-cyan-200',
  editorial:
    'grid-cols-[1.4fr_0.6fr] border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-400/30 dark:bg-violet-950/30 dark:text-violet-200',
  showcase:
    'border-zinc-700 bg-linear-to-br from-zinc-950 via-zinc-900 to-violet-950 text-violet-200 shadow-inner',
  aurora:
    'border-cyan-300 bg-linear-to-br from-cyan-100 via-violet-100 to-white text-violet-700 dark:border-cyan-300/30 dark:from-cyan-950 dark:via-violet-950 dark:to-zinc-950 dark:text-cyan-200',
  sunset:
    'border-rose-300 bg-linear-to-br from-amber-100 via-rose-100 to-white text-rose-700 dark:border-rose-300/30 dark:from-amber-950 dark:via-rose-950 dark:to-zinc-950 dark:text-amber-200',
  glass:
    'border-white/80 bg-white/55 text-violet-700 shadow-md ring-1 ring-zinc-950/5 backdrop-blur dark:border-white/15 dark:bg-zinc-900/55 dark:text-violet-200 dark:ring-white/10',
  spotlight:
    'border-cyan-300/30 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.28),transparent_42%),#09090b] text-cyan-200 shadow-md',
  'neo-brutalist':
    'rounded-none border-2 border-zinc-950 bg-lime-200 text-zinc-950 shadow-[3px_3px_0_0_#18181b] dark:border-white dark:bg-fuchsia-300 dark:shadow-[3px_3px_0_0_#ffffff]',
  paper:
    'rounded-sm border-amber-300 bg-[#fffaf0] text-amber-800 shadow-sm dark:border-amber-200/20 dark:bg-stone-900 dark:text-amber-200',
  wide:
    'grid-cols-[1.4fr_0.6fr] border-violet-300 bg-violet-50 text-violet-700 dark:border-violet-400/30 dark:bg-violet-950/30 dark:text-violet-200',
  split:
    'grid-cols-2 border-violet-300 bg-zinc-100 text-violet-700 dark:border-violet-400/30 dark:bg-zinc-900 dark:text-violet-200',
  highlight:
    'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200',
  'main-highlight':
    'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-400/30 dark:bg-blue-950/30 dark:text-blue-200',
  'main-wide':
    'grid-cols-[1.5fr_0.5fr] border-zinc-400 bg-zinc-100 text-zinc-700 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200',
  'main-presentation':
    'border-cyan-300 bg-linear-to-br from-white via-cyan-50 to-emerald-50 text-cyan-700 dark:border-cyan-400/30 dark:from-zinc-950 dark:via-cyan-950 dark:to-emerald-950 dark:text-cyan-200',
  'main-skills':
    'grid-cols-3 border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200',
  'main-photo':
    'grid-cols-[1.5fr_0.5fr] border-zinc-400 bg-zinc-800 text-zinc-100 dark:border-zinc-600 dark:bg-zinc-900',
  bento:
    'grid-cols-[1fr_0.75fr_0.75fr] border-zinc-300 bg-white text-zinc-700 shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200',
};

function TemplatePreview({ value }: { value: string }) {
  const previewStyle =
    templatePreviewStyles[value] ?? templatePreviewStyles.default;

  return (
    <span
      className={`grid h-11 w-full gap-1 overflow-hidden rounded-md border p-1.5 ${previewStyle}`}
      aria-hidden="true"
    >
      <span className="rounded-sm bg-current opacity-20" />
      <span className="rounded-sm bg-current opacity-10" />
      <span className="rounded-sm bg-current opacity-15" />
    </span>
  );
}

export function CardTemplateControl({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  const { t } = useLanguage();

  return (
    <fieldset className="md:col-span-2">
      <legend className={labelClass}>{t('cardTemplate')}</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {cardTemplateOptions.map((option) => {
          const selected = option.value === value;
          const labelKey = cardTemplateLabelKeys[option.value];
          const label = labelKey ? t(labelKey) : option.label;

          return (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border p-2 transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cyan-500 ${
                selected
                  ? 'border-cyan-500 bg-cyan-50 text-cyan-900 dark:border-cyan-300 dark:bg-cyan-400/10 dark:text-cyan-100'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-cyan-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200'
              }`}
            >
              <input
                type="radio"
                name="card-template"
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              <TemplatePreview value={option.value} />
              <span className="mt-2 block text-xs font-semibold">{label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function BlockTemplateControl({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  const { t } = useLanguage();

  return (
    <label>
      <span className={labelClass}>{t('blockTemplate')}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClass}
      >
        {blockTemplateOptions.map((option) => {
          const labelKey = blockTemplateLabelKeys[option.value];
          return (
            <option key={option.value} value={option.value}>
              {labelKey ? t(labelKey) : option.label}
            </option>
          );
        })}
      </select>
      <span className="mt-2 block rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-950">
        <TemplatePreview value={value} />
      </span>
    </label>
  );
}

const blockTypeMeta: Array<{
  descriptionKey: TranslationKey;
  icon: ControlIcon;
  labelKey: TranslationKey;
  value: UserCardBlockType;
}> = [
  { value: 'text', labelKey: 'blockTypeText', descriptionKey: 'blockTypeTextDescription', icon: DocumentTextIcon },
  { value: 'image', labelKey: 'blockTypeImage', descriptionKey: 'blockTypeImageDescription', icon: PhotoIcon },
  { value: 'imageText', labelKey: 'blockTypeImageText', descriptionKey: 'blockTypeImageTextDescription', icon: Squares2X2Icon },
  { value: 'quote', labelKey: 'blockTypeQuote', descriptionKey: 'blockTypeQuoteDescription', icon: SparklesIcon },
  { value: 'list', labelKey: 'blockTypeList', descriptionKey: 'blockTypeListDescription', icon: QueueListIcon },
  { value: 'media', labelKey: 'blockTypeMedia', descriptionKey: 'blockTypeMediaDescription', icon: PhotoIcon },
  { value: 'highlight', labelKey: 'blockTypeHighlight', descriptionKey: 'blockTypeHighlightDescription', icon: BoltIcon },
  { value: 'video', labelKey: 'blockTypeVideo', descriptionKey: 'blockTypeVideoDescription', icon: VideoCameraIcon },
  { value: 'file', labelKey: 'blockTypeFile', descriptionKey: 'blockTypeFileDescription', icon: DocumentArrowDownIcon },
];

export function BlockTypeControl({
  onChange,
  value,
}: {
  onChange: (value: UserCardBlockType) => void;
  value: UserCardBlockType;
}) {
  const { t } = useLanguage();
  const options = blockTypeMeta.map((option) => ({
    description: t(option.descriptionKey),
    icon: option.icon,
    label: t(option.labelKey),
    value: option.value,
  }));

  return (
    <OptionPicker
      label={t('editorType')}
      options={options}
      value={value}
      onChange={onChange}
    />
  );
}

const iconMap: Record<string, ControlIcon> = {
  '': Squares2X2Icon,
  none: XMarkIcon,
  document: DocumentTextIcon,
  photo: PhotoIcon,
  video: VideoCameraIcon,
  list: QueueListIcon,
  sparkles: SparklesIcon,
  code: CodeBracketIcon,
  command: CommandLineIcon,
  cpu: CpuChipIcon,
  bolt: BoltIcon,
  lightbulb: LightBulbIcon,
  chart: ChartBarIcon,
  paint: PaintBrushIcon,
  globe: GlobeAltIcon,
  rocket: RocketLaunchIcon,
};

const iconLabelKeys: Record<string, TranslationKey> = {
  '': 'editorIconAuto',
  none: 'editorIconNone',
  document: 'editorIconDocument',
  photo: 'editorIconPhoto',
  video: 'editorIconVideo',
  list: 'editorIconList',
  sparkles: 'editorIconSparkles',
  code: 'editorIconCode',
  command: 'editorIconCommand',
  cpu: 'editorIconCpu',
  bolt: 'editorIconBolt',
  lightbulb: 'editorIconLightbulb',
  chart: 'editorIconChart',
  paint: 'editorIconPaint',
  globe: 'editorIconGlobe',
  rocket: 'editorIconRocket',
};

export function IconControl({
  onChange,
  value,
}: {
  onChange: (value: string) => void;
  value: string;
}) {
  const { t } = useLanguage();
  const options = blockIconOptions.map((option) => ({
    icon: iconMap[option.value] ?? Squares2X2Icon,
    label: t(iconLabelKeys[option.value] ?? 'editorIconAuto'),
    value: option.value,
  }));

  return (
    <OptionPicker
      grid
      label={t('editorIcon')}
      options={options}
      value={value}
      onChange={onChange}
    />
  );
}

function getSafeWidth(value: number) {
  return Number.isFinite(value) ? Math.min(Math.max(value, 0), 100) : 100;
}

export function WidthControl({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (value: number) => void;
  value: number;
}) {
  const safeValue = getSafeWidth(value);
  const updateValue = (nextValue: string) => {
    const parsedValue = Number(nextValue);
    if (Number.isFinite(parsedValue)) {
      onChange(getSafeWidth(parsedValue));
    }
  };

  return (
    <label>
      <span className={labelClass}>{label}</span>
      <span className="grid grid-cols-[minmax(0,1fr)_5rem] items-center gap-3">
        <input
          type="range"
          min={0}
          max={100}
          value={safeValue}
          onChange={(event) => updateValue(event.target.value)}
          className="w-full accent-cyan-700"
          aria-label={label}
        />
        <span className="relative">
          <input
            type="number"
            min={0}
            max={100}
            value={safeValue}
            onChange={(event) => updateValue(event.target.value)}
            className={`${fieldClass} pr-7`}
            aria-label={label}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">%</span>
        </span>
      </span>
    </label>
  );
}

function getSafeSortOrder(value: number) {
  return Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
}

export function SortOrderControl({
  max,
  onChange,
  value,
}: {
  max: number;
  onChange: (value: number) => void;
  value: number;
}) {
  const { t } = useLanguage();
  const safeValue = getSafeSortOrder(value);
  const safeMax = Math.max(10, getSafeSortOrder(max), safeValue);

  return (
    <label>
      <span className={labelClass}>{t('editorSortOrder')}</span>
      <input
        type="number"
        min={0}
        max={safeMax}
        step={1}
        value={safeValue}
        onChange={(event) => {
          const parsedValue = Number(event.target.value);
          if (Number.isFinite(parsedValue)) {
            onChange(getSafeSortOrder(parsedValue));
          }
        }}
        className={fieldClass}
      />
    </label>
  );
}

