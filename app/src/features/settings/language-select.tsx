import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@/i18n';
import {
  cachedTranslation,
  ModelDownloadingError,
  translateUi,
  worldLanguages,
} from '@/i18n/auto-translate';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/kit/select';

const bundled = SUPPORTED_LANGUAGES.map((l) => l.code as string);

export function LanguageSelect() {
  const { t, i18n } = useTranslation();
  const others = useMemo(() => worldLanguages(bundled), []);
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const current =
    bundled.includes(i18n.language) || others.some((l) => l.code === i18n.language)
      ? i18n.language
      : 'en';

  const choose = async (code: string) => {
    abortRef.current?.abort();
    setStatus(null);
    if (bundled.includes(code) || i18n.hasResourceBundle(code, 'translation')) {
      void i18n.changeLanguage(code);
      return;
    }
    const cached = cachedTranslation(code);
    if (cached) {
      i18n.addResourceBundle(code, 'translation', cached);
      void i18n.changeLanguage(code);
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setBusy(true);
    setStatus(t('settings.language.translating', { done: 0, total: '…' }));
    try {
      const tree = await translateUi(
        code,
        (done, total) => setStatus(t('settings.language.translating', { done, total })),
        controller.signal,
      );
      i18n.addResourceBundle(code, 'translation', tree);
      void i18n.changeLanguage(code);
      setStatus(null);
    } catch (e) {
      if (controller.signal.aborted) return;
      setStatus(
        e instanceof ModelDownloadingError
          ? t('settings.language.modelDownloading')
          : t('settings.language.translateFailed'),
      );
    } finally {
      if (abortRef.current === controller) setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1.5">
      <Select value={current} onValueChange={(value) => void choose(value)} disabled={busy}>
        <SelectTrigger className="h-9 w-[200px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-[360px]">
          <SelectGroup>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.label}
              </SelectItem>
            ))}
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>{t('settings.language.automatic')}</SelectLabel>
            {others.map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {status && (
        <output className="block max-w-[260px] text-right text-xs text-muted-foreground">
          {status}
        </output>
      )}
    </div>
  );
}
