import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { whatsappLink } from '../lib/site'
import {
  ArrowRightIcon,
  SparkleIcon,
  SurfaceIcon,
  WhatsAppChatIcon,
  WhatsAppIcon,
} from './icons'
import './HowItWorks.css'

const stepIcons = [SurfaceIcon, WhatsAppChatIcon, SparkleIcon]

export function HowItWorks() {
  const { t } = useLanguage()

  return (
    <section className="section how" aria-labelledby="how-title">
      <div className="how__decor" aria-hidden="true" />
      <div className="container">
        <div className="how__head reveal">
          <span className="eyebrow">{t.how.eyebrow}</span>
          <h2 id="how-title" className="section-title how__title">
            {t.how.title}
          </h2>
          <p className="how__desc">{t.how.description}</p>
        </div>

        <div className="how__steps">
          {t.how.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? SparkleIcon

            return (
              <article
                key={step.number}
                className={`how__step reveal${index === 1 ? ' how__step--active' : ''}`}
                style={{ '--reveal-delay': `${index * 120}ms` } as CSSProperties}
              >
                <span className="how__marker">
                  <span className="how__num" aria-hidden="true">
                    {step.number}
                  </span>
                  <span className="how__icon" aria-hidden="true">
                    <Icon />
                  </span>
                </span>
                <h3 className="how__step-title">{step.title}</h3>
                <p className="how__step-text">{step.text}</p>
              </article>
            )
          })}
        </div>

        <div className="how__cta reveal">
          <a
            className="btn btn--whatsapp"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            {t.how.cta}
            <ArrowRightIcon className="btn__arrow icon-directional" />
          </a>
        </div>
      </div>
    </section>
  )
}
