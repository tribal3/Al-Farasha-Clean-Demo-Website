import type { ServiceId } from '../i18n/content'

export const WHATSAPP_NUMBER = '96565059502'
export const WHATSAPP_DISPLAY = '+965 6505 9502'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const PHONE_URL = `tel:+${WHATSAPP_NUMBER}`
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=169+St%2C+Hawally%2C+Kuwait'
export const ADDRESS = '169 St, Hawally, Kuwait'

export const serviceImages: Record<ServiceId, string> = {
  home: '/images/service-home.jpg',
  building: '/images/service-building.jpg',
  pest: '/images/service-pest.jpg',
}

export function whatsappLink(message?: string) {
  return message ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL
}
