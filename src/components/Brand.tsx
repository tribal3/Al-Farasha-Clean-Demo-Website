import { useLanguage } from '../i18n/useLanguage'

type ButterflyMarkProps = {
  className?: string
}

export function ButterflyMark({ className }: ButterflyMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M23 23.6C21.8 16.3 17.8 9.9 12.3 8.7 7.9 7.8 5.5 11 6.8 15.3 8.2 19.8 14.6 23.2 23 24.4Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M25 23.6c1.2-7.3 5.2-13.7 10.7-14.9 4.4-.9 6.8 2.3 5.5 6.6-1.4 4.5-7.8 7.9-16.2 9.1Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M23 26.6c-5.7-.3-10.9 2-12.1 6.1-.9 3.3 1.8 5.6 5.1 4.5 3.6-1.2 6.2-5 7-8.2Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M25 26.6c5.7-.3 10.9 2 12.1 6.1.9 3.3-1.8 5.6-5.1 4.5-3.6-1.2-6.2-5-7-8.2Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path d="M24 19.6v16" strokeWidth="2.3" />
      <path d="M24 18c0-3.2-2-5.6-4.6-6.8" />
      <path d="M24 18c0-3.2 2-5.6 4.6-6.8" />
      <circle cx="19.2" cy="10.9" r="1" fill="currentColor" stroke="none" />
      <circle cx="28.8" cy="10.9" r="1" fill="currentColor" stroke="none" />
      <circle cx="12.4" cy="14.6" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="35.6" cy="14.6" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="14.6" cy="33.6" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="33.4" cy="33.6" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  )
}

type BrandProps = {
  light?: boolean
  className?: string
}

export function Brand({ light = false, className = '' }: BrandProps) {
  const { t } = useLanguage()

  return (
    <span className={`brand${light ? ' brand--light' : ''}${className ? ` ${className}` : ''}`}>
      <span className="brand__mark">
        <ButterflyMark />
      </span>
      <span className="brand__text">
        <span className="brand__name">{t.brand.name}</span>
        <span className="brand__desc">{t.brand.descriptor}</span>
      </span>
    </span>
  )
}
