
"use client"

import { useLanguage } from '@/context/language-context';
import { translations } from '@/lib/translations';

export function useTranslation() {
  const { language } = useLanguage();
  
  const t = (key: string) => {
    return translations[language]?.[key] || translations['hi']?.[key] || key;
  };

  return { t, language };
}
