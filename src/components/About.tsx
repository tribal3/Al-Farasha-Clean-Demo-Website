import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { whatsappLink } from '../lib/site'
import { ButterflyMark } from './Brand'
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './icons'
import './About.css'

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about__watermark" aria-hidden="true">
        <ButterflyMark />
      </div>

      <div className="container about__grid">
        <div className="about__content reveal">
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 id="about-title" className="section-title about__title">
            {t.about.title}
          </h2>

          <p className="about__lead">{t.about.lead}</p>
          <p className="about__text">{t.about.body}</p>
          <p className="about__text">{t.about.body2}</p>

          <ul className="about__checklist">
            {t.about.checklist.map((item) => (
              <li key={item}>
                <span className="about__check" aria-hidden="true">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="about__quote">{t.about.quote}</p>

          <div className="about__actions">
            <a
              className="btn btn--primary"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              {t.about.cta}
            </a>
            <a className="link-arrow" href="#services">
              {t.nav.services}
              <ArrowRightIcon className="icon-directional" />
            </a>
          </div>
        </div>

        <div
          className="about__visual reveal"
          style={{ '--reveal-delay': '140ms' } as CSSProperties}
        >
          <span className="about__outline" aria-hidden="true" />

          <figure className="about__main">
            <img
              src="/images/about-team.jpg"
              alt={t.about.imageAltMain}
              width="1600"
              height="1067"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <figure className="about__small">
            <img
              src="/images/about-window.jpg"
              alt={t.about.imageAltSecondary}
              width="1600"
              height="2400"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="about__location">
            <span className="about__location-icon" aria-hidden="true">
              <MapPinIcon />
            </span>
            <span className="about__location-text">
              <span className="about__location-label">{t.about.locationLabel}</span>
              <strong>{t.about.locationValue}</strong>
            </span>
          </div>

          <div className="about__badge" aria-hidden="true">
            <ButterflyMark />
            <span>
              <strong>{t.about.cardTitle}</strong>
              <small>{t.about.cardSub}</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
