'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'
import {
  translations,
  detectLang,
  interpolate,
  type Lang,
  type TranslationKey,
  type TranslationVars,
} from '@/lib/i18n'

const noop = () => () => {}

function getSnapshot(): Lang {
  return detectLang()
}

type I18nContextValue = {
  lang: Lang
  t: (key: TranslationKey, vars?: TranslationVars) => string
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  t: (key) => translations.en[key],
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(noop, getSnapshot, () => 'en' as Lang)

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
