import { cn } from '@/lib/utils/cn';

// Background at 18% of a chart colour, text in the full colour: stable per voice.
const TONES = [
  'bg-chart-1/18 text-chart-1',
  'bg-chart-2/18 text-chart-2',
  'bg-chart-3/18 text-chart-3',
  'bg-chart-4/18 text-chart-4',
  'bg-chart-5/18 text-chart-5',
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function voiceInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

/** Round avatar with up to two initials, coloured by a stable hash of the voice id. */
export function VoiceAvatar({
  name,
  seed,
  className,
}: {
  name: string;
  /** Stable key for the colour (the profile id); falls back to the name. */
  seed?: string;
  className?: string;
}) {
  const tone = TONES[hashString(seed ?? name) % TONES.length];
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-black tracking-tight',
        tone,
        className,
      )}
    >
      {voiceInitials(name)}
    </span>
  );
}
