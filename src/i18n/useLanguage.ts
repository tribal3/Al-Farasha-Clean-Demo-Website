import { useContext } from 'react'
import { LanguageContext } from './language-context'
import type { LanguageContextValue } from './language-context'

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
