import UserCardBlock from './UserCardBlock';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { UserCardDto } from '@/features/cards/types/userCard.types';
import type { UserCardBlockDto } from '@/features/cards/types/userCard.types';
// TODO(showCardNumber): Uncomment with the numbered card label.
// import { useLanguage } from '@/shared/i18n/useLanguage';
import {
  getCustomColorStylesFromStyleText,
  normalizeStyleText,
} from '@/features/cards/services/styleText';

interface UserCardProps {
  card: UserCardDto;
  className?: string;
  actions?: ReactNode;
  renderBlockActions?: (block: UserCardBlockDto) => ReactNode;
  // showCardNumber?: boolean;
  showBlockMetadata?: boolean;
}

const cardTemplateStyles = {
  default: {
    article:
      'rounded-lg border border-zinc-200 bg-white p-5 text-left shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950/80 dark:shadow-black/20 sm:p-6',
    eyebrow: 'mb-2 text-sm font-medium text-emerald-700 dark:text-emerald-300',
    title: 'text-2xl font-semibold text-zinc-950 dark:text-white',
    description: 'mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300',
    blocks: '-m-2.5 flex flex-wrap gap-y-3',
  },
  feature: {
    article:
      'rounded-lg border border-cyan-100 bg-cyan-50/50 p-5 text-left shadow-sm shadow-cyan-950/5 dark:border-cyan-400/15 dark:bg-cyan-400/10 sm:p-6',
    eyebrow: 'mb-2 text-sm font-medium text-cyan-700 dark:text-cyan-300',
    title: 'text-2xl font-semibold text-zinc-950 dark:text-white',
    description: 'mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300',
    blocks: '-m-2.5 flex flex-wrap gap-y-3',
  },
  editorial: {
    article:
      'rounded-lg border border-zinc-200 bg-zinc-50 p-5 text-left shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-6',
    eyebrow: 'mb-2 text-sm font-medium text-blue-700 dark:text-blue-300',
    title: 'text-2xl font-semibold text-zinc-950 dark:text-white',
    description: 'mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300',
    blocks: '-m-2.5 flex flex-wrap gap-y-3',
  },
  showcase: {
    article:
      'overflow-hidden rounded-xl border border-zinc-200 bg-linear-to-br from-zinc-50 via-white to-violet-50/70 p-6 text-left shadow-xl shadow-zinc-950/8 dark:border-white/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-violet-950/35 dark:shadow-black/30 sm:p-8',
    eyebrow: 'mb-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300',
    title: 'text-3xl font-bold tracking-[-0.04em] text-zinc-950 dark:text-white sm:text-4xl',
    description: 'mt-3 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  aurora: {
    article:
      'overflow-hidden rounded-2xl border border-cyan-200/80 bg-linear-to-br from-cyan-50 via-violet-50 to-white p-6 text-left shadow-xl shadow-cyan-950/10 dark:border-cyan-300/20 dark:from-cyan-950/55 dark:via-violet-950/40 dark:to-zinc-950 dark:shadow-cyan-950/30 sm:p-8',
    eyebrow: 'mb-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-200',
    title: 'bg-linear-to-r from-cyan-700 to-violet-700 bg-clip-text text-3xl font-bold tracking-[-0.04em] text-transparent dark:from-cyan-200 dark:to-violet-200',
    description: 'mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-200',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  sunset: {
    article:
      'overflow-hidden rounded-2xl border border-rose-200/80 bg-linear-to-br from-amber-50 via-rose-50 to-white p-6 text-left shadow-xl shadow-rose-950/10 dark:border-rose-300/20 dark:from-amber-950/45 dark:via-rose-950/40 dark:to-zinc-950 dark:shadow-rose-950/25 sm:p-8',
    eyebrow: 'mb-2 text-xs font-bold uppercase tracking-[0.16em] text-rose-700 dark:text-rose-200',
    title: 'bg-linear-to-r from-amber-700 to-rose-700 bg-clip-text text-3xl font-bold tracking-[-0.04em] text-transparent dark:from-amber-200 dark:to-rose-200',
    description: 'mt-3 text-base leading-7 text-zinc-700 dark:text-zinc-200',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  glass: {
    article:
      'overflow-hidden rounded-2xl border border-white/60 bg-white/65 p-6 text-left shadow-2xl shadow-violet-950/10 ring-1 ring-zinc-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/55 dark:shadow-black/35 dark:ring-white/10 sm:p-8',
    eyebrow: 'mb-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-200',
    title: 'text-3xl font-semibold tracking-[-0.035em] text-zinc-950 dark:text-white',
    description: 'mt-3 text-base leading-7 text-zinc-600 dark:text-zinc-300',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  spotlight: {
    article:
      'overflow-hidden rounded-2xl border border-cyan-300/20 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.2),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(139,92,246,0.18),transparent_38%),#09090b] p-6 text-left shadow-2xl shadow-cyan-950/30 ring-1 ring-white/10 sm:p-8',
    eyebrow: 'mb-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300',
    title: 'text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl',
    description: 'mt-3 max-w-2xl text-base leading-7 text-zinc-300',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  'neo-brutalist': {
    article:
      'rounded-none border-2 border-zinc-950 bg-lime-200 p-6 text-left shadow-[8px_8px_0_0_#18181b] [&_[data-block-content]]:!text-zinc-800 [&_[data-block-icon]]:!bg-zinc-950 [&_[data-block-icon]]:!text-lime-200 [&_[data-block-title]]:!text-zinc-950 dark:border-white dark:bg-fuchsia-300 dark:shadow-[8px_8px_0_0_#ffffff] sm:p-8',
    eyebrow: 'mb-2 text-xs font-black uppercase tracking-[0.14em] text-zinc-950',
    title: 'text-3xl font-black uppercase tracking-[-0.045em] text-zinc-950 sm:text-4xl',
    description: 'mt-3 text-base font-medium leading-7 text-zinc-800',
    blocks: '-m-2.5 mt-2 flex flex-wrap gap-y-3',
  },
  paper: {
    article:
      'overflow-hidden rounded-sm border border-amber-200 bg-[#fffaf0] p-6 text-left shadow-xl shadow-amber-950/10 dark:border-amber-100/15 dark:bg-[#1c1917] dark:shadow-black/30 sm:p-9',
    eyebrow: 'mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-300',
    title: 'font-serif text-3xl font-semibold tracking-[-0.03em] text-stone-950 dark:text-stone-50 sm:text-4xl',
    description: 'mt-4 max-w-2xl font-serif text-base leading-8 text-stone-700 dark:text-stone-300',
    blocks: '-m-2.5 mt-3 flex flex-wrap gap-y-3',
  },
};

export default function UserCard({
  card,
  className = '',
  actions,
  renderBlockActions,
  // showCardNumber = false,
  showBlockMetadata = false,
}: UserCardProps) {
  // TODO(showCardNumber): Uncomment with the numbered card label.
  // const { language } = useLanguage();
  const sortedBlocks = [...card.blocks].sort(
    (currentBlock, nextBlock) => currentBlock.sortOrder - nextBlock.sortOrder,
  );
  const normalizedTemplate = card.template?.trim().toLowerCase() ?? 'default';
  const templateStyles =
    cardTemplateStyles[normalizedTemplate as keyof typeof cardTemplateStyles] ??
    cardTemplateStyles.default;
  const styleText = normalizeStyleText(card.styleText);
  const customColorStyles = getCustomColorStylesFromStyleText(styleText);

  return (
    <motion.article
      className={`relative ${templateStyles.article} ${styleText} ${className}`}
      data-user-card-id={card.id}
      style={customColorStyles.rootStyle}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {actions && (
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {actions}
        </div>
      )}
      <header className="mb-7" data-card-header>
        {/* {showCardNumber && (
          <p className={templateStyles.eyebrow}>
            {language === 'es' ? 'Tarjeta' : 'Card'} #{card.sortOrder}
          </p>
        )} */}
        <h2
          className={templateStyles.title}
          data-card-title
          style={customColorStyles.textStyle}
        >
          {card.title}
        </h2>
        {card.description && (
          <p
            className={templateStyles.description}
            data-card-description
            style={customColorStyles.textStyle}
          >
            {card.description}
          </p>
        )}
      </header>

      <div className={templateStyles.blocks} data-card-blocks>
        {sortedBlocks.map((block) => (
          <UserCardBlock
            key={block.id}
            block={block}
            actions={renderBlockActions?.(block)}
            showMetadata={showBlockMetadata}
          />
        ))}
      </div>
    </motion.article>
  );
}
