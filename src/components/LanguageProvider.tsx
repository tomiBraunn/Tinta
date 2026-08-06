'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import {
  translations,
  detectLang,
  interpolate,
  type Lang,
  type TranslationKey,
  type TranslationVars,
} from '@/lib/i18n'

type I18nContextValue = {
  lang: Lang
  t: (key: TranslationKey, vars?: TranslationVars) => string
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  t: (key) => translations.en[key],
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang] = useState<Lang>(() => detectLang())

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = (key: TranslationKey, vars?: TranslationVars) =>
    interpolate(translations[lang][key], vars)

  return <I18nContext.Provider value={{ lang, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
