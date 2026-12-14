import { useLanguage } from '../i18n/useLanguage'

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={t.nav.langSwitchLabel}
    >
      <button
        type="button"
        lang="ar"
        className={lang === 'ar' ? 'is-active' : undefined}
        aria-pressed={lang === 'ar'}
        onClick={() => setLang('ar')}
      >
        العربية
      </button>
      <button
        type="button"
        lang="en"
        className={lang === 'en' ? 'is-active' : undefined}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        English
      </button>
    </div>
  )
}
