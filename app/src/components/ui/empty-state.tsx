import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

/** Empty screen or list: a soft icon tile, a short title, one sentence and at most one action. */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-3 rounded-3xl px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-1 flex size-[72px] items-center justify-center rounded-3xl bg-accent text-primary">
        <Icon className="size-8" strokeWidth={2} aria-hidden="true" />
      </div>
      <h2 className="text-lg leading-6 font-extrabold tracking-tight text-foreground">{title}</h2>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
