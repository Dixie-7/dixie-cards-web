import {
  ArrowTopRightOnSquareIcon,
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
  VideoCameraIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'motion/react';
import ReactPlayer from 'react-player';
import type { CSSProperties, ReactNode } from 'react';
import type { UserCardBlockDto } from '@/features/cards/types/userCard.types';
import { useLanguage } from '@/shared/i18n/useLanguage';
import {
  getCustomColorStylesFromStyleText,
  getHorizontalPlacementClassFromStyleText,
  getImageObjectPosition,
  getPlacementClassFromStyleText,
  normalizeStyleText,
} from '@/features/cards/services/styleText';

interface UserCardBlockProps {
  block: UserCardBlockDto;
  actions?: ReactNode;
  showMetadata?: boolean;
}

const blockIconMap = {
  bolt: BoltIcon,
  chart: ChartBarIcon,
  code: CodeBracketIcon,
  command: CommandLineIcon,
  cpu: CpuChipIcon,
  document: DocumentTextIcon,
  file: DocumentArrowDownIcon,
  globe: GlobeAltIcon,
  lightbulb: LightBulbIcon,
  text: DocumentTextIcon,
  media: PhotoIcon,
  image: PhotoIcon,
  paint: PaintBrushIcon,
  photo: PhotoIcon,
  list: QueueListIcon,
  quote: SparklesIcon,
  rocket: RocketLaunchIcon,
  sparkles: SparklesIcon,
  video: VideoCameraIcon,
};

type BlockTemplateStyle = {
  article: string;
  verticalAlign?: string;
  header: string;
  showHeader: boolean;
  showIcon: boolean;
  showEyebrow: boolean;
  icon: string;
  title: string;
  eyebrow: string;
  text: string;
  figure: string;
  figureFrame: string;
  caption: string;
  list: string;
  listItem: string;
  quote: string;
};

const defaultListItem =
  'rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200';

const blockTemplateStyles: Record<string, BlockTemplateStyle> = {
  default: {
    article: 'border-t border-zinc-200 py-5 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: false,
    icon: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200',
    title: 'text-base',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-sm leading-6',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-emerald-500 pl-4 text-lg',
  },
  featured: {
    article:
      'rounded-lg border border-cyan-100 bg-cyan-50/60 p-4 dark:border-cyan-400/15 dark:bg-cyan-400/10',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-white text-cyan-700 dark:bg-zinc-950 dark:text-cyan-200',
    title: 'text-lg',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-cyan-100 bg-white text-left dark:border-cyan-400/15 dark:bg-zinc-950',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-cyan-500 pl-4 text-lg',
  },
  wide: {
    article: 'border-t border-zinc-200 py-5 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-100',
    title: 'text-base',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-sm leading-6',
    figure: 'aspect-[21/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-zinc-500 pl-4 text-lg',
  },
  compact: {
    article: 'border-t border-zinc-200 pt-4 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200',
    title: 'text-base',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-sm leading-6',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-emerald-500 pl-4 text-base',
  },
  highlight: {
    article:
      'rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-400/20 dark:bg-emerald-400/10',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-white text-emerald-700 dark:bg-zinc-950 dark:text-emerald-200',
    title: 'text-lg',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-emerald-200 bg-white text-left dark:border-emerald-400/20 dark:bg-zinc-950',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-emerald-500 pl-4 text-xl',
  },
  split: {
    article: 'border-t border-zinc-200 py-5 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200',
    title: 'text-base',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-sm leading-6',
    figure: 'aspect-[4/3]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem: defaultListItem,
    quote: 'border-l-4 border-violet-500 pl-4 text-lg',
  },
  main: {
    article: 'border-t border-zinc-200 py-6 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-blue-50 text-blue-700 dark:bg-blue-400/10 dark:text-blue-200',
    title: 'text-xl',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem: defaultListItem,
    quote: 'border-l-4 border-blue-500 pl-5 text-xl',
  },
  'main-wide': {
    article: 'border-t border-zinc-200 py-6 first:border-t-0 first:pt-0 dark:border-zinc-800',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100',
    title: 'text-xl',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[21/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem: defaultListItem,
    quote: 'border-l-4 border-zinc-500 pl-5 text-xl',
  },
  'main-highlight': {
    article:
      'rounded-lg border border-blue-200 bg-blue-50 p-5 dark:border-blue-400/20 dark:bg-blue-400/10',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: true,
    icon: 'bg-white text-blue-700 dark:bg-zinc-950 dark:text-blue-200',
    title: 'text-xl',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-blue-200 bg-white text-left dark:border-blue-400/20 dark:bg-zinc-950',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem: defaultListItem,
    quote: 'border-l-4 border-blue-500 pl-5 text-xl',
  },
  'main-presentation': {
    article:
      'rounded-lg border border-zinc-200 bg-linear-to-br from-white via-cyan-50/70 to-emerald-50/60 p-6 shadow-sm shadow-cyan-950/5 dark:border-zinc-800 dark:from-zinc-950 dark:via-cyan-950/30 dark:to-emerald-950/20 sm:p-8',
    header: 'mb-5 text-left',
    showHeader: true,
    showIcon: false,
    showEyebrow: false,
    icon: 'bg-zinc-950 text-cyan-200 dark:bg-white dark:text-zinc-950',
    title: 'text-4xl leading-tight sm:text-5xl',
    eyebrow: 'text-xs uppercase tracking-normal text-cyan-700 dark:text-cyan-300',
    text: 'max-w-3xl text-lg leading-8',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-cyan-100 bg-white text-left dark:border-cyan-400/20 dark:bg-zinc-950',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem:
      'rounded-full border border-cyan-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 shadow-sm shadow-cyan-950/5 dark:border-cyan-400/20 dark:bg-zinc-950 dark:text-zinc-100',
    quote: 'border-l-4 border-cyan-500 pl-5 text-xl',
  },
  'main-skills': {
    article:
      'rounded-lg border border-zinc-200 bg-white/80 p-5 dark:border-zinc-800 dark:bg-zinc-950/80',
    header: 'mb-4 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: false,
    showEyebrow: false,
    icon: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200',
    title: 'text-lg',
    eyebrow: 'text-xs uppercase tracking-normal text-emerald-700 dark:text-emerald-300',
    text: 'text-base leading-7',
    figure: 'aspect-[16/9]',
    figureFrame:
      'overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 text-left dark:border-zinc-800 dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem:
      'rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-100',
    quote: 'border-l-4 border-emerald-500 pl-5 text-lg',
  },
  'main-photo': {
    article:
      'overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950',
    header: 'hidden',
    showHeader: false,
    showIcon: false,
    showEyebrow: false,
    icon: 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100',
    title: 'text-xl',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/10]',
    figureFrame: 'overflow-hidden bg-zinc-100 text-left dark:bg-zinc-900',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-3',
    listItem: defaultListItem,
    quote: 'border-l-4 border-zinc-500 pl-5 text-xl',
  },
  bento: {
    article:
      'h-full rounded-2xl border border-zinc-200 bg-white p-5 shadow-lg shadow-zinc-950/8 dark:border-white/10 dark:bg-zinc-900/85 dark:shadow-black/25',
    header: 'mb-5 flex items-start gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: false,
    icon: 'rounded-xl bg-zinc-950 text-cyan-200 shadow-sm dark:bg-white dark:text-zinc-950',
    title: 'text-lg tracking-[-0.025em]',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[4/3]',
    figureFrame:
      'overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 text-left dark:border-white/10 dark:bg-zinc-950',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem:
      'rounded-lg bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-800 dark:bg-white/8 dark:text-zinc-100',
    quote: 'border-l-4 border-zinc-950 pl-4 text-lg dark:border-white',
  },
  aurora: {
    article:
      'h-full rounded-2xl border border-cyan-200/80 bg-linear-to-br from-cyan-50 via-violet-50 to-white p-5 shadow-xl shadow-cyan-950/10 dark:border-cyan-300/20 dark:from-cyan-950/55 dark:via-violet-950/40 dark:to-zinc-950 dark:shadow-cyan-950/25',
    header: 'mb-5 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: false,
    icon: 'bg-white/80 text-cyan-700 shadow-sm ring-1 ring-cyan-700/10 dark:bg-white/10 dark:text-cyan-200 dark:ring-white/10',
    title: 'text-lg tracking-[-0.025em]',
    eyebrow: 'text-xs uppercase tracking-normal text-cyan-700 dark:text-cyan-200',
    text: 'text-base leading-7',
    figure: 'aspect-[16/10]',
    figureFrame:
      'overflow-hidden rounded-xl border border-cyan-200/80 bg-white/70 text-left backdrop-blur dark:border-cyan-300/20 dark:bg-zinc-950/60',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem:
      'rounded-full border border-cyan-200/80 bg-white/70 px-3 py-1.5 text-sm font-semibold text-zinc-800 dark:border-cyan-300/20 dark:bg-white/8 dark:text-zinc-100',
    quote: 'border-l-4 border-violet-500 pl-4 text-lg',
  },
  sunset: {
    article:
      'h-full rounded-2xl border border-rose-200/80 bg-linear-to-br from-amber-50 via-rose-50 to-white p-5 shadow-xl shadow-rose-950/10 dark:border-rose-300/20 dark:from-amber-950/45 dark:via-rose-950/40 dark:to-zinc-950 dark:shadow-rose-950/25',
    header: 'mb-5 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: false,
    icon: 'bg-white/80 text-rose-700 shadow-sm ring-1 ring-rose-700/10 dark:bg-white/10 dark:text-rose-200 dark:ring-white/10',
    title: 'text-lg tracking-[-0.025em]',
    eyebrow: 'text-xs uppercase tracking-normal text-rose-700 dark:text-rose-200',
    text: 'text-base leading-7',
    figure: 'aspect-[16/10]',
    figureFrame:
      'overflow-hidden rounded-xl border border-rose-200/80 bg-white/70 text-left backdrop-blur dark:border-rose-300/20 dark:bg-zinc-950/60',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem:
      'rounded-full border border-rose-200/80 bg-white/70 px-3 py-1.5 text-sm font-semibold text-zinc-800 dark:border-rose-300/20 dark:bg-white/8 dark:text-zinc-100',
    quote: 'border-l-4 border-rose-500 pl-4 text-lg',
  },
  glass: {
    article:
      'h-full rounded-2xl border border-white/60 bg-white/65 p-5 shadow-2xl shadow-violet-950/10 ring-1 ring-zinc-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/55 dark:shadow-black/30 dark:ring-white/10',
    header: 'mb-5 flex items-center gap-3 text-left',
    showHeader: true,
    showIcon: true,
    showEyebrow: false,
    icon: 'bg-white/80 text-violet-700 shadow-sm ring-1 ring-zinc-950/5 dark:bg-white/10 dark:text-violet-200 dark:ring-white/10',
    title: 'text-lg tracking-[-0.025em]',
    eyebrow: 'text-xs uppercase tracking-normal text-zinc-500 dark:text-zinc-400',
    text: 'text-base leading-7',
    figure: 'aspect-[16/10]',
    figureFrame:
      'overflow-hidden rounded-xl border border-white/70 bg-white/50 text-left backdrop-blur dark:border-white/10 dark:bg-black/20',
    caption: 'px-4 py-3 text-sm text-zinc-600 dark:text-zinc-300',
    list: 'gap-2',
    listItem:
      'rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-sm font-semibold text-zinc-800 dark:border-white/10 dark:bg-white/8 dark:text-zinc-100',
    quote: 'border-l-4 border-violet-500 pl-4 text-lg',
  },
};

function getListItems(content?: string | null) {
  return content
    ?.split(';')
    .map((item) => item.trim())
    .filter(Boolean);
}

function getSafeWidth(width: number) {
  if (!Number.isFinite(width)) {
    return 100;
  }

  return Math.min(Math.max(width, 0), 100);
}

function getExternalFileDetails(value?: string | null) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return null;
    }

    const encodedName = url.pathname.split('/').filter(Boolean).at(-1);
    let name = encodedName ?? '';

    try {
      name = decodeURIComponent(name);
    } catch {
      // Keep the encoded filename when the URL contains malformed escapes.
    }

    return {
      href: url.toString(),
      host: url.hostname,
      name,
    };
  } catch {
    return null;
  }
}

