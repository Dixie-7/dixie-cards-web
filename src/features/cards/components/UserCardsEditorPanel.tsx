import {
  AdjustmentsHorizontalIcon,
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  ArrowsRightLeftIcon,
  CheckIcon,
  DocumentTextIcon,
  PaintBrushIcon,
  PhotoIcon,
  PlusIcon,
  Squares2X2Icon,
  SwatchIcon,
} from '@heroicons/react/24/outline';
import {
  useMemo,
  useState,
  type ComponentType,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  type SVGProps,
} from 'react';
import {
  blockImageFitOptions,
  blockImagePositionOptions,
  blockStyleOptions,
  cardStyleOptions,
} from '@/features/cards/constants/cardEditorOptions';
import type {
  UserCardBlockDto,
  UserCardBlockPayload,
  UserCardBlockType,
  UserCardDto,
  UserCardPayload,
} from '@/features/cards/types/userCard.types';
import {
  getHorizontalPlacementClassFromStyleText,
  normalizeStyleText,
  replaceStyleOption,
  styleTextIncludes,
} from '@/features/cards/services/styleText';
import FloatingEditorWindow from './FloatingEditorWindow';
import UserCard from './UserCard';
import UserCardsEditSection from './UserCardsEditSection';
import UserCardsSection from './UserCardsSection';
import type { StatusToastKind } from '@/shared/components/StatusToast';
import LoadingState from '@/shared/components/LoadingState';
import { useLanguage } from '@/shared/i18n/useLanguage';
import type { TranslationKey } from '@/shared/i18n/translations';
import EditorSection from './editor/EditorSection';
import SemanticStyleControls from './editor/SemanticStyleControls';
import {
  BlockTemplateControl,
  BlockTypeControl,
  CardTemplateControl,
  IconControl,
  SortOrderControl,
  WidthControl,
} from './editor/StructuralControls';

interface UserCardsEditorPanelProps {
  cards: UserCardDto[];
  displayCards: UserCardDto[];
  // TODO(showCardNumber): Uncomment when card numbering is enabled again.
  // showCardNumber?: boolean;
  isEditMode: boolean;
  isLoading: boolean;
  error: string | null;
  onCreateCard: (payload: UserCardPayload) => Promise<UserCardDto>;
  onUpdateCard: (
    userCardId: number,
    payload: UserCardPayload,
  ) => Promise<UserCardDto>;
  onDeleteCard: (userCardId: number) => Promise<void>;
  onCreateBlock: (
    userCardId: number,
    payload: UserCardBlockPayload,
  ) => Promise<void>;
  onUpdateBlock: (
    userCardId: number,
    userCardBlockId: number,
    payload: UserCardBlockPayload,
  ) => Promise<void>;
  onDeleteBlock: (
    userCardId: number,
    userCardBlockId: number,
  ) => Promise<void>;
  onFeedback?: (message: string, kind: StatusToastKind) => void;
}

type CardDraft = UserCardPayload;
type BlockDraft = UserCardBlockPayload;
type CardEditor = { mode: 'create' } | { mode: 'edit'; cardId: number };
type BlockEditor =
  | { mode: 'create'; cardId: number }
  | { mode: 'edit'; cardId: number; blockId: number };
type EditorSectionIcon = ComponentType<SVGProps<SVGSVGElement>>;

const imageFitControlMeta: Record<
  string,
  { labelKey: TranslationKey; icon: EditorSectionIcon }
> = {
  'block-image-fit-cover': {
    labelKey: 'imageFitCover',
    icon: ArrowsPointingOutIcon,
  },
  'block-image-fit-contain': {
    labelKey: 'imageFitContain',
    icon: ArrowsPointingInIcon,
  },
  'block-image-fit-original': {
    labelKey: 'imageFitOriginal',
    icon: PhotoIcon,
  },
  'block-image-fit-stretch': {
    labelKey: 'imageFitStretch',
    icon: ArrowsRightLeftIcon,
  },
};

const fieldClass =
  'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white';
const labelClass =
  'mb-1.5 block text-xs font-semibold text-zinc-600 dark:text-zinc-300';
const formClass =
  'text-left';

function getNextSortOrder(items: Array<{ sortOrder: number }>) {
  return Math.max(0, ...items.map((item) => item.sortOrder)) + 1;
}

function getSafeWidth(width: number) {
  if (!Number.isFinite(width)) {
    return 100;
  }

  return Math.min(Math.max(width, 0), 100);
}

