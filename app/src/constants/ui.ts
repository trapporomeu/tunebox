/**
 * UI layout constants for safe area padding
 */

const isWindows = typeof navigator !== 'undefined' && navigator.userAgent.includes('Windows');

/**
 * Top safe area padding - height of the drag region bar
 * On macOS this accounts for the overlay titlebar (48px). On Windows the app
 * draws its own window buttons in a 32px strip (shell/title-bar.tsx).
 */
export const TOP_SAFE_AREA_PADDING = isWindows ? 'pt-8' : 'pt-12';

/**
 * Bottom safe area padding - height of the audio player
 * Corresponds to Tailwind's pb-32 (8rem / 128px)
 */
export const BOTTOM_SAFE_AREA_PADDING = 'pb-32';
