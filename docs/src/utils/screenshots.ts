import type { Locale } from '../data/content'

const localized = new Set([
  'home-screen', 'profiles-list', 'tools-network',
  'hotspot-share', 'appearance-theme-studio', 'adblock-overview',
])

export function screenshotUrl(path: string, locale: Locale) {
  const file = path.split('/').pop() || ''
  const name = file.replace(/\.webp$/, '')
  const folder = locale === 'tr' || (locale !== 'en' && localized.has(name)) ? locale + '/' : ''
  return import.meta.env.BASE_URL + 'screenshots/' + folder + file + '?v=3.1.2'
}
