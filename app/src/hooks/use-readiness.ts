import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { TFunction } from 'i18next';
import { useMemo } from 'react';
import { apiClient } from '@/api/client';
import type { CapabilityId, CapabilityReadiness } from '@/api/types';
import { useServerStore } from '@/state/server';
import { useUIStore } from '@/state/ui';

export const READINESS_QUERY_KEY = ['readiness'] as const;

/** A capability that can be used now: on disk (it loads on first use) or loading. */
export function isCapabilityUsable(capability: CapabilityReadiness | undefined): boolean {
  return !capability || capability.state === 'ready' || capability.state === 'loading';
}

function sizeText(sizeMb: number | null | undefined) {
  if (!sizeMb) return '';
  return sizeMb >= 1024 ? ` (${(sizeMb / 1024).toFixed(1)} GB)` : ` (${sizeMb} MB)`;
}

/**
 * Why a capability can't be used, in the interface language. Built from the
 * readiness facts; the server's English `reason` keeps the technical detail.
 */
export function readinessReason(capability: CapabilityReadiness, t: TFunction): string {
  const values = {
    capability: t(`readiness.capability.${capability.id}`),
    model: capability.display_name ?? capability.model_name ?? '',
    size: sizeText(capability.size_mb),
  };
  switch (capability.state) {
    case 'not_downloaded':
      return t('readiness.reason.notDownloaded', values);
    case 'downloading':
      return t('readiness.reason.downloading', values);
    case 'loading':
      return t('readiness.reason.loading', values);
    case 'needs_setup':
      return t('readiness.reason.needsSetup', values);
    case 'error':
      return t('readiness.reason.error', values);
    default:
      return capability.reason ?? '';
  }
}

/**
 * Readiness of Speech, Dictation, Transcription and Writing help from
 * GET /system/readiness. Speech follows the model picked in the generate box.
 * Polls every second while something downloads or loads, else every 5 s;
 * model downloads and deletes also invalidate it so changes show at once.
 */
export function useReadiness() {
  const serverUrl = useServerStore((state) => state.serverUrl);
  const speechModel = useUIStore((state) => state.selectedSpeechModel);

  const query = useQuery({
    queryKey: [...READINESS_QUERY_KEY, serverUrl, speechModel],
    queryFn: () => apiClient.getReadiness(speechModel),
    refetchInterval: (q) =>
      q.state.data?.capabilities.some((c) => c.state === 'downloading' || c.state === 'loading')
        ? 1000
        : 5000,
    retry: false,
  });

  const byId = useMemo(() => {
    const map: Partial<Record<CapabilityId, CapabilityReadiness>> = {};
    for (const capability of query.data?.capabilities ?? []) map[capability.id] = capability;
    return map;
  }, [query.data]);

  return {
    ...query,
    capabilities: query.data?.capabilities ?? [],
    get: (id: CapabilityId) => byId[id],
  };
}

/** Download (or retry) the model a capability is missing. */
export function useReadinessDownload() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (capability: CapabilityReadiness) => {
      if (!capability.model_name) throw new Error('Nothing to download');
      return apiClient.triggerModelDownload(capability.model_name);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: READINESS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ['activeTasks'] });
    },
  });
}
