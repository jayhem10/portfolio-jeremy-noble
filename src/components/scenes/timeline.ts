import type { CSSProperties } from 'react'
import type { Locale } from '@/i18n/config'

export type SceneProps = { locale: Locale }

/** Timeline position at which an element enters, and how long its transition lasts (fractions of the loop). */
export function at(start: number, span?: number, extra?: Record<string, string | number>): CSSProperties {
  return { '--at': start, ...(span === undefined ? {} : { '--span': span }), ...extra } as CSSProperties
}

const tags: Record<Locale, string> = { fr: 'fr-FR', en: 'en-GB' }

export function formatPrice(locale: Locale, value: number) {
  return new Intl.NumberFormat(tags[locale], { style: 'currency', currency: 'EUR' }).format(value)
}

export function formatPercent(locale: Locale, value: number, signed = false) {
  return new Intl.NumberFormat(tags[locale], { style: 'percent', signDisplay: signed ? 'always' : 'auto' }).format(value)
}

export function formatCelsius(locale: Locale, value: number) {
  return new Intl.NumberFormat(tags[locale], { style: 'unit', unit: 'celsius', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)
}

export function formatKilometres(locale: Locale, value: number) {
  return new Intl.NumberFormat(tags[locale], { style: 'unit', unit: 'kilometer', maximumFractionDigits: 1 }).format(value)
}

export function formatNumber(locale: Locale, value: number) {
  return new Intl.NumberFormat(tags[locale]).format(value)
}
