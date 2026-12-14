import { useLanguage } from '../i18n/useLanguage'
import { whatsappLink } from '../lib/site'
import { WhatsAppIcon } from './icons'

export function FloatingWhatsApp() {
  const { t } = useLanguage()

  return (
    <a
      className="wa-float"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.floatingWhatsapp}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <WhatsAppIcon />
      <span className="wa-float__label" aria-hidden="true">
        {t.nav.whatsapp}
      </span>
    </a>
  )
}
