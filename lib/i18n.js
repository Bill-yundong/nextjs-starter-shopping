import { useRouter } from 'next/router';
import en from '../locales/en.json';
import zh from '../locales/zh.json';

const translations = { en, zh };

export function useTranslation() {
  const router = useRouter();
  const locale = router.locale || 'en';
  const t = translations[locale] || translations.en;

  function trans(key) {
    return key.split('.').reduce((obj, k) => obj?.[k], t) ?? key;
  }

  return { t: trans, locale };
}
