import { useLanguage } from '../i18n/useLanguage'
import { serviceOrder } from '../i18n/content'
import { MAP_URL, WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import { Brand, ButterflyMark } from './Brand'
import {
  ArrowUpIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './icons'
import './Footer.css'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()

  const exploreLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="footer__watermark" aria-hidden="true">
        <ButterflyMark />
      </div>

      <div className="container footer__top">
        <div className="footer__brand">
          <a
            href="#home"
            className="footer__brand-link"
            aria-label={`${t.brand.name} — ${t.nav.home}`}
          >
            <Brand light />
          </a>
          <p className="footer__tagline">{t.footer.tagline}</p>
          <a
            className="btn btn--whatsapp btn--sm"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            {t.footer.whatsappCta}
          </a>
        </div>

        <div className="footer__columns">
          <div className="footer__col">
            <h3>{t.footer.explore}</h3>
            <ul>
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>{t.footer.servicesTitle}</h3>
            <ul>
              {serviceOrder.map((id) => (
                <li key={id}>
                  <a href="#services">{t.services.items[id].title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>{t.footer.contactTitle}</h3>
            <ul>
              <li>
                <a
                  className="footer__contact-link"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  <span dir="ltr">{WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  className="footer__contact-link"
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPinIcon />
                  <span>{t.contact.info.locationValue}</span>
                </a>
              </li>
              <li>
                <a
                  className="footer__chat-link"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.footer.whatsappCta}
                  <ArrowUpRightIcon className="icon-directional" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {t.brand.name}. {t.footer.rights}
        </p>
        <div className="footer__bottom-right">
          <span className="footer__location">
            <MapPinIcon />
            {t.hero.location}
          </span>
          <a
            className="footer__back"
            href="#home"
            aria-label={t.footer.backToTop}
            title={t.footer.backToTop}
          >
            <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  )
}
