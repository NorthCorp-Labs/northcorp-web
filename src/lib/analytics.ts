import { company } from '../content/site'

declare global {
  interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
}

/**
 * Loads the Google tag for the NorthCorp Labs GA4 property.
 * Page changes inside the app are counted by GA4 Enhanced measurement (browser history events);
 * the router sets document.title before each URL change so reports carry the right page name.
 */
export function initAnalytics() {
  const id = company.analyticsId
  if (!id || !company.analyticsHosts.includes(location.hostname)) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(s)
}
