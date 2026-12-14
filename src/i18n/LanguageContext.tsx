import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { content } from './content'
import type { Language } from './content'
import { LanguageContext } from './language-context'
import type { LanguageContextValue } from './language-context'

function syncDocument(lang: Language) {
  const root = document.documentElement
  root.lang = lang
  root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = content[lang].meta.title

  const description = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  )
  if (description) {
    description.content = content[lang].meta.description
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ar')

  useLayoutEffect(() => {
    syncDocument(lang)
  }, [lang])

  const changeLang = useCallback((next: Language) => {
    setLang(next)
  }, [])

  const toggleLang = useCallback(() => {
    setLang((current) => (current === 'ar' ? 'en' : 'ar'))
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: content[lang],
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      setLang: changeLang,
      toggleLang,
    }),
    [lang, changeLang, toggleLang],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