function getSafeSortOrder(sortOrder: number) {
  if (!Number.isFinite(sortOrder)) {
    return 0;
  }

  return Math.max(0, Math.round(sortOrder));
}

function isExternalHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function createEmptyCardDraft(cards: UserCardDto[], defaultTitle = 'New portfolio card'): CardDraft {
  return {
    title: defaultTitle,
    description: '',
    template: 'default',
    styleText: '',
    width: 100,
    sortOrder: getNextSortOrder(cards),
  };
}

function createCardDraft(card: UserCardDto): CardDraft {
  return {
    title: card.title,
    description: card.description ?? '',
    template: card.template ?? 'default',
    styleText: card.styleText ?? '',
    width: card.width,
    sortOrder: card.sortOrder,
  };
}

function createEmptyBlockDraft(blocks: UserCardBlockDto[], defaultTitle = 'New block'): BlockDraft {
  return {
    type: 'text',
    title: defaultTitle,
    content: 'Write the block content here.',
    mediaUrl: '',
    icon: '',
    template: 'default',
    styleText: '',
    caption: '',
    width: 100,
    sortOrder: getNextSortOrder(blocks),
  };
}

function createBlockDraft(block: UserCardBlockDto): BlockDraft {
  return {
    type: block.type,
    title: block.title ?? '',
    content: block.content ?? '',
    mediaUrl: block.mediaUrl ?? '',
    icon: block.icon ?? '',
    template: block.template ?? 'default',
    styleText: block.styleText ?? '',
    caption: block.caption ?? '',
    width: block.width,
    sortOrder: block.sortOrder,
  };
}

function getCardPayload(draft: CardDraft): UserCardPayload {
  return {
    title: draft.title.trim() || 'Untitled card',
    description: draft.description?.trim() || null,
    template: draft.template?.trim() || 'default',
    styleText: normalizeStyleText(draft.styleText),
    width: getSafeWidth(Number(draft.width)),
    sortOrder: getSafeSortOrder(Number(draft.sortOrder)),
  };
}

function getBlockPayload(draft: BlockDraft): UserCardBlockPayload {
  return {
    type: (draft.type.trim() || 'text') as UserCardBlockType,
    title: draft.title?.trim() || null,
    content: draft.content?.trim() || null,
    mediaUrl: draft.mediaUrl?.trim() || null,
    icon: draft.icon?.trim() || null,
    template: draft.template?.trim() || 'default',
    styleText: normalizeStyleText(draft.styleText),
    caption: draft.caption?.trim() || null,
    width: getSafeWidth(Number(draft.width)),
    sortOrder: getSafeSortOrder(Number(draft.sortOrder)),
  };
}

function createPreviewCard(
  draft: CardDraft,
  id: number,
  blocks: UserCardBlockDto[],
): UserCardDto {
  return {
    ...getCardPayload(draft),
    id,
    userId: 0,
    blocks,
  };
}

function createPreviewBlock(
  draft: BlockDraft,
  id: number,
  userCardId: number,
): UserCardBlockDto {
  return {
    ...getBlockPayload(draft),
    id,
    userCardId,
  };
}

type ImageAxisPosition = 0 | 1 | 2;

const imagePositionCoordinates: Record<
  string,
  { x: ImageAxisPosition; y: ImageAxisPosition }
> = {
  'block-image-position-top-left': { x: 0, y: 0 },
  'block-image-position-top': { x: 1, y: 0 },
  'block-image-position-top-right': { x: 2, y: 0 },
  'block-image-position-left': { x: 0, y: 1 },
  'block-image-position-center': { x: 1, y: 1 },
  'block-image-position-right': { x: 2, y: 1 },
  'block-image-position-bottom-left': { x: 0, y: 2 },
  'block-image-position-bottom': { x: 1, y: 2 },
  'block-image-position-bottom-right': { x: 2, y: 2 },
};

