import {
  Check,
  DownloadSimple as Download,
  PencilSimple as Edit,
  SlidersHorizontal,
  Trash as Trash2,
  MagicWand as Wand2,
} from '@phosphor-icons/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CircleButton } from '@/components/ui/circle-button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { VoiceProfileResponse } from '@/lib/api/types';
import { useDeleteProfile, useExportProfile } from '@/lib/hooks/useProfiles';
import { cn } from '@/lib/utils/cn';
import { VoiceAvatar } from '@/components/VoiceAvatar';
import { useUIStore } from '@/stores/uiStore';

/** Human-readable display names for preset engine badges. */
const ENGINE_DISPLAY_NAMES: Record<string, string> = {
  kokoro: 'Kokoro',
  qwen_custom_voice: 'CustomVoice',
  qwen_voice_design: 'VoiceDesign',
};

interface ProfileCardProps {
  profile: VoiceProfileResponse;
  disabled?: boolean;
}

export function ProfileCard({ profile, disabled }: ProfileCardProps) {
  const { t } = useTranslation();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const deleteProfile = useDeleteProfile();
  const exportProfile = useExportProfile();
  const setEditingProfileId = useUIStore((state) => state.setEditingProfileId);
  const setProfileDialogOpen = useUIStore((state) => state.setProfileDialogOpen);
  const selectedProfileId = useUIStore((state) => state.selectedProfileId);
  const setSelectedProfileId = useUIStore((state) => state.setSelectedProfileId);

  const isSelected = selectedProfileId === profile.id;

  const handleSelect = () => {
    if (disabled && isSelected) {
      setSelectedProfileId(null);
      setTimeout(() => setSelectedProfileId(profile.id), 0);
      return;
    }
    setSelectedProfileId(isSelected ? null : profile.id);
  };

  const handleEdit = () => {
    setEditingProfileId(profile.id);
    setProfileDialogOpen(true);
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    deleteProfile.mutate(profile.id);
    setDeleteDialogOpen(false);
  };

  const handleExport = (e: React.MouseEvent) => {
    e.stopPropagation();
    exportProfile.mutate(profile.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect();
    }
  };

  const selectLabel = t(
    isSelected ? 'profiles.card.selectLabelSelected' : 'profiles.card.selectLabel',
    { name: profile.name, language: profile.language },
  );

  return (
    <>
      <Card
        className={cn(
          '@container group/card relative flex h-[188px] cursor-pointer flex-col rounded-[20px] p-3.5 transition-[border-color,box-shadow,opacity]',
          disabled ? 'opacity-45 hover:opacity-70' : 'hover:border-input',
          isSelected && !disabled && 'border-primary ring-1 ring-primary',
        )}
        onClick={handleSelect}
        tabIndex={0}
        role="button"
        aria-label={selectLabel}
        aria-pressed={isSelected}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-start justify-between gap-2">
          <VoiceAvatar name={profile.name} seed={profile.id} />
          {isSelected && !disabled && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-[11px] font-extrabold text-primary-foreground">
              <Check className="size-3" weight="bold" aria-hidden="true" />
              <span className="sr-only @[10rem]:not-sr-only">
                {t('profiles.card.inUse', 'Em uso')}
              </span>
            </span>
          )}
        </div>
        <p className="mt-2.5 line-clamp-1 break-words text-[15px] font-extrabold leading-5">
          {profile.name}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs leading-4 text-muted-foreground">
          {profile.description || t('profiles.card.noDescription')}
        </p>
        <div className="mt-auto flex items-center gap-1">
          <Badge variant="secondary" className="h-5 px-2 font-mono text-[10px] uppercase">
            {profile.language}
          </Badge>
          {profile.voice_type === 'preset' && (
            <Badge variant="outline" className="h-5 truncate px-2 text-[10px]">
              {ENGINE_DISPLAY_NAMES[profile.preset_engine ?? ''] ?? profile.preset_engine}
            </Badge>
          )}
          {profile.voice_type === 'designed' && (
            <Badge variant="outline" className="h-5 truncate px-2 text-[10px]">
              {t('profiles.card.designed')}
            </Badge>
          )}
          {profile.effects_chain && profile.effects_chain.length > 0 && (
            <SlidersHorizontal className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          )}
          {profile.personality?.trim() && (
            <Wand2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          )}
        </div>
        <div className="-mb-1 -mr-1 mt-1.5 flex justify-end gap-0.5 opacity-70 transition-opacity group-hover/card:opacity-100 group-focus-within/card:opacity-100">
          <CircleButton
            icon={Download}
            onClick={handleExport}
            disabled={exportProfile.isPending}
            aria-label={t('profiles.card.export')}
          />
          <CircleButton
            icon={Edit}
            onClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
            aria-label={t('profiles.card.edit')}
          />
          <CircleButton
            icon={Trash2}
            onClick={handleDeleteClick}
            disabled={deleteProfile.isPending}
            aria-label={t('profiles.card.delete')}
          />
        </div>
      </Card>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('profiles.deleteDialog.title')}</DialogTitle>
            <DialogDescription>
              {t('profiles.deleteDialog.body', { name: profile.name })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={deleteProfile.isPending}
            >
              {deleteProfile.isPending ? t('profiles.deleteDialog.deleting') : t('common.delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
