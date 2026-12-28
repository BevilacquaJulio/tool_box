import { PushPin } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import type { ToolDefinition } from '../config/tools';

type ToolCardProps = {
  tool: ToolDefinition;
  pinned?: boolean;
  onTogglePin?: (toolId: string) => void;
  compact?: boolean;
};

export function ToolCard({ tool, pinned, onTogglePin, compact = false }: ToolCardProps) {
  const Icon = tool.icon;
  return (
    <article
      className={`catalog-tool group relative ${compact ? 'is-compact' : 'studio-panel h-full'}`}
    >
      <Link
        to={tool.path}
        className="focus-ring flex h-full gap-3.5 rounded-2xl p-4 pr-12 sm:p-5 sm:pr-12"
      >
        <span className="catalog-icon grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Icon size={21} weight="duotone" aria-hidden="true" />
        </span>
        <div className="min-w-0 self-center">
          <h2 className="text-[15px] font-bold tracking-tight group-hover:text-[var(--accent)]">
            {tool.title}
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-muted)]">
            {tool.shortDescription}
          </p>
        </div>
      </Link>
      {onTogglePin && (
        <button
          type="button"
          aria-pressed={!!pinned}
          aria-label={`${pinned ? 'Desafixar' : 'Fixar'} ${tool.title}`}
          title={pinned ? 'Desafixar' : 'Fixar'}
          onClick={() => onTogglePin(tool.id)}
          className="focus-ring absolute top-3 right-2 grid size-9 cursor-pointer place-items-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] aria-pressed:text-[var(--accent)]"
        >
          <PushPin size={16} weight={pinned ? 'fill' : 'regular'} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}