function ImageDisplayControls({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const { t } = useLanguage();
  const selectedFitId =
    [...blockImageFitOptions]
      .sort(
        (currentOption, nextOption) =>
          nextOption.styleText.split(/\s+/).length -
          currentOption.styleText.split(/\s+/).length,
      )
      .find((option) => styleTextIncludes(value, option))?.id ??
    blockImageFitOptions[0]?.id;
  const selectedPositionId =
    blockImagePositionOptions.find((option) =>
      styleTextIncludes(value, option),
    )?.id ?? blockImagePositionOptions[0]?.id;
  const selectedCoordinates = imagePositionCoordinates[
    selectedPositionId ?? 'block-image-position-center'
  ] ?? { x: 1 as ImageAxisPosition, y: 1 as ImageAxisPosition };
  const showPositionControls = selectedFitId === 'block-image-fit-cover';
  const showStretchWarning = selectedFitId === 'block-image-fit-stretch';
  const updatePosition = (
    axis: 'x' | 'y',
    nextValue: ImageAxisPosition,
  ) => {
    const coordinates = {
      ...selectedCoordinates,
      [axis]: nextValue,
    };
    const option = blockImagePositionOptions.find((candidate) => {
      const candidateCoordinates = imagePositionCoordinates[candidate.id];
      return (
        candidateCoordinates?.x === coordinates.x &&
        candidateCoordinates.y === coordinates.y
      );
    });

    if (option) {
      onChange(replaceStyleOption(value, option, blockImagePositionOptions));
    }
  };
  const optionClass = (selected: boolean) =>
    `flex min-h-12 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
      selected
        ? 'border-cyan-500 bg-cyan-50 text-cyan-800 ring-1 ring-cyan-500/20 dark:border-cyan-300 dark:bg-cyan-400/10 dark:text-cyan-100'
        : 'border-zinc-200 bg-white text-zinc-600 hover:border-cyan-300 hover:text-cyan-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-200'
    }`;

  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
          {t('imageFitLabel')}
        </legend>
        <div className="grid grid-cols-2 gap-2">
          {blockImageFitOptions.map((option) => {
            const meta = imageFitControlMeta[option.id];
            const Icon = meta?.icon ?? PhotoIcon;
            const label = meta ? t(meta.labelKey) : option.label;
            const selected = option.id === selectedFitId;

            return (
              <button
                key={option.id}
                type="button"
                className={optionClass(selected)}
                aria-pressed={selected}
                title={label}
                onClick={() =>
                  onChange(
                    replaceStyleOption(value, option, blockImageFitOptions),
                  )
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        {showStretchWarning && (
          <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
            {t('imageStretchWarning')}
          </p>
        )}
      </fieldset>

      {showPositionControls && (
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            {t('imagePositionLabel')}
          </legend>
          <p className="mb-3 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
            {t('imagePositionAxesDescription')}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span className={labelClass}>{t('imagePositionXAxis')}</span>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={selectedCoordinates.x}
                onChange={(event) =>
                  updatePosition(
                    'x',
                    Number(event.target.value) as ImageAxisPosition,
                  )
                }
                aria-valuetext={
                  [
                    t('imagePositionLeft'),
                    t('imagePositionCenter'),
                    t('imagePositionRight'),
                  ][selectedCoordinates.x]
                }
                className="w-full accent-cyan-700"
              />
              <span className="mt-1 grid grid-cols-3 text-[0.65rem] text-zinc-500 dark:text-zinc-400">
                <span>{t('imagePositionLeft')}</span>
                <span className="text-center">{t('imagePositionCenter')}</span>
                <span className="text-right">{t('imagePositionRight')}</span>
              </span>
            </label>
            <label>
              <span className={labelClass}>{t('imagePositionYAxis')}</span>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={selectedCoordinates.y}
                onChange={(event) =>
                  updatePosition(
                    'y',
                    Number(event.target.value) as ImageAxisPosition,
                  )
                }
                aria-valuetext={
                  [
                    t('imagePositionTop'),
                    t('imagePositionCenter'),
                    t('imagePositionBottom'),
                  ][selectedCoordinates.y]
                }
                className="w-full accent-cyan-700"
              />
              <span className="mt-1 grid grid-cols-3 text-[0.65rem] text-zinc-500 dark:text-zinc-400">
                <span>{t('imagePositionTop')}</span>
                <span className="text-center">{t('imagePositionCenter')}</span>
                <span className="text-right">{t('imagePositionBottom')}</span>
              </span>
            </label>
          </div>
        </fieldset>
      )}
    </div>
  );
}

function EditorActions({
  onCancel,
  label,
  isSaving,
}: {
  onCancel: () => void;
  label: string;
  isSaving: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div
      data-slot="editor-actions"
      className="sticky bottom-0 z-10 -mx-4 mt-4 grid grid-cols-2 gap-2 border-t border-zinc-200 bg-white/95 px-4 pb-1 pt-3 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95"
    >
      <button
        type="submit"
        disabled={isSaving}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-wait disabled:bg-zinc-500"
      >
        <CheckIcon className="h-4 w-4" aria-hidden="true" />
        {isSaving ? t('actionSaving') : label}
      </button>
      <button
        type="button"
        disabled={isSaving}
        onClick={onCancel}
        className="min-h-11 rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-cyan-300 disabled:cursor-wait disabled:opacity-50 dark:border-zinc-800 dark:text-zinc-200"
      >
        {t('actionCancel')}
      </button>
    </div>
  );
}

export default function UserCardsEditorPanel({
  cards,
  displayCards,
  // showCardNumber = false,
  isEditMode,
  isLoading,
  error,
  onCreateCard,
  onUpdateCard,
  onDeleteCard,
  onCreateBlock,
  onUpdateBlock,
  onDeleteBlock,
  onFeedback,
}: UserCardsEditorPanelProps) {
  const { language, t } = useLanguage();
  const newCardTitle = language === 'es' ? 'Nueva tarjeta del portfolio' : 'New portfolio card';
  const newBlockTitle = language === 'es' ? 'Nuevo bloque' : 'New block';
  const sortedCards = useMemo(
    () =>
      [...cards].sort(
        (currentCard, nextCard) => currentCard.sortOrder - nextCard.sortOrder,
      ),
    [cards],
  );
  const [cardEditor, setCardEditor] = useState<CardEditor | null>(null);
  const [blockEditor, setBlockEditor] = useState<BlockEditor | null>(null);
  const [cardDraft, setCardDraft] = useState<CardDraft>(() =>
    createEmptyCardDraft([], newCardTitle),
  );
  const [blockDraft, setBlockDraft] = useState<BlockDraft>(() =>
    createEmptyBlockDraft([], newBlockTitle),
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [mutationError, setMutationError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const cardEditorSource =
    cardEditor?.mode === 'edit'
      ? sortedCards.find((card) => card.id === cardEditor.cardId) ?? null
      : null;
  const blockEditorCard =
    blockEditor !== null
      ? sortedCards.find((card) => card.id === blockEditor.cardId) ?? null
      : null;
  const cardPreview =
    cardEditor === null
      ? null
      : createPreviewCard(
          cardDraft,
          cardEditor.mode === 'edit' ? cardEditor.cardId : -1,
          cardEditorSource?.blocks ?? [],
        );
  const blockPreviewCard =
    blockEditor === null || blockEditorCard === null
      ? null
      : (() => {
          const previewBlock = createPreviewBlock(
            blockDraft,
            blockEditor.mode === 'edit' ? blockEditor.blockId : -1,
            blockEditor.cardId,
          );
          const blocks =
            blockEditor.mode === 'create'
              ? [...blockEditorCard.blocks, previewBlock]
              : blockEditorCard.blocks.map((block) =>
                  block.id === blockEditor.blockId ? previewBlock : block,
                );

          return {
            ...blockEditorCard,
            blocks,
          };
        })();
  const activeCardId =
    cardEditor?.mode === 'edit'
      ? cardEditor.cardId
      : blockEditor?.cardId ?? null;
  const editModeCards = sortedCards.map((card) => {
    if (cardEditor?.mode === 'edit' && cardPreview && card.id === cardEditor.cardId) {
      return cardPreview;
    }

    if (blockEditor && blockPreviewCard && card.id === blockEditor.cardId) {
      return blockPreviewCard;
    }

    return card;
  });
  const openCreateCard = () => {
    setCardEditor({ mode: 'create' });
    setBlockEditor(null);
    setCardDraft(createEmptyCardDraft(sortedCards, newCardTitle));
    setStatusMessage('');
    setMutationError('');
  };

  const openEditCard = (card: UserCardDto) => {
    const sourceCard = sortedCards.find((candidate) => candidate.id === card.id) ?? card;

    setCardEditor({ mode: 'edit', cardId: sourceCard.id });
    setBlockEditor(null);
    setCardDraft(createCardDraft(sourceCard));
    setStatusMessage('');
    setMutationError('');
  };

  const closeCardEditor = () => {
    setCardEditor(null);
    setCardDraft(createEmptyCardDraft(sortedCards, newCardTitle));
    setMutationError('');
  };

  const openCreateBlock = (card: UserCardDto) => {
    const sourceCard = sortedCards.find((candidate) => candidate.id === card.id) ?? card;

    setCardEditor(null);
    setBlockEditor({ mode: 'create', cardId: sourceCard.id });
    setBlockDraft(createEmptyBlockDraft(sourceCard.blocks, newBlockTitle));
    setStatusMessage('');
    setMutationError('');
  };

  const openEditBlock = (card: UserCardDto, block: UserCardBlockDto) => {
    if (block.id < 0) {
      return;
    }

    const sourceCard = sortedCards.find((candidate) => candidate.id === card.id) ?? card;
    const sourceBlock =
      sourceCard.blocks.find((candidate) => candidate.id === block.id) ?? block;

    setCardEditor(null);
    setBlockEditor({
      mode: 'edit',
      cardId: sourceCard.id,
      blockId: sourceBlock.id,
    });
    setBlockDraft(createBlockDraft(sourceBlock));
    setStatusMessage('');
    setMutationError('');
  };

  const closeBlockEditor = () => {
    setBlockEditor(null);
    setBlockDraft(createEmptyBlockDraft(blockEditorCard?.blocks ?? [], newBlockTitle));
    setMutationError('');
  };

  const handleSaveCard = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cardEditor) {
      return;
    }

    setIsSaving(true);
    setMutationError('');

    try {
      const payload = getCardPayload(cardDraft);
      const savedCard =
        cardEditor.mode === 'create'
          ? await onCreateCard(payload)
          : await onUpdateCard(cardEditor.cardId, payload);
      const message = t('itemSaved', { name: savedCard.title });

      setCardEditor(null);
      setCardDraft(createEmptyCardDraft(sortedCards, newCardTitle));
      setStatusMessage(message);
      onFeedback?.(message, 'success');
    } catch (unknownError) {
      const message =
        unknownError instanceof Error
          ? unknownError.message
          : t('cardSaveError');

      setMutationError(message);
      onFeedback?.(message, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCard = async (card: UserCardDto) => {
    if (!window.confirm(t('cardDeleteConfirm', { name: card.title }))) {
      return;
    }

    await onDeleteCard(card.id);

    if (cardEditor?.mode === 'edit' && cardEditor.cardId === card.id) {
      closeCardEditor();
    }

    if (blockEditor?.cardId === card.id) {
      closeBlockEditor();
    }

    setStatusMessage(t('itemDeleted', { name: card.title }));
  };

  const handleSaveBlock = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!blockEditor) {
      return;
    }

    if (blockDraft.type.trim().toLowerCase() === 'file') {
      const fileUrl = blockDraft.mediaUrl?.trim() ?? '';

      if (!fileUrl) {
        const message = t('blockFileUrlRequired');
        setMutationError(message);
        onFeedback?.(message, 'error');
        return;
      }

      if (!isExternalHttpUrl(fileUrl)) {
        const message = t('blockFileUrlInvalid');
        setMutationError(message);
        onFeedback?.(message, 'error');
        return;
      }
    }

    setIsSaving(true);

    try {
      setMutationError('');

      const payload = getBlockPayload(blockDraft);
      if (blockEditor.mode === 'create') {
        await onCreateBlock(blockEditor.cardId, payload);
      } else {
        await onUpdateBlock(
          blockEditor.cardId,
          blockEditor.blockId,
          payload,
        );
      }

      setBlockEditor(null);
      setBlockDraft(createEmptyBlockDraft(blockEditorCard?.blocks ?? [], newBlockTitle));
      const message = t('blockSaveSuccess');
      setStatusMessage(message);
      onFeedback?.(message, 'success');
    } catch (unknownError) {
      const message =
        unknownError instanceof Error
          ? unknownError.message
          : t('blockSaveError');
      setMutationError(message);
      onFeedback?.(message, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteBlock = async (
    card: UserCardDto,
    block: UserCardBlockDto,
  ) => {
    if (block.id < 0) {
      closeBlockEditor();
      return;
    }

    await onDeleteBlock(card.id, block.id);

    if (blockEditor?.mode === 'edit' && blockEditor.blockId === block.id) {
      closeBlockEditor();
    }

    setStatusMessage(t('itemDeleted', { name: block.title ?? block.type }));
  };

  const renderCardEditor = (): ReactNode => {
    if (!cardEditor) {
      return null;
    }

    return (
      <form onSubmit={handleSaveCard} className={formClass}>
        <CardFields
          draft={cardDraft}
          sortOrderMax={Math.max(
            10,
            getNextSortOrder(sortedCards),
            Number(cardDraft.sortOrder),
          )}
          onChange={setCardDraft}
        />
        <EditorActions
          onCancel={closeCardEditor}
          label={t('actionSave')}
          isSaving={isSaving}
        />
      </form>
    );
  };

  const renderBlockEditor = (): ReactNode => {
    if (!blockEditor || !blockEditorCard) {
      return null;
    }

    return (
      <form onSubmit={handleSaveBlock} className={formClass} noValidate>
        <BlockFields
          draft={blockDraft}
          sortOrderMax={Math.max(
            10,
            getNextSortOrder(blockEditorCard.blocks),
            Number(blockDraft.sortOrder),
          )}
          onChange={setBlockDraft}
        />
        <EditorActions
          onCancel={closeBlockEditor}
          label={t('actionSave')}
          isSaving={isSaving}
        />
      </form>
    );
  };
  const activeBlockId =
    blockEditor?.mode === 'edit' ? blockEditor.blockId : null;
  const floatingEditorTitle =
    cardEditor !== null
      ? cardEditor.mode === 'create'
        ? t('cardCreate')
        : t('cardEdit')
      : blockEditor?.mode === 'create'
        ? t('blockCreate')
        : blockEditor?.mode === 'edit'
          ? t('blockEdit')
          : '';
  const floatingEditorKey =
    cardEditor !== null
      ? cardEditor.mode === 'create'
        ? 'card-create'
        : `card-edit-${cardEditor.cardId}`
      : blockEditor?.mode === 'create'
        ? `block-create-${blockEditor.cardId}`
        : blockEditor?.mode === 'edit'
          ? `block-edit-${blockEditor.cardId}-${blockEditor.blockId}`
          : 'cards-editor';
  const floatingEditorDescription =
    cardEditor !== null
      ? t('cardEditorDrag')
      : blockEditorCard
        ? t('blockEditorDrag', { name: blockEditorCard.title })
        : t('cardEditorDrag');
  const floatingEditorContent =
    cardEditor !== null
      ? renderCardEditor()
      : blockEditor !== null
        ? renderBlockEditor()
        : null;
  const floatingEditorAvoidSelector =
    activeBlockId !== null
      ? `[data-user-card-block-id="${activeBlockId}"]`
      : activeCardId !== null
        ? `[data-user-card-id="${activeCardId}"]`
        : null;
  const closeFloatingEditor =
    cardEditor !== null ? closeCardEditor : closeBlockEditor;

  if (!isEditMode) {
    return (
      <UserCardsSection
        cards={displayCards}
        // TODO(showCardNumber): Uncomment when card numbering is enabled again.
        // showCardNumber={showCardNumber}
      />
    );
  }

  return (
    <>
      <section className="w-full px-4 py-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col gap-3 text-left md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                {t('cardsManager')}
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-white">
                {t('cardsAndBlocks')}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openCreateCard}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-cyan-100"
              >
                <PlusIcon className="h-4 w-4" aria-hidden="true" />
                {t('cardCreate')}
              </button>
            </div>
          </div>

          {isLoading && (
            <LoadingState
              className="mt-4"
              label={t('loadingContent')}
              variant="compact"
            />
          )}

          {error && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
              {error}
            </p>
          )}

          {mutationError && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-200">
              {mutationError}
            </p>
          )}

          {statusMessage && (
            <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              {statusMessage}
            </p>
          )}
        </div>
      </section>

      {cardEditor?.mode === 'create' && cardPreview && (
        <section className="w-full px-4 pb-8">
          <div className="mx-auto max-w-5xl">
            <div className="-m-2.5 mb-2 flex flex-wrap">
              <div
                className={`w-full p-2.5 md:w-[var(--configured-card-width)] ${getHorizontalPlacementClassFromStyleText(cardPreview.styleText)}`}
                style={
                  {
                    '--configured-card-width': `${getSafeWidth(cardPreview.width)}%`,
                  } as CSSProperties
                }
              >
                <UserCard
                  card={cardPreview}
                  // TODO(showCardNumber): Uncomment when card numbering is enabled again.
                  // showCardNumber
                  showBlockMetadata
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <UserCardsEditSection
        cards={editModeCards}
        activeCardId={activeCardId}
        onEditCard={openEditCard}
        onDeleteCard={(card) => void handleDeleteCard(card)}
        onAddBlock={openCreateBlock}
        onEditBlock={openEditBlock}
        onDeleteBlock={(card, block) => void handleDeleteBlock(card, block)}
      />

      {floatingEditorContent && (
        <FloatingEditorWindow
          key={floatingEditorKey}
          title={floatingEditorTitle}
          description={floatingEditorDescription}
          avoidSelector={floatingEditorAvoidSelector}
          onClose={closeFloatingEditor}
        >
          {floatingEditorContent}
        </FloatingEditorWindow>
      )}
    </>
  );
}

function CardFields({
  draft,
  sortOrderMax,
  onChange,
}: {
  draft: CardDraft;
  sortOrderMax: number;
  onChange: React.Dispatch<React.SetStateAction<CardDraft>>;
}) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <EditorSection
        id="card-editor-content"
        collapsible
        title={t('editorSectionContent')}
        description={t('cardContentDescription')}
        icon={DocumentTextIcon}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="md:col-span-2">
            <span className={labelClass}>{t('editorTitle')}</span>
            <input
              value={draft.title}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  title: event.target.value,
                }))
              }
              className={fieldClass}
            />
          </label>
          <label className="md:col-span-2">
            <span className={labelClass}>{t('editorDescription')}</span>
            <textarea
              value={draft.description ?? ''}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  description: event.target.value,
                }))
              }
              rows={3}
              className={fieldClass}
            />
          </label>
        </div>
      </EditorSection>

      <EditorSection
        id="card-editor-design"
        collapsible
        title={t('editorSectionDesign')}
        description={t('cardDesignDescription')}
        icon={Squares2X2Icon}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <CardTemplateControl
            value={draft.template || 'default'}
            onChange={(template) =>
              onChange((currentDraft) => ({ ...currentDraft, template }))
            }
          />
          <WidthControl
            label={t('editorWidth')}
            value={draft.width}
            onChange={(width) =>
              onChange((currentDraft) => ({ ...currentDraft, width }))
            }
          />
          <SortOrderControl
            value={draft.sortOrder}
            max={sortOrderMax}
            onChange={(sortOrder) =>
              onChange((currentDraft) => ({ ...currentDraft, sortOrder }))
            }
          />
        </div>
      </EditorSection>

      <EditorSection
        id="card-editor-customization"
        collapsible
        defaultOpen={false}
        title={t('editorSectionCustomization')}
        description={t('cardStylesDescription')}
        icon={SwatchIcon}
        summary={
          draft.styleText?.trim()
            ? t('editorSectionConfigured')
            : t('editorCollapsed')
        }
      >
        <SemanticStyleControls
          options={cardStyleOptions}
          value={draft.styleText ?? ''}
          onChange={(styleText) =>
            onChange((currentDraft) => ({ ...currentDraft, styleText }))
          }
        />
      </EditorSection>

      <EditorSection
        id="card-editor-advanced"
        collapsible
        defaultOpen={false}
        title={t('editorSectionAdvanced')}
        description={t('advancedStylesDescription')}
        icon={AdjustmentsHorizontalIcon}
        summary={
          draft.styleText?.trim()
            ? t('editorSectionConfigured')
            : t('editorCollapsed')
        }
      >
        <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
          {t('advancedStylesWarning')}
        </p>
        <label className="block">
          <span className={labelClass}>styleText</span>
          <textarea
            value={draft.styleText ?? ''}
            onChange={(event) =>
              onChange((currentDraft) => ({
                ...currentDraft,
                styleText: event.target.value,
              }))
            }
            rows={2}
            className={fieldClass}
          />
        </label>
      </EditorSection>
    </div>
  );
}

