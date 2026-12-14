import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { whatsappLink } from '../lib/site'
import { ButterflyMark } from './Brand'
import {
  ArrowUpRightIcon,
  ChatIcon,
  ClockIcon,
  HandshakeIcon,
  SparkleIcon,
  SurfaceIcon,
  WhatsAppChatIcon,
  WhatsAppIcon,
} from './icons'
import './WhyUs.css'

const benefitIcons = [
  SparkleIcon,
  SurfaceIcon,
  ClockIcon,
  ChatIcon,
  HandshakeIcon,
  WhatsAppChatIcon,
]

export function WhyUs() {
  const { t } = useLanguage()

  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="why__glow" aria-hidden="true" />
      <div className="why__watermark" aria-hidden="true">
        <ButterflyMark />
      </div>

      <div className="container">
        <div className="why__head">
          <div className="reveal">
            <span className="eyebrow eyebrow--light">{t.why.eyebrow}</span>
            <h2 id="why-title" className="section-title why__title">
              {t.why.title}
            </h2>
          </div>
          <p className="why__desc reveal" style={{ '--reveal-delay': '100ms' } as CSSProperties}>
            {t.why.description}
          </p>
        </div>

        <div className="why__grid">
          {t.why.items.map((item, index) => {
            const Icon = benefitIcons[index] ?? SparkleIcon

            return (
              <div
                key={index}
                className="why__item reveal"
                style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
              >
                <div className="why__item-top">
                  <span className="why__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="why__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="why__item-title">{item.title}</h3>
                <p className="why__item-text">{item.text}</p>
              </div>
            )
          })}
        </div>

        <div className="why__cta reveal">
          <p className="why__cta-text">{t.why.cta}</p>
          <a
            className="btn btn--light btn--sm"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            {t.hero.secondaryCta}
            <ArrowUpRightIcon className="btn__arrow icon-directional" />
          </a>
        </div>
      </div>
    </section>
  )
}
