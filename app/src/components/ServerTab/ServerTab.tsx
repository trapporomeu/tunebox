import { Link, Outlet, useMatchRoute, useRouter } from '@tanstack/react-router';
import { MagnifyingGlass as Search, X } from '@phosphor-icons/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { collectRouteEntries, type RouteLike } from '@/components/CommandPalette/routeEntries';
import { BOTTOM_SAFE_AREA_PADDING } from '@/lib/constants/ui';
import { cn } from '@/lib/utils/cn';
import { rankItems } from '@/lib/utils/fuzzy';
import { usePlatform } from '@/platform/PlatformContext';
import { usePlayerStore } from '@/stores/playerStore';
import { filterSettingsDom } from './settingsSearch';

interface SettingsTab {
  labelKey?: string;
  label?: string;
  path:
    | '/settings'
    | '/settings/generation'
    | '/settings/captures'
    | '/settings/mcp'
    | '/settings/gpu'
    | '/settings/logs'
    | '/settings/changelog'
    | '/settings/about';
  tauriOnly?: boolean;
}

const tabs: SettingsTab[] = [
  { labelKey: 'settings.tabs.general', path: '/settings' },
  { labelKey: 'settings.tabs.generation', path: '/settings/generation' },
  { labelKey: 'settings.tabs.captures', path: '/settings/captures' },
  { labelKey: 'settings.tabs.mcp', path: '/settings/mcp' },
  { labelKey: 'settings.tabs.gpu', path: '/settings/gpu', tauriOnly: true },
  { labelKey: 'settings.tabs.logs', path: '/settings/logs', tauriOnly: true },
  { labelKey: 'settings.tabs.changelog', path: '/settings/changelog' },
  { labelKey: 'settings.tabs.about', path: '/settings/about' },
];

export function SettingsLayout() {
  const { t } = useTranslation();
  const platform = usePlatform();
  const router = useRouter();
  const isPlayerVisible = !!usePlayerStore((state) => state.audioUrl);
  const matchRoute = useMatchRoute();
  const contentRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [matchCount, setMatchCount] = useState(0);
  const searching = query.trim().length > 0;
  const noMatches = searching && matchCount === 0;

  // Filter whatever the current page renders, now and as it changes.
  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    let frame = 0;
    const apply = () => setMatchCount(filterSettingsDom(root, query));
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };
    apply();
    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, subtree: true, characterData: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [query]);

  // Other settings sections that match, offered when this page has nothing.
  const suggestions = useMemo(() => {
    if (!searching) return [];
    const entries = collectRouteEntries(Object.values(router.routesById) as unknown as RouteLike[])
      .filter((entry) => entry.path.startsWith('/settings'))
      .filter((entry) => platform.metadata.isTauri || !entry.tauriOnly)
      .map((entry) => ({
        entry,
        label: entry.labelKey ? t(entry.labelKey) : entry.fallbackLabel,
        keywords: entry.keywords,
      }));
    return rankItems(query, entries);
  }, [query, searching, router, platform.metadata.isTauri, t]);

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex items-center justify-between gap-4 pb-5 shrink-0">
        <nav className="flex gap-1 rounded-full bg-muted p-1">
          {tabs.map((tab) => {
            if (tab.tauriOnly && !platform.metadata.isTauri) return null;

            const isActive =
              tab.path === '/settings'
                ? matchRoute({ to: tab.path, fuzzy: false })
                : matchRoute({ to: tab.path });

            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-bold transition-colors',
                  isActive
                    ? 'bg-card text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tab.label ?? (tab.labelKey ? t(tab.labelKey) : '')}
              </Link>
            );
          })}
        </nav>

        <div className="relative w-56 shrink-0">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && query) {
                event.preventDefault();
                event.stopPropagation();
                setQuery('');
              }
            }}
            placeholder={t('settings.search.placeholder')}
            aria-label={t('settings.search.label')}
            autoComplete="off"
            spellCheck={false}
            className="h-10 w-full rounded-full border border-input bg-background pl-8 pr-8 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('settings.search.clear')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <div
        className={cn(
          'flex-1 overflow-y-auto pt-6 pb-6 px-2 -mx-2',
          isPlayerVisible && BOTTOM_SAFE_AREA_PADDING,
        )}
      >
        <div ref={contentRef} className={cn(noMatches && 'hidden')}>
          <Outlet />
        </div>
        {noMatches && (
          <div className="max-w-md py-10 text-sm" role="status">
            <p className="text-muted-foreground">
              {t('settings.search.noMatches', { query: query.trim() })}
            </p>
            {suggestions.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  {t('settings.search.otherSections')}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {suggestions.map(({ entry, label }) => (
                    <li key={entry.path}>
                      <Link
                        to={entry.path as '/settings'}
                        className="inline-flex rounded-full border px-3 py-1.5 hover:bg-muted"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
