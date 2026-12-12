import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useId, useState, type ComponentType, type ReactNode, type SVGProps } from 'react';

interface EditorSectionProps {
  children: ReactNode;
  collapsible?: boolean;
  defaultOpen?: boolean;
  description?: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  id: string;
  summary?: ReactNode;
  title: string;
}

export default function EditorSection({
  children,
  collapsible = false,
  defaultOpen = true,
  description,
  icon: Icon,
  id,
  summary,
  title,
}: EditorSectionProps) {
  const generatedId = useId().replace(/:/g, '');
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = `${id}-${generatedId}-content`;
  const headerContent = (
    <>
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-100 bg-cyan-50 text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-zinc-950 dark:text-white">
          {title}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs leading-5 text-zinc-500 dark:text-zinc-400">
            {description}
          </span>
        )}
        {collapsible && !isOpen && summary && (
          <span className="mt-1 block text-xs font-medium text-cyan-700 dark:text-cyan-300">
            {summary}
          </span>
        )}
      </span>
    </>
  );

  return (
    <section className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
      {collapsible ? (
        <button
          type="button"
          className="flex w-full items-start gap-3 text-left outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-cyan-500/40"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={() => setIsOpen((currentValue) => !currentValue)}
        >
          {headerContent}
          <ChevronDownIcon
            className={`mt-2 h-4 w-4 shrink-0 text-zinc-500 transition-transform dark:text-zinc-400 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      ) : (
        <div className="flex items-start gap-3">{headerContent}</div>
      )}

      <div
        id={contentId}
        className="mt-4"
        hidden={collapsible && !isOpen}
      >
        {children}
      </div>
    </section>
  );
}

