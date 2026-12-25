const measurementId = 'G-FXXZ95XZ8V'
const preferenceKey = 'compsim.analytics.v1'
const productionHosts = new Set(['www.compsim.com.br', 'compsim.com.br'])
const events = new Set([
  'contact_click', 'assistant_open', 'assistant_suggestion', 'project_click',
])
let active = false
let loaded = false

export function supportsAnalytics() {
  return productionHosts.has(location.hostname)
}

export function readPreference() {
  try {
    const preference = localStorage.getItem(preferenceKey)
    return preference === 'accepted' || preference === 'declined' ? preference : null
  } catch {
    return null
  }
}

export function applyPreference(preference) {
  if (!supportsAnalytics()) return
  active = preference === 'accepted'
  window['ga-disable-' + measurementId] = !active
  if (!active || loaded) return

  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('consent', 'update', { analytics_storage: 'granted' })
  window.gtag('js', new Date())
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId
  script.onerror = () => { loaded = false; script.remove() }
  document.head.append(script)
}

export function savePreference(preference) {
  try {
    localStorage.setItem(preferenceKey, preference)
  } catch {
    // The choice still applies to this page when storage is unavailable.
  }
  applyPreference(preference)
}

export function trackEvent(event) {
  if (active && events.has(event)) window.gtag('event', event)
}
