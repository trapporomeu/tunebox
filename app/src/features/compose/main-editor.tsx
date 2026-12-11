import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HistoryTable } from '@/features/history/history-table';
import { ProfileList } from '@/features/voices/profile/profile-list';
import { useImportProfile } from '@/hooks/use-profiles';
import { Button } from '@/kit/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/kit/dialog';
import { Sparkle as Sparkles, UploadSimple as Upload } from '@/kit/icons';
import { useToast } from '@/kit/use-toast';
import { usePlayerStore } from '@/state/player';
import { useUIStore } from '@/state/ui';
import { cn } from '@/utils/cn';
import { FloatingGenerateBox } from './floating-generate-box';

export function MainEditor() {
  const { t } = useTranslation();
  const audioUrl = usePlayerStore((state) => state.audioUrl);
  const isPlayerVisible = !!audioUrl;
  const scrollRef = useRef<HTMLDivElement>(null);
  const setDialogOpen = useUIStore((state) => state.setProfileDialogOpen);
  const importProfile = useImportProfile();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.tunebox.zip')) {
        toast({
          title: t('main.import.invalidTitle'),
          description: t('main.import.invalidDescription'),
          variant: 'destructive',
        });
        return;
      }
      setSelectedFile(file);
      setImportDialogOpen(true);
    }
  };

  const handleImportConfirm = () => {
    if (selectedFile) {
      importProfile.mutate(selectedFile, {
        onSuccess: () => {
          setImportDialogOpen(false);
          setSelectedFile(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
          }
          toast({
            title: t('main.import.successTitle'),
            description: t('main.import.successDescription'),
          });
        },
        onError: (error) => {
          toast({
            title: t('main.import.failedTitle'),
            description: error.message,
            variant: 'destructive',
          });
        },
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-6 h-full min-h-0 overflow-hidden relative max-lg:grid-rows-[minmax(0,1fr)_minmax(0,1fr)] max-lg:pb-[var(--composer-space,0px)]">
      <div className="flex flex-col min-h-0 overflow-hidden relative lg:overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-background to-transparent z-0 pointer-events-none" />

        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="@container mb-4 px-1">
            <div className="flex items-center justify-between gap-3">
              <h1 className="min-w-0 truncate text-[26px] leading-8 font-extrabold tracking-tight">
                {t('main.title')}
              </h1>
              <div className="flex shrink-0 gap-2">
                <Button
                  variant="outline"
                  onClick={handleImportClick}
                  aria-label={t('main.importVoice')}
                  title={t('main.importVoice')}
                >
                  <Upload className="h-4 w-4 @lg:mr-2" />
                  <span className="hidden @lg:inline">{t('main.importVoice')}</span>
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".tunebox.zip"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Button onClick={() => setDialogOpen(true)}>
                  <Sparkles className="mr-2 h-4 w-4" />
                  {t('main.createVoice')}
                </Button>
              </div>
            </div>
            <p className="mt-1 truncate text-[13px] leading-5 text-muted-foreground">
              {t('main.subtitle')}
            </p>
          </div>
        </div>

        <div
          ref={scrollRef}
          className={cn(
            'flex-1 min-h-0 overflow-y-auto pt-[76px] pb-4',
            isPlayerVisible && 'lg:pb-32',
          )}
        >
          <div className="flex flex-col gap-6">
            <div className="shrink-0 flex flex-col">
              <ProfileList />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col min-h-0 overflow-hidden">
        <HistoryTable />
      </div>

      <FloatingGenerateBox isPlayerOpen={!!audioUrl} />

      <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('main.import.dialogTitle')}</DialogTitle>
            <DialogDescription>
              {t('main.import.dialogDescription', { name: selectedFile?.name })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setImportDialogOpen(false);
                setSelectedFile(null);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
            >
              {t('common.cancel')}
            </Button>
            <Button
              onClick={handleImportConfirm}
              disabled={importProfile.isPending || !selectedFile}
            >
              {importProfile.isPending ? t('main.import.importing') : t('main.import.action')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
