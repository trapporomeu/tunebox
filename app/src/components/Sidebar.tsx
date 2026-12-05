import { Link, useMatchRoute } from '@tanstack/react-router';
import {
  BookOpen,
  Cube as Box,
  Disc,
  FilmStrip as Film,
  type Icon as AppIcon,
  ChatCenteredText as MessageSquare,
  GearSix as Settings,
  SlidersHorizontal,
  Users,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BrandMark } from '@/components/BrandMark';
import { ReadinessStatusButton } from '@/components/Readiness/ReadinessStatusButton';
import { cn } from '@/lib/utils/cn';
import { usePlatform } from '@/platform/PlatformContext';
import type { UpdateStatus } from '@/platform/types';
import { version } from '../../package.json';

interface SidebarProps {
  isMacOS?: boolean;
}

interface NavTab {
  id: string;
  path: string;
  icon: AppIcon;
  labelKey: string;
}

const mainTabs: NavTab[] = [
  { id: 'main', path: '/', icon: MessageSquare, labelKey: 'nav.generate' },
  { id: 'voices', path: '/voices', icon: Users, labelKey: 'nav.voices' },
  { id: 'stories', path: '/stories', icon: BookOpen, labelKey: 'nav.stories' },
  { id: 'dubbing', path: '/dubbing', icon: Film, labelKey: 'nav.dubbing' },
  { id: 'captures', path: '/captures', icon: Disc, labelKey: 'nav.captures' },
  { id: 'effects', path: '/effects', icon: SlidersHorizontal, labelKey: 'nav.effects' },
  { id: 'models', path: '/models', icon: Box, labelKey: 'nav.models' },
];

const settingsTab: NavTab = {
  id: 'settings',
  path: '/settings',
  icon: Settings,
  labelKey: 'nav.settings',
};

/**
 * App navigation. 232 px with labels; below 960 px it collapses to a 72 px
 * icon rail (the width comes from --sidebar-w in index.css).
 */
export function Sidebar({ isMacOS }: SidebarProps) {
  const { t } = useTranslation();
  const platform = usePlatform();

  const [updateStatus, setUpdateStatus] = useState<UpdateStatus>(platform.updater.getStatus());
  useEffect(() => platform.updater.subscribe(setUpdateStatus), [platform.updater]);

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-full w-[var(--sidebar-w)] flex-col border-r border-border bg-sidebar',
        'px-3 pb-4 pt-6 min-[960px]:px-4',
        isMacOS && 'pt-14',
      )}
    >
      <Link
        to="/"
        className="mb-6 flex items-center justify-center rounded-full p-1 min-[960px]:justify-start min-[960px]:px-2.5"
        aria-label="Tunebox"
      >
        <BrandMark className="min-[960px]:hidden" hideName />
        <BrandMark className="hidden min-[960px]:inline-flex" />
      </Link>

      <nav className="flex flex-col gap-0.5">
        {mainTabs.map((tab) => (
          <SidebarItem key={tab.id} tab={tab} />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <SidebarItem tab={settingsTab} />

        {updateStatus.available && (
          <Link
            to="/settings"
            className="hidden rounded-2xl border border-border bg-card p-3 shadow-sm transition-colors hover:border-input min-[960px]:block"
          >
            <span className="block text-[13px] font-extrabold leading-[18px] text-foreground">
              {updateStatus.version
                ? t('nav.updateAvailable', { version: updateStatus.version })
                : t('nav.updateBadge')}
            </span>
            <span className="mt-1 block text-xs font-bold text-primary underline underline-offset-4">
              {t('nav.updateAction')}
            </span>
          </Link>
        )}
        {updateStatus.available && (
          <Link
            to="/settings"
            className="mx-auto rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-primary min-[960px]:hidden"
          >
            {t('nav.updateBadge')}
          </Link>
        )}

        <div className="flex items-center justify-center gap-1 min-[960px]:justify-between min-[960px]:pl-2.5">
          <span className="hidden font-mono text-[11px] text-muted-foreground min-[960px]:inline">
            v{version}
          </span>
          <ReadinessStatusButton />
        </div>
      </div>
    </aside>
  );
}

function SidebarItem({ tab }: { tab: NavTab }) {
  const { t } = useTranslation();
  const matchRoute = useMatchRoute();
  const Icon = tab.icon;
  const label = t(tab.labelKey);
  const isActive =
    tab.path === '/'
      ? !!matchRoute({ to: '/', fuzzy: false })
      : !!matchRoute({ to: tab.path, fuzzy: true });

  return (
    <Link
      to={tab.path}
      data-active={isActive}
      aria-current={isActive ? 'page' : undefined}
      title={label}
      className={cn(
        'group flex h-12 items-center justify-center gap-3 rounded-full text-sm font-semibold transition-colors',
        'min-[960px]:h-10 min-[960px]:justify-start min-[960px]:px-3.5',
        'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
        'data-[active=true]:bg-accent data-[active=true]:font-extrabold data-[active=true]:text-accent-foreground',
      )}
    >
      <Icon className="size-5 shrink-0 group-data-[active=true]:text-primary" aria-hidden="true" />
      <span className="hidden truncate min-[960px]:inline">{label}</span>
      <span className="sr-only min-[960px]:hidden">{label}</span>
    </Link>
  );
}
