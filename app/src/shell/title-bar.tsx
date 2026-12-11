import { getCurrentWindow } from '@tauri-apps/api/window';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Minus, WindowMaximize, WindowRestore, X } from '@/kit/icons';
import { usePlatform } from '@/platform/context';
import { cn } from '@/utils/cn';

const isWindows = typeof navigator !== 'undefined' && navigator.userAgent.includes('Windows');

/**
 * Minimize, maximize and close for Windows, where the app has no system
 * title bar. They sit over the top-right corner of the page.
 */
function WindowControls() {
  const { t } = useTranslation();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    const win = getCurrentWindow();
    let cancelled = false;
    let unlisten: (() => void) | undefined;
    const sync = () => {
      win
        .isMaximized()
        .then((value) => !cancelled && setMaximized(value))
        .catch(() => {});
    };
    sync();
    win
      .onResized(sync)
      .then((stop) => {
        if (cancelled) stop();
        else unlisten = stop;
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      unlisten?.();
    };
  }, []);

  const button =
    'flex h-7 w-10 items-center justify-center rounded-lg text-foreground/80 transition-colors';

  return (
    <div className="fixed top-0 right-0 z-[10000] flex h-8 items-center gap-1.5 pr-2">
      <button
        type="button"
        aria-label={t('window.minimize')}
        title={t('window.minimize')}
        className={cn(button, 'hover:bg-foreground/10')}
        onClick={() => void getCurrentWindow().minimize()}
      >
        <Minus size={18} />
      </button>
      <button
        type="button"
        aria-label={maximized ? t('window.restore') : t('window.maximize')}
        title={maximized ? t('window.restore') : t('window.maximize')}
        className={cn(button, 'hover:bg-foreground/10')}
        onClick={() => void getCurrentWindow().toggleMaximize()}
      >
        {maximized ? <WindowRestore size={18} /> : <WindowMaximize size={18} />}
      </button>
      <button
        type="button"
        aria-label={t('window.close')}
        title={t('window.close')}
        className={cn(button, 'hover:bg-[#c42b1c] hover:text-white')}
        // Goes through the same close flow as the system button did.
        onClick={() => void getCurrentWindow().close()}
      >
        <X size={18} />
      </button>
    </div>
  );
}

/**
 * The strip at the top of the window: drag it to move the window,
 * double-click it to maximize. On Windows it also holds the window buttons.
 *
 * Its height matches TOP_SAFE_AREA_PADDING, so it ends where page headers
 * begin: anything taller would sit over their buttons and turn clicks into
 * window drags. A browser has no window to drag, so the web build renders
 * nothing.
 */
export function TitleBar() {
  const platform = usePlatform();
  if (!platform.metadata.isTauri) return null;

  return (
    <>
      <div
        data-tauri-drag-region
        className={cn('fixed top-0 left-0 right-0 z-[9999]', isWindows ? 'h-8' : 'h-12')}
      />
      {isWindows && <WindowControls />}
    </>
  );
}
