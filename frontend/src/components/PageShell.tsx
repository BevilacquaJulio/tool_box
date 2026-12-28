import type { ReactNode } from 'react';
import { CheckCircle, Info, WarningCircle, SquaresFour, type Icon } from '@phosphor-icons/react';
import { useLocation } from 'react-router-dom';
import { tools } from '../config/tools';

type ToolSandboxProps = {
  children: ReactNode;
  className?: string;
};

/** Container da área de trabalho da ferramenta. */
export function ToolSandbox({ children, className = '' }: ToolSandboxProps) {
  return <div className={`w-full min-w-0 ${className}`}>{children}</div>;
}

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className = '' }: PageShellProps) {
  return (
    <div className={`mx-auto flex w-full max-w-[1280px] min-w-0 flex-col gap-5 ${className}`}>
      {children}
    </div>
  );
}

type StudioPanelProps = {
  title?: string;
  subtitle?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

/** Módulo visual padronizado para painéis de entrada, configuração e resultado. */
export function StudioPanel({
  title,
  subtitle,
  badge,
  actions,
  children,
  className = '',
  bodyClassName = '',
}: StudioPanelProps) {
  const hasHeader = Boolean(title || subtitle || badge || actions);

  return (
    <section className={`studio-panel min-w-0 overflow-visible ${className}`}>
      {hasHeader && (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            {title && (
              <h2 className="text-sm font-semibold tracking-tight text-[var(--ink)]">{title}</h2>
            )}
            {badge}
            {subtitle && (
              <span className="hidden truncate text-xs text-[var(--ink-muted)] sm:inline">
                {subtitle}
              </span>
            )}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      <div className={`p-4 sm:p-6 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function ToolResult(props: StudioPanelProps) {
  return (
    <div className="tool-result min-w-0 lg:sticky lg:top-[calc(var(--topbar-height)+1.25rem)] lg:self-start">
      <StudioPanel {...props} />
    </div>
  );
}

type StudioAlertProps = {
  variant?: 'error' | 'success' | 'info' | 'warning';
  title?: string;
  children: ReactNode;
};

export function StudioAlert({ variant = 'info', title, children }: StudioAlertProps) {
  const styles = {
    error:
      'border-red-500/35 bg-red-500/8 text-red-900 dark:border-red-400/30 dark:bg-red-950/35 dark:text-red-200',
    success:
      'border-emerald-500/35 bg-emerald-500/8 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-950/35 dark:text-emerald-200',
    warning:
      'border-amber-500/40 bg-amber-500/10 text-amber-950 dark:border-amber-400/30 dark:bg-amber-950/35 dark:text-amber-200',
    info: 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)]',
  };

  const Icon =
    variant === 'error' || variant === 'warning'
      ? WarningCircle
      : variant === 'success'
        ? CheckCircle
        : Info;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm leading-relaxed ${styles[variant]}`}
    >
      <Icon size={18} weight="duotone" className="mt-0.5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold">{title}</p>}
        <div className={title ? 'mt-0.5 text-xs opacity-90' : ''}>{children}</div>
      </div>
    </div>
  );
}

type ToolHeadingProps = {
  title: string;
  icon?: Icon;
  children?: ReactNode;
};

export function ToolHeading({ title, icon: Icon = SquaresFour, children }: ToolHeadingProps) {
  return (
    <header className="tool-heading text-center">
      <div className="tool-mark" aria-hidden="true">
        <span>
          <Icon size={27} weight="duotone" />
        </span>
      </div>
      <h1 className="mt-4 text-[1.7rem] font-bold leading-tight tracking-[-0.045em] text-[var(--ink)] sm:text-4xl">
        {title}
      </h1>
      {children}
    </header>
  );
}

export function ToolPageLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const tool = tools.find((item) => item.path === pathname.replace(/\/$/, ''));
  return (
    <PageShell className="tool-page">
      <ToolHeading icon={tool?.icon} title={tool?.title ?? 'Ferramentas'} />
      <ToolSandbox>{children}</ToolSandbox>
    </PageShell>
  );
}
