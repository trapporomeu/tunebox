import { cn } from '@/lib/utils/cn';

const BAR_HEIGHTS = [4, 10, 17, 10, 5];

/**
 * Tunebox seal: a round primary badge with five sound-wave bars.
 * Stands in for the logo until a drawn one exists (design system § Marca).
 */
export function BrandSeal({ className, label }: { className?: string; label?: string }) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[58%]" fill="currentColor" aria-hidden="true">
        {BAR_HEIGHTS.map((h, i) => (
          <rect key={i} x={2.5 + i * 4.1} y={12 - h / 2} width={2.6} height={h} rx={1.3} />
        ))}
      </svg>
    </span>
  );
}

/** Seal plus the "Tunebox" wordmark in Nunito 900. */
export function BrandMark({
  className,
  sealClassName,
  hideName = false,
}: {
  className?: string;
  sealClassName?: string;
  hideName?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <BrandSeal className={sealClassName} label={hideName ? 'Tunebox' : undefined} />
      {!hideName && (
        <span className="text-lg font-black leading-none tracking-tight text-foreground">
          Tunebox
        </span>
      )}
    </span>
  );
}
