import {
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import type { UserCardBlockDto, UserCardDto } from '@/features/cards/types/userCard.types';
import { mainCardTitle } from '@/features/cards/constants/cardEditorOptions';
import {
  getHorizontalPlacementClassFromStyleText,
  getPlacementClassFromStyleText,
} from '@/features/cards/services/styleText';
import MainCard from './MainCard';
import UserCard from './UserCard';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { CSSProperties } from 'react';

interface UserCardsEditSectionProps {
  cards: UserCardDto[];
  onEditCard: (card: UserCardDto) => void;
  onDeleteCard: (card: UserCardDto) => void;
  onAddBlock: (card: UserCardDto) => void;
  onEditBlock: (card: UserCardDto, block: UserCardBlockDto) => void;
  onDeleteBlock: (card: UserCardDto, block: UserCardBlockDto) => void;
  activeCardId?: number | null;
}

const iconButtonClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white/95 text-zinc-700 shadow-sm shadow-zinc-950/5 transition hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-zinc-800 dark:bg-zinc-950/95 dark:text-zinc-200 dark:hover:text-cyan-200';
const dangerIconButtonClass =
  'inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white/95 text-red-700 shadow-sm shadow-zinc-950/5 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-400/20 dark:bg-zinc-950/95 dark:text-red-200 dark:hover:bg-red-400/10';

function getSafeWidth(width: number) {
  if (!Number.isFinite(width)) {
    return 100;
  }

  return Math.min(Math.max(width, 0), 100);
}

function getWidthStyle(width: number) {
  return {
    '--configured-card-width': `${getSafeWidth(width)}%`,
  } as CSSProperties;
}

export default function UserCardsEditSection({
  cards,
  onEditCard,
  onDeleteCard,
  onAddBlock,
  onEditBlock,
  onDeleteBlock,
  activeCardId = null,
}: UserCardsEditSectionProps) {
  const { t } = useLanguage();
  const sortedCards = [...cards].sort(
    (currentCard, nextCard) => currentCard.sortOrder - nextCard.sortOrder,
  );

  if (sortedCards.length === 0) {
    return (
      <section className="w-full px-4 pb-12">
        <div className="mx-auto max-w-5xl rounded-lg border border-dashed border-zinc-300 p-6 text-left text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
          {t('cardsEmpty')}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 pb-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 text-left">
          <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
            {t('cardsEditMode')}
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-white">
            {t('cardsEditable')}
          </h1>
        </div>

        <div className="-m-2.5 flex flex-wrap">
          {sortedCards.map((card) => {
            const isActiveCard = card.id === activeCardId;
            const isMainCard = card.title === mainCardTitle;
            const horizontalPlacement = getHorizontalPlacementClassFromStyleText(
              card.styleText,
            );
            const cardActions = (
              <>
                <button
                  type="button"
                  onClick={() => onEditCard(card)}
                  className={iconButtonClass}
                  aria-label={`${t('actionEdit')} ${card.title}`}
                  title={t('actionEdit')}
                >
                  <PencilSquareIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onAddBlock(card)}
                  className={iconButtonClass}
                  aria-label={t('blockAddTo', { name: card.title })}
                  title={t('blockCreate')}
                >
                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteCard(card)}
                  className={dangerIconButtonClass}
                  aria-label={`${t('actionDelete')} ${card.title}`}
                  title={t('actionDelete')}
                >
                  <TrashIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            );
            const renderBlockActions = (block: UserCardBlockDto) => (
              <>
                <button
                  type="button"
                  onClick={() => onEditBlock(card, block)}
                  className={iconButtonClass}
                  aria-label={`${t('actionEdit')} ${block.title ?? block.type}`}
                  title={t('actionEdit')}
                >
                  <PencilSquareIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteBlock(card, block)}
                  className={dangerIconButtonClass}
                  aria-label={`${t('actionDelete')} ${block.title ?? block.type}`}
                  title={t('actionDelete')}
                >
                  <TrashIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            );

            return (
              <div
                key={card.id}
                className={`w-full p-2.5 md:w-[var(--configured-card-width)] ${getPlacementClassFromStyleText(card.styleText)} ${isActiveCard ? '' : horizontalPlacement}`}
                style={getWidthStyle(isActiveCard ? 100 : card.width)}
              >
                <div
                  className={
                    isActiveCard
                      ? `w-full rounded-xl ring-2 ring-cyan-400/70 ring-offset-4 ring-offset-white md:w-[var(--configured-card-width)] dark:ring-cyan-300/60 dark:ring-offset-zinc-950 ${horizontalPlacement}`
                      : 'w-full md:w-[var(--configured-card-width)]'
                  }
                  style={getWidthStyle(isActiveCard ? card.width : 100)}
                >
                  {isMainCard ? (
                    <MainCard
                      card={card}
                      actions={cardActions}
                      manageWidth={false}
                      renderBlockActions={renderBlockActions}
                      showBlockMetadata
                      standalone={false}
                    />
                  ) : (
                    <UserCard
                      card={card}
                      actions={cardActions}
                      renderBlockActions={renderBlockActions}
                      // TODO(showCardNumber): Uncomment when card numbering is enabled again.
                      // showCardNumber
                      showBlockMetadata
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
