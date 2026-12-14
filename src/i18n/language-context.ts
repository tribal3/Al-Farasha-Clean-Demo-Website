import { createContext } from 'react'
import type { Copy, Language } from './content'

export type LanguageContextValue = {
  lang: Language
  t: Copy
  dir: 'rtl' | 'ltr'
  setLang: (lang: Language) => void
  toggleLang: () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
