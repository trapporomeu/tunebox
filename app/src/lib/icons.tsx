import { IconContext } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

// Tunebox draws every Phosphor icon in the bold weight unless a call site asks otherwise.
const ICON_DEFAULTS = { weight: 'bold' as const, size: '1em' };

export function IconDefaults({ children }: { children: ReactNode }) {
  return <IconContext.Provider value={ICON_DEFAULTS}>{children}</IconContext.Provider>;
}