export default function UserCardBlock({
  block,
  actions,
  showMetadata = false,
}: UserCardBlockProps) {
  const { t } = useLanguage();
  const normalizedType = block.type.trim().toLowerCase();
  const normalizedTemplate = block.template?.trim().toLowerCase() ?? 'default';
  const normalizedIcon = block.icon?.trim().toLowerCase() ?? '';
  const iconKey = normalizedIcon || normalizedType;
  const Icon =
    blockIconMap[iconKey as keyof typeof blockIconMap] ?? DocumentTextIcon;
  const templateStyles =
    blockTemplateStyles[normalizedTemplate] ?? blockTemplateStyles.default;
  const listItems = normalizedType === 'list' ? getListItems(block.content) : [];
  const isImageBlock = normalizedType === 'media' || normalizedType === 'image';
  const isVideoBlock = normalizedType === 'video';
  const isFileBlock = normalizedType === 'file';
  const fileDetails = isFileBlock
    ? getExternalFileDetails(block.mediaUrl)
    : null;
  const hasHeaderContent =
    Boolean(block.title) || (showMetadata && templateStyles.showEyebrow);
  const showIcon = templateStyles.showIcon && normalizedIcon !== 'none';
  const verticalAlign =
    getPlacementClassFromStyleText(block.styleText) ||
    templateStyles.verticalAlign ||
    'self-center';
  const horizontalAlign = getHorizontalPlacementClassFromStyleText(block.styleText);
  const styleText = normalizeStyleText(block.styleText);
  const customColorStyles = getCustomColorStylesFromStyleText(styleText);
  const imageObjectPosition = getImageObjectPosition(styleText);
  const usesTransparentImageFrame =
    isImageBlock && styleText.includes('[&_[data-block-image]]:object-contain');

  return (
    <div
      className={`relative w-full p-2.5 md:w-[var(--configured-block-width)] ${verticalAlign} ${horizontalAlign}`}
      style={
        {
          '--configured-block-width': `${getSafeWidth(block.width)}%`,
        } as CSSProperties
      }
      data-user-card-block-id={block.id}
    >
      {actions && (
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {actions}
        </div>
      )}
      <motion.article
        className={`w-full ${templateStyles.article} ${styleText}`}
        style={customColorStyles.rootStyle}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {templateStyles.showHeader && hasHeaderContent && (
          <div className={`${templateStyles.header} w-full`} data-block-header>
            {showIcon && (
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${templateStyles.icon}`}
                data-block-icon
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            )}

            <div className="min-w-0 flex-1" data-block-heading>
              {block.title && (
                <h3
                  className={`${templateStyles.title} w-full font-semibold text-zinc-950 dark:text-white`}
                  data-block-title
                  style={customColorStyles.textStyle}
                >
                  {block.title}
                </h3>
              )}
              {showMetadata && templateStyles.showEyebrow && (
                <p className={templateStyles.eyebrow}>
                  {block.type}
                  {block.template ? ` / ${block.template}` : ''}
                </p>
              )}
            </div>
          </div>
        )}

        {isImageBlock && block.mediaUrl && (
          <figure
            className={templateStyles.figureFrame}
            data-block-image-frame
            style={usesTransparentImageFrame ? { backgroundColor: 'transparent' } : undefined}
          >
            <img
              src={block.mediaUrl}
              alt={block.title ?? block.caption ?? 'Portfolio media'}
              className={`${templateStyles.figure} w-full object-cover`}
              data-block-image
              style={{
                objectPosition: `${imageObjectPosition.x}% ${imageObjectPosition.y}%`,
              }}
            />
            {block.caption && (
              <figcaption
                className={templateStyles.caption}
                data-block-content
                style={customColorStyles.textStyle}
              >
                {block.caption}
              </figcaption>
            )}
          </figure>
        )}

        {isVideoBlock && block.mediaUrl && (
          <figure className={templateStyles.figureFrame}>
            <div className={`${templateStyles.figure} w-full bg-black`}>
              <ReactPlayer
                src={block.mediaUrl}
                controls
                width="100%"
                height="100%"
                playsInline
              />
            </div>
            {block.caption && (
              <figcaption
                className={templateStyles.caption}
                data-block-content
                style={customColorStyles.textStyle}
              >
                {block.caption}
              </figcaption>
            )}
          </figure>
        )}

        {isFileBlock && (
          <div className="space-y-3" data-block-content>
            {block.content && (
              <p
                className={`text-left ${templateStyles.text} text-zinc-600 dark:text-zinc-300`}
                style={customColorStyles.textStyle}
              >
                {block.content}
              </p>
            )}

            {fileDetails && (
              <a
                href={fileDetails.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t('fileOpen')}: ${block.caption || fileDetails.name || t('fileDocument')}`}
                className={`${templateStyles.figureFrame} group flex items-center gap-3 p-4 transition hover:border-cyan-400 hover:bg-cyan-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/10`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-700 dark:bg-cyan-400/10 dark:text-cyan-200">
                  <DocumentArrowDownIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <strong className="block truncate text-sm font-semibold text-zinc-950 dark:text-white">
                    {block.caption || fileDetails.name || t('fileDocument')}
                  </strong>
                  <span className="mt-0.5 block truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {fileDetails.host}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-200">
                  <span className="hidden sm:inline">{t('fileOpen')}</span>
                  <ArrowTopRightOnSquareIcon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
              </a>
            )}

            {!fileDetails && block.mediaUrl && showMetadata && (
              <p className="text-left text-sm text-red-600 dark:text-red-300">
                {t('blockFileUrlInvalid')}
              </p>
            )}
          </div>
        )}

        {normalizedType === 'quote' && block.content && (
          <blockquote
            className={`${templateStyles.quote} text-left font-medium leading-relaxed text-zinc-800 dark:text-zinc-100`}
            data-block-content
            style={customColorStyles.textStyle}
          >
            "{block.content}"
            {block.caption && (
              <footer
                className="mt-3 text-sm font-normal text-zinc-500 dark:text-zinc-400"
                style={customColorStyles.textStyle}
              >
                {block.caption}
              </footer>
            )}
          </blockquote>
        )}

        {normalizedType === 'list' && listItems && listItems.length > 0 && (
          <ul
            className={`flex flex-wrap text-left ${templateStyles.list}`}
            data-block-content
          >
            {listItems.map((item) => (
              <li
                key={item}
                className={templateStyles.listItem}
                data-block-content
                style={customColorStyles.textStyle}
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        {!isImageBlock &&
          !isVideoBlock &&
          !isFileBlock &&
          normalizedType !== 'quote' &&
          normalizedType !== 'list' && (
            <p
              className={`text-left ${templateStyles.text} text-zinc-600 dark:text-zinc-300`}
              data-block-content
              style={customColorStyles.textStyle}
            >
              {block.content}
            </p>
          )}
      </motion.article>
    </div>
  );
}
