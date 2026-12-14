import { useLanguage } from '../i18n/useLanguage'
import { WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import { ButterflyMark } from './Brand'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MapPinIcon,
  SparkleIcon,
  WhatsAppIcon,
} from './icons'
import './Hero.css'

export function Hero() {
  const { t, lang } = useLanguage()
  const marqueeItems = [
    t.brand.name,
    ...t.hero.tags,
    t.hero.location,
    t.contact.info.whatsappLabel,
  ]

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__decor" aria-hidden="true">
        <span className="hero__orb hero__orb--one" />
        <span className="hero__orb hero__orb--two" />
        <span className="hero__grid-lines" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow hero__eyebrow">{t.hero.eyebrow}</span>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__line hero__line--one">{t.hero.titleTop}</span>
            <span className="hero__line hero__line--two">{t.hero.titleAccent}</span>
          </h1>

          <p className="hero__lede">{t.hero.description}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              {t.hero.primaryCta}
              <ArrowRightIcon className="btn__arrow icon-directional" />
            </a>
            <a
              className="btn btn--whatsapp"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.hero.secondaryCta}
            </a>
          </div>

          <ul className="hero__tags">
            {t.hero.tags.map((tag) => (
              <li key={tag}>
                <SparkleIcon />
                {tag}
              </li>
            ))}
            <li>
              <MapPinIcon />
              {t.hero.location}
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__arch-wrap">
            <span className="hero__arch-outline" aria-hidden="true" />
            <figure className="hero__arch">
              <img
                src="/images/hero-home.jpg"
                alt={t.hero.imageAltMain}
                width="1600"
                height="2400"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="hero__caption">
                <strong>{t.hero.captionTitle}</strong>
                <span>{t.hero.captionSub}</span>
              </figcaption>
            </figure>

            <div className="hero__stamp" aria-hidden="true">
              <ButterflyMark />
            </div>

            <figure className="hero__secondary">
              <img
                src="/images/hero-staff.jpg"
                alt={t.hero.imageAltSecondary}
                width="1600"
                height="2400"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <a
              className="hero__card"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="hero__card-icon">
                <WhatsAppIcon />
              </span>
              <span className="hero__card-text">
                <span className="hero__card-label">{t.hero.directLabel}</span>
                <span className="hero__card-value" dir="ltr">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
              <ArrowUpRightIcon className="hero__card-arrow icon-directional" />
            </a>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((group) => (
            <div className="marquee__group" key={group}>
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span className="marquee__item" key={`${group}-${index}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
                  <SparkleIcon />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
