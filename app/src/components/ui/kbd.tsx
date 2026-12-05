import { cn } from '@/lib/utils/cn';

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        'inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full border border-b-2 border-border bg-card px-[7px] font-mono text-[11px] font-medium leading-none text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}
