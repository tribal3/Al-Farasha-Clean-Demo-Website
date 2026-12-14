import { useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { useLanguage } from '../i18n/useLanguage'
import { serviceOrder } from '../i18n/content'
import type { ServiceId } from '../i18n/content'
import { MAP_URL, WHATSAPP_DISPLAY, whatsappLink } from '../lib/site'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  MapPinIcon,
  SparkleIcon,
  WhatsAppIcon,
} from './icons'
import './Contact.css'

type FormErrors = {
  name: boolean
  service: boolean
}

export function Contact() {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const [service, setService] = useState<ServiceId | ''>('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<FormErrors>({
    name: false,
    service: false,
  })
  const nameRef = useRef<HTMLInputElement>(null)
  const serviceRef = useRef<HTMLSelectElement>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {
      name: name.trim().length === 0,
      service: service === '',
    }
    setErrors(nextErrors)

    if (nextErrors.name) {
      nameRef.current?.focus()
      return
    }
    if (nextErrors.service) {
      serviceRef.current?.focus()
      return
    }

    const serviceLabel = t.services.items[service as ServiceId].title
    const message = [
      t.contact.form.waIntro,
      '',
      `${t.contact.form.waName}: ${name.trim()}`,
      `${t.contact.form.waService}: ${serviceLabel}`,
      `${t.contact.form.waDetails}: ${
        details.trim() || t.contact.form.waEmpty
      }`,
      '',
      t.contact.form.waOutro,
    ].join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__decor" aria-hidden="true" />
      <div className="container contact__grid">
        <div className="contact__info reveal">
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 id="contact-title" className="section-title contact__title">
            {t.contact.title}
          </h2>
          <p className="contact__desc">{t.contact.description}</p>

          <div className="contact__rows">
            <a
              className="contact__row"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__row-icon" aria-hidden="true">
                <WhatsAppIcon />
              </span>
              <span className="contact__row-body">
                <span className="contact__row-label">
                  {t.contact.info.whatsappLabel}
                </span>
                <strong className="contact__row-value" dir="ltr">
                  {WHATSAPP_DISPLAY}
                </strong>
                <span className="contact__row-link">
                  {t.contact.info.whatsappCta}
                  <ArrowUpRightIcon className="icon-directional" />
                </span>
              </span>
            </a>

            <a
              className="contact__row"
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className="contact__row-icon contact__row-icon--gold"
                aria-hidden="true"
              >
                <MapPinIcon />
              </span>
              <span className="contact__row-body">
                <span className="contact__row-label">
                  {t.contact.info.locationLabel}
                </span>
                <strong className="contact__row-value">
                  {t.contact.info.locationValue}
                </strong>
                <span className="contact__row-link">
                  {t.contact.info.locationCta}
                  <ArrowUpRightIcon className="icon-directional" />
                </span>
              </span>
            </a>
          </div>

          <div className="contact__hints">
            <h3>{t.contact.info.hintTitle}</h3>
            <ul>
              {t.contact.info.hints.map((hint) => (
                <li key={hint}>
                  <SparkleIcon />
                  {hint}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="contact__form-wrap reveal"
          style={{ '--reveal-delay': '120ms' } as CSSProperties}
        >
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__form-head">
              <h3>{t.contact.form.title}</h3>
              <p>{t.contact.form.subtitle}</p>
            </div>

            <div className={`contact__field${errors.name ? ' has-error' : ''}`}>
              <label htmlFor="contact-name">{t.contact.form.nameLabel}</label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={80}
                required
                placeholder={t.contact.form.namePlaceholder}
                value={name}
                aria-required="true"
                aria-invalid={errors.name}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                onChange={(event) => {
                  setName(event.target.value)
                  if (errors.name && event.target.value.trim()) {
                    setErrors((current) => ({ ...current, name: false }))
                  }
                }}
              />
              {errors.name && (
                <p className="contact__error" id="contact-name-error" role="alert">
                  {t.contact.form.errorName}
                </p>
              )}
            </div>

            <div className={`contact__field${errors.service ? ' has-error' : ''}`}>
              <label htmlFor="contact-service">{t.contact.form.serviceLabel}</label>
              <div className="contact__select">
                <select
                  ref={serviceRef}
                  id="contact-service"
                  name="service"
                  value={service}
                  required
                  aria-required="true"
                  aria-invalid={errors.service}
                  aria-describedby={
                    errors.service ? 'contact-service-error' : undefined
                  }
                  onChange={(event) => {
                    setService(event.target.value as ServiceId | '')
                    if (errors.service && event.target.value) {
                      setErrors((current) => ({ ...current, service: false }))
                    }
                  }}
                >
                  <option value="" disabled>
                    {t.contact.form.servicePlaceholder}
                  </option>
                  {serviceOrder.map((id) => (
                    <option key={id} value={id}>
                      {t.services.items[id].title}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="contact__select-icon" />
              </div>
              {errors.service && (
                <p
                  className="contact__error"
                  id="contact-service-error"
                  role="alert"
                >
                  {t.contact.form.errorService}
                </p>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="contact-details">
                {t.contact.form.detailsLabel}
                <span className="contact__optional">
                  {t.contact.form.optional}
                </span>
              </label>
              <textarea
                id="contact-details"
                name="details"
                rows={4}
                maxLength={600}
                placeholder={t.contact.form.detailsPlaceholder}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
              />
            </div>

            <button type="submit" className="btn btn--whatsapp btn--block contact__submit">
              <WhatsAppIcon />
              {t.contact.form.submit}
              <ArrowRightIcon className="btn__arrow icon-directional" />
            </button>

            <p className="contact__note">
              <span aria-hidden="true" />
              {t.contact.form.note}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
