import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { apiClient } from '@/api/client';
import type { VoiceProfileResponse } from '@/api/types';
import { BOTTOM_SAFE_AREA_PADDING } from '@/constants/ui';
import { ProfileForm } from '@/features/voices/profile/profile-form';
import { useProfiles } from '@/hooks/use-profiles';
import { Button } from '@/kit/button';
import { Microphone, Plus, MagnifyingGlass as Search, Sparkle as Sparkles } from '@/kit/icons';
import { Input } from '@/kit/input';
import { MultiSelect } from '@/kit/multi-select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/kit/table';
import { VoiceAvatar } from '@/kit/voice-avatar';
import { usePlayerStore } from '@/state/player';
import { useServerStore } from '@/state/server';
import { useUIStore } from '@/state/ui';
import { cn } from '@/utils/cn';
import { VoiceInspector } from './voice-inspector';

export function VoicesTab() {
  const { t } = useTranslation();
  const { data: profiles, isLoading } = useProfiles();
  const queryClient = useQueryClient();
  const setDialogOpen = useUIStore((state) => state.setProfileDialogOpen);
  const selectedVoiceId = useUIStore((state) => state.selectedVoiceId);
  const setSelectedVoiceId = useUIStore((state) => state.setSelectedVoiceId);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioUrl = usePlayerStore((state) => state.audioUrl);
  const isPlayerVisible = !!audioUrl;
  const [search, setSearch] = useState('');

  const filteredProfiles = useMemo(() => {
    if (!profiles) return [];
    if (!search.trim()) return profiles;
    const q = search.toLowerCase();
    return profiles.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q),
    );
  }, [profiles, search]);

  // Auto-select first profile if none selected
  useEffect(() => {
    if (!selectedVoiceId && profiles && profiles.length > 0) {
      setSelectedVoiceId(profiles[0].id);
    }
    // Clear selection if selected profile was deleted
    if (selectedVoiceId && profiles && !profiles.find((p) => p.id === selectedVoiceId)) {
      setSelectedVoiceId(profiles.length > 0 ? profiles[0].id : null);
    }
  }, [profiles, selectedVoiceId, setSelectedVoiceId]);

  // Get channel assignments for each profile
  const { data: channelAssignments } = useQuery({
    queryKey: ['profile-channels'],
    queryFn: async () => {
      if (!profiles) return {};
      const assignments: Record<string, string[]> = {};
      for (const profile of profiles) {
        try {
          const result = await apiClient.getProfileChannels(profile.id);
          assignments[profile.id] = result.channel_ids;
        } catch {
          assignments[profile.id] = [];
        }
      }
      return assignments;
    },
    enabled: !!profiles,
  });

  // Get all channels
  const { data: channels } = useQuery({
    queryKey: ['channels'],
    queryFn: () => apiClient.listChannels(),
  });

  const handleChannelChange = async (profileId: string, channelIds: string[]) => {
    try {
      await apiClient.setProfileChannels(profileId, channelIds);
      queryClient.invalidateQueries({ queryKey: ['profile-channels'] });
    } catch (error) {
      console.error('Failed to update channels:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">{t('voicesTab.loading')}</div>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-0 overflow-hidden -mx-8">
      {/* Left: Table */}
      <div className="flex-1 min-w-0 flex flex-col relative overflow-hidden">
        {/* Scroll Mask */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />

        {/* Fixed Header */}
        <div className="absolute top-0 left-0 right-0 z-20 pl-8 pr-8">
          <div className="flex items-center gap-3 mb-6">
            <h1 className="text-[26px] leading-8 font-extrabold tracking-tight">
              {t('voicesTab.title')}
            </h1>
            <div className="flex-1" />
            <div className="relative w-[240px]">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder={t('voicesTab.searchPlaceholder')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-10 pl-8 text-sm rounded-full focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              {t('voicesTab.newVoice')}
            </Button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollRef}
          className={cn(
            '@container flex-1 overflow-y-auto overflow-x-hidden pt-16 relative z-0',
            isPlayerVisible && BOTTOM_SAFE_AREA_PADDING,
          )}
        >
          <Table className="table-fixed min-w-[520px] [&_td:first-child]:pl-8 [&_th:first-child]:pl-8 [&_td:not(:first-child)]:px-3 [&_th:not(:first-child)]:px-3">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[28%]">{t('voicesTab.columns.name')}</TableHead>
                <TableHead className="w-[11%]">{t('voicesTab.columns.language')}</TableHead>
                <TableHead className="w-[13%]">{t('voicesTab.columns.generations')}</TableHead>
                <TableHead className="hidden w-[14%] @[44rem]:table-cell">{t('voicesTab.columns.samples')}</TableHead>
                <TableHead className="hidden w-[11%] @[44rem]:table-cell">{t('voicesTab.columns.effects')}</TableHead>
                <TableHead className="w-[23%]">{t('voicesTab.columns.channels')}</TableHead>
                <TableHead className="w-6"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfiles.map((profile) => (
                <VoiceRow
                  key={profile.id}
                  profile={profile}
                  isSelected={selectedVoiceId === profile.id}
                  onSelect={() => setSelectedVoiceId(profile.id)}
                  channelIds={channelAssignments?.[profile.id] || []}
                  channels={channels || []}
                  onChannelChange={(channelIds) => handleChannelChange(profile.id, channelIds)}
                />
              ))}
            </TableBody>
          </Table>
          {filteredProfiles.length === 0 && (
            <div className="flex flex-col items-center gap-3 px-8 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-muted">
                <Microphone className="size-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                {search.trim() ? t('voicesTab.noMatch') : t('voicesTab.empty')}
              </p>
              {!search.trim() && (
                <Button onClick={() => setDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  {t('voicesTab.newVoice')}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Inspector */}
      {selectedVoiceId && (
        <div className="w-[340px] shrink-0 border-l border-t rounded-tl-3xl bg-muted/30">
          <VoiceInspector key={selectedVoiceId} profileId={selectedVoiceId} />
        </div>
      )}

      <ProfileForm />
    </div>
  );
}

interface VoiceRowProps {
  profile: VoiceProfileResponse;
  isSelected: boolean;
  onSelect: () => void;
  channelIds: string[];
  channels: Array<{ id: string; name: string; is_default: boolean }>;
  onChannelChange: (channelIds: string[]) => void;
}

function VoiceRow({
  profile,
  isSelected,
  onSelect,
  channelIds,
  channels,
  onChannelChange,
}: VoiceRowProps) {
  const { t } = useTranslation();
  const serverUrl = useServerStore((state) => state.serverUrl);
  const [avatarError, setAvatarError] = useState(false);
  const avatarUrl = profile.avatar_path ? `${serverUrl}/profiles/${profile.id}/avatar` : null;

  const enabledEffects = profile.effects_chain?.filter((e) => e.enabled) ?? [];
  const effectsSummary = enabledEffects.map((e) => e.type).join(' → ');

  return (
    <TableRow
      className={cn(
        'cursor-pointer',
        isSelected ? 'bg-accent/60 hover:bg-accent/60' : 'hover:bg-muted/50',
      )}
      onClick={onSelect}
    >
      <TableCell>
        <div className="flex w-full min-w-0 items-center gap-3">
          {avatarUrl && !avatarError ? (
            <img
              src={avatarUrl}
              alt={t('voicesTab.avatarAlt', { name: profile.name })}
              className="size-9 shrink-0 rounded-full object-cover"
              onError={() => setAvatarError(true)}
            />
          ) : (
            <VoiceAvatar name={profile.name} seed={profile.id} className="size-9 text-xs" />
          )}
          <div className="min-w-0">
            <div className="font-extrabold truncate">{profile.name}</div>
            {profile.description && (
              <div className="text-sm text-muted-foreground truncate">{profile.description}</div>
            )}
          </div>
        </div>
      </TableCell>
      <TableCell className="font-mono text-xs uppercase">{profile.language}</TableCell>
      <TableCell className="font-mono tabular-nums">{profile.generation_count}</TableCell>
      <TableCell className="hidden font-mono tabular-nums @[44rem]:table-cell">{profile.sample_count}</TableCell>
      <TableCell className="hidden @[44rem]:table-cell">
        {enabledEffects.length > 0 ? (
          <span
            className="inline-flex items-center gap-1 text-xs text-primary"
            title={effectsSummary}
          >
            <Sparkles className="h-3 w-3" weight="fill" />
            {enabledEffects.length}
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell onClick={(e) => e.stopPropagation()}>
        <MultiSelect
          options={channels.map((ch) => ({
            value: ch.id,
            label: ch.is_default ? t('voicesTab.channelDefaultLabel', { name: ch.name }) : ch.name,
          }))}
          value={channelIds}
          onChange={onChannelChange}
          placeholder={t('voicesTab.selectChannels')}
          className="w-full"
        />
      </TableCell>
      <TableCell />
    </TableRow>
  );
}
