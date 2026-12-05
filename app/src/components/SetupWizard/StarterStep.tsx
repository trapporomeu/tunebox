import {
  WarningCircle as AlertCircle,
  CheckCircle as CheckCircle2,
  CircleNotch as Loader2,
} from '@phosphor-icons/react';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ModelLicenceBadge } from '@/components/ModelLicenceBadge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import type { SetupCheck, SetupTier, SetupTierId } from '@/lib/api/types';
import { cn } from '@/lib/utils/cn';
import { formatBytes, formatDuration, formatMegabytes } from './format';
import type { StarterDownloadState } from './useStarterDownload';

interface StarterStepProps {
  check: SetupCheck | undefined;
  selected: SetupTierId | null;
  onSelect: (tier: SetupTierId) => void;
  download: StarterDownloadState;
  onCancel: () => void;
  onRetry: () => void;
  onChangeFolder: () => void;
  onOpenLogs: () => void;
}

export function StarterStep({
  check,
  selected,
  onSelect,
  download,
  onCancel,
  onRetry,
  onChangeFolder,
  onOpenLogs,
}: StarterStepProps) {
  const { t } = useTranslation();
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (download.phase !== 'idle') statusRef.current?.scrollIntoView({ block: 'nearest' });
  }, [download.phase]);

  if (!check) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" />
        {t('setup.check.running')}
      </div>
    );
  }

  const busy = download.phase === 'downloading';
  const nothingUsable = check.tiers.every((tier) => tier.disabled_reason !== null);

  return (
    <div className="space-y-4">
      <div className="grid gap-3">
        {check.tiers.map((tier) => (
          <TierCard
            key={tier.id}
            tier={tier}
            freeMb={check.disk_free_mb}
            recommended={tier.id === check.recommended_tier}
            selected={tier.id === selected}
            locked={busy}
            onSelect={() => onSelect(tier.id)}
          />
        ))}
      </div>

      {nothingUsable && !check.online && (
        <p className="text-sm text-muted-foreground">{t('setup.starter.offlineNothing')}</p>
      )}

      <div ref={statusRef} className="scroll-mb-4">
        {download.phase === 'downloading' && (
          <div className="space-y-2 rounded-xl border border-border/60 p-4">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="font-medium">
                {download.currentModel
                  ? t('setup.starter.downloading', { name: download.currentModel })
                  : t('setup.starter.connecting')}
              </span>
              <Button variant="ghost" size="sm" onClick={onCancel}>
                {t('setup.actions.cancel')}
              </Button>
            </div>
            <Progress
              value={download.bytesTotal ? (download.bytesDone / download.bytesTotal) * 100 : 0}
              className="h-2"
            />
            <div className="flex flex-wrap gap-x-3 text-xs text-muted-foreground tabular-nums">
              <span>
                {t('setup.starter.progress', {
                  percent: download.bytesTotal
                    ? Math.floor((download.bytesDone / download.bytesTotal) * 100)
                    : 0,
                  done: formatBytes(download.bytesDone),
                  total: formatBytes(download.bytesTotal),
                })}
              </span>
              {download.speed !== null && (
                <span>{t('setup.starter.speed', { speed: formatBytes(download.speed) })}</span>
              )}
              {download.eta !== null && (
                <span>{t('setup.starter.eta', { eta: formatDuration(download.eta) })}</span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {t('setup.starter.continueWhileDownloading')}
            </p>
          </div>
        )}

        {download.phase === 'done' && (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            {t('setup.starter.downloadDone')}
          </p>
        )}

        {download.phase === 'error' && (
          <div className="space-y-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4">
            <div className="flex items-start gap-2 text-sm">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div className="min-w-0">
                <p className="font-medium text-destructive">{t('setup.starter.downloadFailed')}</p>
                <p className="break-words text-muted-foreground">{download.error}</p>
              </div>
            </div>
            <p className="break-all text-xs text-muted-foreground">
              {t('setup.starter.folderHint', { path: check.cache_dir })}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={onRetry}>
                {t('setup.actions.retry')}
              </Button>
              <Button size="sm" variant="outline" onClick={onChangeFolder}>
                {t('setup.actions.changeFolder')}
              </Button>
              <Button size="sm" variant="outline" onClick={onOpenLogs}>
                {t('setup.actions.openLogs')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TierCard({
  tier,
  freeMb,
  recommended,
  selected,
  locked,
  onSelect,
}: {
  tier: SetupTier;
  freeMb: number | null;
  recommended: boolean;
  selected: boolean;
  locked: boolean;
  onSelect: () => void;
}) {
  const { t } = useTranslation();
  const disabled = tier.disabled_reason !== null;

  let note: string;
  if (tier.disabled_reason === 'disk') {
    note = t('setup.starter.needsDisk', {
      needed: formatMegabytes(tier.remaining_mb),
      free: formatMegabytes(freeMb ?? 0),
    });
  } else if (tier.disabled_reason === 'offline') {
    note = t('setup.starter.needsNetwork');
  } else if (tier.disabled_reason === 'unavailable') {
    note = tier.unavailable_reason ?? t('setup.starter.unavailable');
  } else if (tier.ready) {
    note = t('setup.starter.alreadyDownloaded');
  } else {
    note = t('setup.starter.totalDownload', { size: formatMegabytes(tier.remaining_mb) });
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled || (locked && !selected)}
      onClick={onSelect}
      className={cn(
        'w-full rounded-xl border p-4 text-left transition-colors',
        selected
          ? 'border-primary bg-primary/5 shadow-[0_0_0_1px_hsl(var(--primary)/0.4)]'
          : 'border-border/60 hover:bg-muted/40',
        (disabled || (locked && !selected)) && 'cursor-not-allowed opacity-50 hover:bg-transparent',
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            'mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
            selected ? 'border-primary' : 'border-muted-foreground/40',
          )}
        >
          {selected && <span className="h-2 w-2 rounded-full bg-primary" />}
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{t(`setup.starter.tiers.${tier.id}.name`)}</span>
            {recommended && (
              <Badge className="h-5 rounded-full border-primary/40 bg-primary/10 px-2 text-[11px] font-medium text-primary hover:bg-primary/10">
                {t('setup.starter.recommended')}
              </Badge>
            )}
            <span className="ml-auto text-xs text-muted-foreground tabular-nums">{note}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {t(`setup.starter.tiers.${tier.id}.summary`)}
          </p>
          <ul className="space-y-1">
            {tier.models.map((model) => (
              <li key={model.model_name} className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-foreground/90">{model.display_name}</span>
                <span className="text-muted-foreground tabular-nums">
                  {formatMegabytes(model.size_mb)}
                </span>
                <ModelLicenceBadge
                  licence={model.licence ?? undefined}
                  commercialUse={model.commercial_use ?? undefined}
                />
                <Badge
                  variant="outline"
                  className={cn(
                    'h-4 rounded-full px-1.5 py-0 text-[10px] font-medium',
                    model.commercial_use === false
                      ? 'border-warning/40 bg-warning-soft text-warning'
                      : 'border-primary/30 text-primary',
                  )}
                >
                  {model.commercial_use === false
                    ? t('setup.starter.nonCommercial')
                    : t('setup.starter.commercialOk')}
                </Badge>
                {model.downloaded && <CheckCircle2 className="h-3 w-3 text-primary" />}
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            {t('setup.starter.voice', { name: tier.voice.name })}
          </p>
        </div>
      </div>
    </button>
  );
}
