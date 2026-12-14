import type { CSSProperties } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { serviceOrder } from '../i18n/content'
import type { ServiceId } from '../i18n/content'
import { serviceImages, whatsappLink } from '../lib/site'
import {
  ArrowUpRightIcon,
  BuildingIcon,
  HomeIcon,
  PestIcon,
  SparkleIcon,
  WhatsAppIcon,
} from './icons'
import './Services.css'

const serviceIcons: Record<ServiceId, typeof HomeIcon> = {
  home: HomeIcon,
  building: BuildingIcon,
  pest: PestIcon,
}

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="services__decor" aria-hidden="true" />
      <div className="container">
        <div className="section-head services__head">
          <div className="reveal">
            <span className="eyebrow">{t.services.eyebrow}</span>
            <h2 id="services-title" className="section-title section-head__title">
              {t.services.title}
            </h2>
          </div>
          <div
            className="section-head__aside reveal"
            style={{ '--reveal-delay': '110ms' } as CSSProperties}
          >
            <p className="section-lede">{t.services.description}</p>
            <span className="services__quote">
              <SparkleIcon />
              {t.services.quoteNote}
            </span>
          </div>
        </div>

        <div className="services__grid">
          {serviceOrder.map((id, index) => {
            const service = t.services.items[id]
            const Icon = serviceIcons[id]

            return (
              <div
                key={id}
                className="services__cell reveal"
                style={{ '--reveal-delay': `${index * 120}ms` } as CSSProperties}
              >
                <article
                  className={`service-card${id === 'building' ? ' service-card--dark' : ''}`}
                >
                <div className="service-card__media">
                  <img
                    src={serviceImages[id]}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="service-card__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="service-card__tag">{service.tag}</span>
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                </div>

                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                  <a
                    className="service-card__link"
                    href={whatsappLink(service.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    <span>{t.services.enquire}</span>
                    <ArrowUpRightIcon className="service-card__arrow icon-directional" />
                  </a>
                </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