function BlockFields({
  draft,
  sortOrderMax,
  onChange,
}: {
  draft: BlockDraft;
  sortOrderMax: number;
  onChange: React.Dispatch<React.SetStateAction<BlockDraft>>;
}) {
  const { t } = useLanguage();
  const normalizedBlockType = draft.type.trim().toLowerCase();
  const isFileBlock = normalizedBlockType === 'file';
  const isImageBlock =
    normalizedBlockType === 'image' || normalizedBlockType === 'media';

  return (
    <div className="space-y-4">
      <EditorSection
        id="block-editor-content"
        collapsible
        title={t('editorSectionContent')}
        description={t('blockContentDescription')}
        icon={DocumentTextIcon}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label>
            <span className={labelClass}>{t('editorTitle')}</span>
            <input
              value={draft.title ?? ''}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  title: event.target.value,
                }))
              }
              className={fieldClass}
            />
          </label>
          <label>
            <span className={labelClass}>
              {isFileBlock ? t('editorFileUrl') : t('editorMediaUrl')}
            </span>
            <input
              type={isFileBlock ? 'url' : 'text'}
              value={draft.mediaUrl ?? ''}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  mediaUrl: event.target.value,
                }))
              }
              required={isFileBlock}
              placeholder={
                isFileBlock ? 'https://example.com/document.pdf' : undefined
              }
              className={fieldClass}
            />
          </label>
          <label className="md:col-span-2">
            <span className={labelClass}>{t('editorContent')}</span>
            <textarea
              value={draft.content ?? ''}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  content: event.target.value,
                }))
              }
              rows={3}
              className={fieldClass}
            />
          </label>
          <label className="md:col-span-2">
            <span className={labelClass}>{t('editorCaption')}</span>
            <input
              value={draft.caption ?? ''}
              onChange={(event) =>
                onChange((currentDraft) => ({
                  ...currentDraft,
                  caption: event.target.value,
                }))
              }
              className={fieldClass}
            />
          </label>
        </div>
      </EditorSection>

      <EditorSection
        id="block-editor-design"
        collapsible
        title={t('editorSectionDesign')}
        description={t('blockDesignDescription')}
        icon={Squares2X2Icon}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <BlockTypeControl
            value={draft.type}
            onChange={(type) =>
              onChange((currentDraft) => ({ ...currentDraft, type }))
            }
          />
          <BlockTemplateControl
            value={draft.template ?? 'default'}
            onChange={(template) =>
              onChange((currentDraft) => ({ ...currentDraft, template }))
            }
          />
          <IconControl
            value={draft.icon ?? ''}
            onChange={(icon) =>
              onChange((currentDraft) => ({ ...currentDraft, icon }))
            }
          />
          <WidthControl
            label={t('editorWidth')}
            value={draft.width}
            onChange={(width) =>
              onChange((currentDraft) => ({ ...currentDraft, width }))
            }
          />
          <SortOrderControl
            value={draft.sortOrder}
            max={sortOrderMax}
            onChange={(sortOrder) =>
              onChange((currentDraft) => ({ ...currentDraft, sortOrder }))
            }
          />
          {isImageBlock && (
            <div className="space-y-3 rounded-lg border border-zinc-200 bg-white p-3 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-start gap-2">
                <PhotoIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" aria-hidden="true" />
                <div>
                  <h4 className="text-xs font-semibold text-zinc-900 dark:text-white">
                    {t('imageDisplayTitle')}
                  </h4>
                  <p className="mt-0.5 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                    {t('imageDisplayDescription')}
                  </p>
                </div>
              </div>
              <ImageDisplayControls
                value={draft.styleText ?? ''}
                onChange={(styleText) =>
                  onChange((currentDraft) => ({ ...currentDraft, styleText }))
                }
              />
            </div>
          )}
        </div>
      </EditorSection>

      <EditorSection
        id="block-editor-customization"
        collapsible
        defaultOpen={false}
        title={t('editorSectionCustomization')}
        description={t('blockStylesDescription')}
        icon={PaintBrushIcon}
        summary={
          draft.styleText?.trim()
            ? t('editorSectionConfigured')
            : t('editorCollapsed')
        }
      >
        <SemanticStyleControls
          options={blockStyleOptions}
          value={draft.styleText ?? ''}
          onChange={(styleText) =>
            onChange((currentDraft) => ({ ...currentDraft, styleText }))
          }
        />
      </EditorSection>

      <EditorSection
        id="block-editor-advanced"
        collapsible
        defaultOpen={false}
        title={t('editorSectionAdvanced')}
        description={t('advancedStylesDescription')}
        icon={AdjustmentsHorizontalIcon}
        summary={
          draft.styleText?.trim()
            ? t('editorSectionConfigured')
            : t('editorCollapsed')
        }
      >
        <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
          {t('advancedStylesWarning')}
        </p>
        <label className="block">
          <span className={labelClass}>styleText</span>
          <textarea
            value={draft.styleText ?? ''}
            onChange={(event) =>
              onChange((currentDraft) => ({
                ...currentDraft,
                styleText: event.target.value,
              }))
            }
            rows={2}
            className={fieldClass}
          />
        </label>
      </EditorSection>
    </div>
  );
}
