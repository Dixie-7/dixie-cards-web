import {
  EyeIcon,
  EyeSlashIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/shared/i18n/useLanguage';
import { createPortal } from 'react-dom';

interface FloatingEditorWindowProps {
  title: string;
  description: string;
  children: ReactNode;
  avoidSelector?: string | null;
  onClose: () => void;
}

interface Position {
  x: number;
  y: number;
}

interface DragState {
  offsetX: number;
  offsetY: number;
}

const viewportPadding = 16;
const compactViewportPadding = 8;
const defaultWidth = 460;
const hiddenWidth = 120;
const hiddenHeight = 59;
const compactViewportQuery = '(max-width: 639px)';

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getClampedPosition(position: Position, width: number, height: number) {
  const maxX = Math.max(viewportPadding, window.innerWidth - width - viewportPadding);
  const maxY = Math.max(viewportPadding, window.innerHeight - height - viewportPadding);

  return {
    x: clamp(position.x, viewportPadding, maxX),
    y: clamp(position.y, viewportPadding, maxY),
  };
}

function getDefaultPosition(avoidSelector?: string | null) {
  const width = Math.min(
    defaultWidth,
    window.innerWidth - viewportPadding * 2,
  );
  const height = Math.min(720, window.innerHeight - viewportPadding * 2);
  const fallback = getClampedPosition(
    {
      x: window.innerWidth - width - viewportPadding,
      y: 96,
    },
    width,
    height,
  );

  if (!avoidSelector) {
    return fallback;
  }

  const target = document.querySelector(avoidSelector);

  if (!(target instanceof HTMLElement)) {
    return fallback;
  }

  const targetRect = target.getBoundingClientRect();
  const rightAlignedX = window.innerWidth - width - viewportPadding;
  const candidates = [
    {
      x: rightAlignedX,
      y: fallback.y,
    },
    {
      x: rightAlignedX,
      y: viewportPadding,
    },
    {
      x: rightAlignedX,
      y: targetRect.bottom + viewportPadding,
    },
    {
      x: rightAlignedX,
      y: targetRect.top - height - viewportPadding,
    },
    {
      x: rightAlignedX,
      y: window.innerHeight - height - viewportPadding,
    },
  ];

  const firstClearPosition = candidates
    .map((candidate) => getClampedPosition(candidate, width, height))
    .find((candidate) => {
      const candidateRect = {
        left: candidate.x,
        right: candidate.x + width,
        top: candidate.y,
        bottom: candidate.y + height,
      };

      return (
        candidateRect.right < targetRect.left ||
        candidateRect.left > targetRect.right ||
        candidateRect.bottom < targetRect.top ||
        candidateRect.top > targetRect.bottom
      );
    });

  return firstClearPosition ?? fallback;
}

export default function FloatingEditorWindow({
  title,
  description,
  children,
  avoidSelector = null,
  onClose,
}: FloatingEditorWindowProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const visibleSizeRef = useRef({ width: defaultWidth, height: 720 });
  const [position, setPosition] = useState<Position | null>(() =>
    typeof window !== 'undefined' &&
    !window.matchMedia(compactViewportQuery).matches
      ? getDefaultPosition()
      : null,
  );
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [isContentHidden, setIsContentHidden] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [visibleHeight, setVisibleHeight] = useState(() =>
    typeof window === 'undefined'
      ? 720
      : Math.min(720, window.innerHeight - viewportPadding * 2),
  );
  const [isCompactViewport, setIsCompactViewport] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(compactViewportQuery).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(compactViewportQuery);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsCompactViewport(event.matches);
      setIsContentHidden(false);
      setDragState(null);
      setPosition(event.matches ? null : getDefaultPosition(avoidSelector));

      if (!event.matches) {
        setVisibleHeight(
          Math.min(720, window.innerHeight - viewportPadding * 2),
        );
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [avoidSelector]);

  useEffect(() => {
    const panel = panelRef.current;

    if (!panel || isCompactViewport) {
      return;
    }

    const nextHeight = Math.min(
      720,
      window.innerHeight - viewportPadding * 2,
    );

    visibleSizeRef.current = {
      width: Math.min(
        defaultWidth,
        window.innerWidth - viewportPadding * 2,
      ),
      height: nextHeight,
    };
    const animationFrame = window.requestAnimationFrame(() => {
      setPosition(getDefaultPosition(avoidSelector));
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [avoidSelector, isCompactViewport, title]);

  useEffect(() => {
    if (panelRef.current) {
      panelRef.current.inert = isClosing;
    }

    if (contentRef.current) {
      contentRef.current.inert = isContentHidden || isClosing;
    }
  }, [isClosing, isContentHidden]);

  useEffect(() => {
    const handleResize = () => {
      const panel = panelRef.current;

      if (!panel || window.matchMedia(compactViewportQuery).matches) {
        setPosition(null);
        return;
      }

      const panelRect = panel.getBoundingClientRect();
      const panelSize = isContentHidden
        ? visibleSizeRef.current
        : { width: panelRect.width, height: panelRect.height };

      if (!isContentHidden) {
        visibleSizeRef.current = panelSize;
        setVisibleHeight(panelSize.height);
      }

      setPosition((currentPosition) =>
        currentPosition
          ? getClampedPosition(
              currentPosition,
              panelSize.width,
              panelSize.height,
            )
          : getDefaultPosition(avoidSelector),
      );
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, [avoidSelector, isContentHidden]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isCompactViewport || event.button !== 0 || !panelRef.current) {
      return;
    }

    const panelRect = panelRef.current.getBoundingClientRect();

    event.currentTarget.setPointerCapture(event.pointerId);
    setDragState({
      offsetX: event.clientX - panelRect.left,
      offsetY: event.clientY - panelRect.top,
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState || !panelRef.current) {
      return;
    }

    const panelRect = panelRef.current.getBoundingClientRect();
    const nextVisualPosition = getClampedPosition(
      {
        x: event.clientX - dragState.offsetX,
        y: event.clientY - dragState.offsetY,
      },
      panelRect.width,
      panelRect.height,
    );

    setPosition(
      isContentHidden
        ? {
            x:
              nextVisualPosition.x -
              visibleSizeRef.current.width +
              hiddenWidth,
            y: nextVisualPosition.y,
          }
        : nextVisualPosition,
    );
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setDragState(null);
  };

  const handleToggleContent = () => {
    const panelRect = panelRef.current?.getBoundingClientRect();

    if (!isContentHidden && panelRect) {
      visibleSizeRef.current = {
        width: panelRect.width,
        height: panelRect.height,
      };
      setVisibleHeight(panelRect.height);
    } else if (isContentHidden && !isCompactViewport) {
      setPosition((currentPosition) =>
        currentPosition
          ? getClampedPosition(
              currentPosition,
              visibleSizeRef.current.width,
              visibleSizeRef.current.height,
            )
          : currentPosition,
      );
    }

    setIsContentHidden((currentValue) => !currentValue);
  };

  const handleClose = () => {
    if (isClosing) {
      return;
    }

    setDragState(null);
    setIsClosing(true);
  };

  const expandedLeft = isCompactViewport
    ? compactViewportPadding
    : position?.x ?? viewportPadding;
  const expandedWidth = isCompactViewport
    ? typeof window === 'undefined'
      ? defaultWidth
      : window.innerWidth - compactViewportPadding * 2
    : defaultWidth;
  const minimizedPadding = isCompactViewport
    ? compactViewportPadding
    : viewportPadding;
  const minimizedLeft =
    typeof window === 'undefined'
      ? expandedLeft
      : clamp(
          expandedLeft + expandedWidth - hiddenWidth,
          minimizedPadding,
          Math.max(
            minimizedPadding,
            window.innerWidth - hiddenWidth - minimizedPadding,
          ),
        );

  const editor = (
    <motion.aside
      ref={panelRef}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, scale: 0.96, x: 16 }
      }
      animate={
        isClosing
          ? { opacity: 0, scale: 0.96, x: 16 }
          : { opacity: 1, scale: 1, x: 0 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : isClosing
            ? { duration: 0.2, ease: [0.4, 0, 1, 1] }
            : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
      }
      onAnimationComplete={() => {
        if (isClosing) {
          onClose();
        }
      }}
      data-slot="floating-editor"
      className={`fixed z-50 flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white text-left shadow-2xl shadow-zinc-950/20 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/40 ${
        dragState
          ? 'transition-none'
          : 'transition-[left,width,height] duration-300'
      }`}
      style={{
        ...(isCompactViewport
          ? isContentHidden
            ? {
                left: minimizedLeft,
                top: compactViewportPadding,
                width: hiddenWidth,
                height: hiddenHeight,
                maxWidth: `calc(100vw - ${compactViewportPadding * 2}px)`,
              }
            : {
              left: compactViewportPadding,
              top: compactViewportPadding,
              width: `calc(100vw - ${compactViewportPadding * 2}px)`,
              height: `calc(100vh - ${compactViewportPadding * 2}px)`,
              maxWidth: 'none',
              maxHeight: 'none',
            }
          : isContentHidden
            ? {
                left: minimizedLeft,
                top: position?.y ?? 96,
                width: hiddenWidth,
                height: hiddenHeight,
                maxWidth: `calc(100vw - ${viewportPadding * 2}px)`,
              }
            : {
                left: position?.x ?? viewportPadding,
                top: position?.y ?? 96,
                width: defaultWidth,
                height: visibleHeight,
                maxWidth: `calc(100vw - ${viewportPadding * 2}px)`,
                maxHeight: `calc(100vh - ${viewportPadding * 2}px)`,
              }),
        transformOrigin: 'top right',
      }}
      aria-label={title}
      aria-hidden={isClosing}
    >
      <div
        className={`flex items-start justify-between gap-3 border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900 ${
          isCompactViewport
            ? 'cursor-default'
            : 'cursor-grab touch-none active:cursor-grabbing'
        }`}
        onPointerDown={isCompactViewport ? undefined : handlePointerDown}
        onPointerMove={isCompactViewport ? undefined : handlePointerMove}
        onPointerUp={isCompactViewport ? undefined : handlePointerUp}
        onPointerCancel={isCompactViewport ? undefined : handlePointerUp}
      >
        <div className={isContentHidden ? 'sr-only' : undefined}>
          <p className="text-sm font-semibold text-zinc-950 dark:text-white">
            {title}
          </p>
          {!isCompactViewport && (
            <p className="mt-0.5 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
              {description}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={handleToggleContent}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-cyan-300"
            aria-label={isContentHidden ? t('editorShow') : t('editorHide')}
            aria-expanded={!isContentHidden}
            title={isContentHidden ? t('editorShow') : t('editorHide')}
          >
            {isContentHidden ? (
              <EyeIcon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <EyeSlashIcon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={handleClose}
            disabled={isClosing}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 dark:border-zinc-800 dark:text-zinc-300"
            aria-label={t('editorClose')}
            title={t('actionClose')}
          >
            <XMarkIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: isContentHidden ? 0 : 'auto',
          opacity: isContentHidden ? 0 : 1,
        }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                height: {
                  duration: 0.28,
                  delay: isContentHidden ? 0.04 : 0,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: {
                  duration: 0.14,
                  delay: isContentHidden ? 0 : 0.1,
                  ease: 'easeOut',
                },
              }
        }
        className={`min-h-0 overflow-hidden ${
          isContentHidden ? 'pointer-events-none' : 'flex-1'
        }`}
      >
        <div
          ref={contentRef}
          data-slot="floating-editor-content"
          aria-hidden={isContentHidden}
          className="h-full overflow-y-auto p-4"
        >
          {children}
        </div>
      </motion.div>
    </motion.aside>
  );

  return typeof document === 'undefined'
    ? null
    : createPortal(editor, document.body);
}
