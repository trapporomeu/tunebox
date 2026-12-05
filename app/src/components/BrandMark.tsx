import { cn } from '@/lib/utils/cn';

// The Tunebox wave, drawn in a 1024 grid like the app icon (tauri/assets/brand).
const WAVE_PATH =
  'M300 512 C345 408 361 408 406 512 C451 616 467 616 512 512 C557 408 573 408 618 512 C663 616 679 616 724 512';

/**
 * Tunebox symbol: the coral wave on a soft square tile. Petrol tile on light
 * surfaces, cream tile on dark ones, matching the app icon.
 */
export function BrandSeal({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox="160 160 704 704"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('size-9 shrink-0', className)}
    >
      <rect
        x="160"
        y="160"
        width="704"
        height="704"
        rx="200"
        className="fill-[#1e3437] dark:fill-[#f4f1ea]"
      />
      <path
        d={WAVE_PATH}
        fill="none"
        stroke="#e2643f"
        strokeWidth="78"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Symbol plus the "Tunebox" wordmark in Nunito 900. */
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
