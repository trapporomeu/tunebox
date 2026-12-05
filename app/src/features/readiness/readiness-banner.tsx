import {
  WarningCircle as AlertCircle,
  DownloadSimple as Download,
  CircleNotch as Loader2,
  ArrowClockwise as RotateCw,
} from '@phosphor-icons/react';
import { Link, useMatchRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import type { CapabilityId, CapabilityReadiness } from '@/api/types';
import {
  isCapabilityUsable,
  readinessReason,
  useReadiness,
  useReadinessDownload,
} from '@/hooks/use-readiness';
import { useServerHealth } from '@/hooks/use-server';
import { useCaptureSettings } from '@/hooks/use-settings';
import { Button } from '@/kit/button';
import { Progress } from '@/kit/progress';
import { cn } from '@/utils/cn';

function CapabilityBanner({ capability }: { capability: CapabilityReadiness }) {
  const { t } = useTranslation();
  const download = useReadinessDownload();
  const isError = capability.state === 'error';
  const isDownloading = capability.state === 'downloading' || download.isPending;
  const progress = capability.progress ?? null;

  return (
    <output
      className={cn(
        'mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border px-4 py-2.5 text-sm',
        isError ? 'border-destructive/40 bg-destructive/5' : 'border-warning/30 bg-warning-soft',
      )}
    >
      {isDownloading ? (
        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" />
      ) : (
        <AlertCircle
          className={cn('h-4 w-4 shrink-0', isError ? 'text-destructive' : 'text-warning')}
        />
      )}
      <span className="min-w-0 flex-1" title={capability.reason ?? undefined}>
        {isDownloading
          ? t('readiness.banner.downloading', {
              capability: t(`readiness.capability.${capability.id}`),
              model: capability.display_name,
            })
          : readinessReason(capability, t)}
      </span>
      {isDownloading ? (
        <div className="flex items-center gap-2">
          <Progress value={progress ?? 0} className="h-1.5 w-32" />
          <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">
            {progress != null ? `${Math.round(progress)}%` : ''}
          </span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {(capability.fix === 'download' || capability.fix === 'retry') && (
            <Button size="sm" onClick={() => download.mutate(capability)}>
              {capability.fix === 'retry' ? (
                <RotateCw className="mr-1.5 h-3.5 w-3.5" />
              ) : (
                <Download className="mr-1.5 h-3.5 w-3.5" />
              )}
              {capability.fix === 'retry'
                ? t('readiness.actions.retry')
                : t('readiness.actions.download')}
            </Button>
          )}
          <Button size="sm" variant="outline" asChild>
            <Link to="/models">{t('readiness.actions.chooseAnother')}</Link>
          </Button>
        </div>
      )}
      {download.isError && (
        <span className="w-full text-xs text-destructive">{(download.error as Error).message}</span>
      )}
    </output>
  );
}

/**
 * Top-of-page banner for the capabilities a page needs. Shows one row per
 * capability that can't be used yet, turns into inline progress while its
 * model downloads, and disappears once it is ready.
 */
export function ReadinessBanner({ capabilities }: { capabilities: CapabilityId[] }) {
  const { isError: serverDown } = useServerHealth();
  const readiness = useReadiness();
  if (serverDown || !readiness.data) return null;

  const seen = new Set<string>();
  const blocked = capabilities
    .map((id) => readiness.get(id))
    .filter((c): c is CapabilityReadiness => !!c && !isCapabilityUsable(c))
    .filter((c) => {
      const key = c.model_name ?? c.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  if (!blocked.length) return null;
  return (
    <div className="pt-4">
      {blocked.map((capability) => (
        <CapabilityBanner key={capability.id} capability={capability} />
      ))}
    </div>
  );
}

/** The banner for whatever the current page needs. */
export function PageReadinessBanner() {
  const matchRoute = useMatchRoute();
  const { settings } = useCaptureSettings();

  if (matchRoute({ to: '/', fuzzy: false }) || matchRoute({ to: '/stories', fuzzy: true })) {
    return <ReadinessBanner capabilities={['speech']} />;
  }
  if (matchRoute({ to: '/captures', fuzzy: true })) {
    const autoRefine = settings?.auto_refine ?? true;
    return (
      <ReadinessBanner capabilities={autoRefine ? ['dictation', 'writing_help'] : ['dictation']} />
    );
  }
  return null;
}
