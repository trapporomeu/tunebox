import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import { cachedTranslation } from '@/i18n/auto-translate';
import bn from '@/i18n/locales/bn/translation.json';
import en from '@/i18n/locales/en/translation.json';
import es from '@/i18n/locales/es/translation.json';
import fr from '@/i18n/locales/fr/translation.json';
import it from '@/i18n/locales/it/translation.json';
import ja from '@/i18n/locales/ja/translation.json';
import ko from '@/i18n/locales/ko/translation.json';
import ptBR from '@/i18n/locales/pt-BR/translation.json';
import vi from '@/i18n/locales/vi/translation.json';
import zhCN from '@/i18n/locales/zh-CN/translation.json';
import zhTW from '@/i18n/locales/zh-TW/translation.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'fr', label: 'Français' },
  { code: 'it', label: 'Italiano' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'bn', label: 'বাংলা' },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code'];

export const LANGUAGE_STORAGE_KEY = 'tunebox:lang';

// A language translated earlier by the local model is loaded from its cache.
const stored = (() => {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    return null;
  }
})();
const storedBundle =
  stored && !SUPPORTED_LANGUAGES.some((l) => l.code === stored) ? cachedTranslation(stored) : null;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es },
      'pt-BR': { translation: ptBR },
      ja: { translation: ja },
      ko: { translation: ko },
      'zh-CN': { translation: zhCN },
      'zh-TW': { translation: zhTW },
      fr: { translation: fr },
      it: { translation: it },
      vi: { translation: vi },
      bn: { translation: bn },
      ...(stored && storedBundle ? { [stored]: { translation: storedBundle } } : {}),
    },
    fallbackLng: 'en',
    load: 'currentOnly',
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
      caches: ['localStorage'],
    },
  });

export default i18n;
