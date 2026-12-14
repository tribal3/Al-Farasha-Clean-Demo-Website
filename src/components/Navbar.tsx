import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import { Brand } from './Brand'
import { LanguageSwitcher } from './LanguageSwitcher'
import {
  ArrowUpRightIcon,
  CloseIcon,
  MapPinIcon,
  MenuIcon,
  WhatsAppIcon,
} from './icons'
import './Navbar.css'

type SectionId = 'home' | 'services' | 'about' | 'contact'

export function Navbar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<SectionId>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const links: { id: SectionId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ]

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 12)

      const offset = window.innerHeight * 0.32
      let current: SectionId = 'home'
      for (const id of ['home', 'services', 'about', 'contact'] as const) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousFocus = document.activeElement as HTMLElement | null
    document.body.classList.add('is-locked')
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('is-locked')
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(timer)
      previousFocus?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner container">
          <a
            className="site-header__brand"
            href="#home"
            aria-label={`${t.brand.name} — ${t.brand.descriptor}`}
          >
            <Brand />
          </a>

          <nav className="site-header__nav" aria-label={t.nav.menuLabel}>
            <ul>
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={active === link.id ? 'is-active' : undefined}
                    aria-current={active === link.id ? 'location' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <div className="site-header__lang">
              <LanguageSwitcher />
            </div>
            <a
              className="btn btn--whatsapp btn--sm site-header__cta"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.nav.whatsapp}
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={t.nav.menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        ref={menuRef}
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menuLabel}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav__top">
          <span className="mobile-nav__brand">
            <Brand />
          </span>
          <button
            ref={closeRef}
            type="button"
            className="menu-toggle menu-toggle--close"
            aria-label={t.nav.menuClose}
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mobile-nav__body">
          <nav aria-label={t.nav.menuLabel}>
            <ul className="mobile-nav__links">
              {links.map((link, index) => (
                <li key={link.id}>
                  <a
                    className="mobile-nav__link"
                    href={`#${link.id}`}
                    onClick={closeMenu}
                  >
                    <span className="mobile-nav__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mobile-nav__label">{link.label}</span>
                    <ArrowUpRightIcon className="icon-directional" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-nav__aside">
            <LanguageSwitcher />
            <a
              className="btn btn--whatsapp btn--block"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.hero.secondaryCta}
            </a>
            <a className="mobile-nav__contact" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>
                <span className="mobile-nav__contact-label">
                  {t.contact.info.whatsappLabel}
                </span>
                <span dir="ltr">{WHATSAPP_DISPLAY}</span>
              </span>
            </a>
            <a
              className="mobile-nav__contact"
              href="https://www.google.com/maps/search/?api=1&query=169+St%2C+Hawally%2C+Kuwait"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPinIcon />
              <span>
                <span className="mobile-nav__contact-label">
                  {t.contact.info.locationLabel}
                </span>
                <span>{t.contact.info.locationValue}</span>
              </span>
            </a>
          </div>

          <p className="mobile-nav__tagline">{t.footer.tagline}</p>
        </div>
      </div>
    </>
  )
}
