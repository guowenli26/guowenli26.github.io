export const hostname = 'guowenli26.github.io'
export const service = 'https://librecounter.org'
export const started = '2026-12-19'
const dayMs = 86400000

// Include the day counting began and the current UTC day.
export function statsUrl(now) {
  const days = Math.max(1, Math.floor((now - Date.parse(started)) / dayMs) + 1)
  return service + '/' + hostname + '/siteStats?days=' + days
}

function validCount(value) {
  return Number.isSafeInteger(value) && value >= 0
}

// Keep only the total and ISO region counts. Unlocated views remain in the total.
export function summarizeVisits(data) {
  const counts = data?.byCountry ?? {}
  if (!validCount(data?.total) || typeof counts !== 'object' || Array.isArray(counts)) {
    throw new Error('Invalid visit totals')
  }
  const regions = {}
  let mapped = 0
  for (const [key, value] of Object.entries(counts).sort()) {
    if (!validCount(value)) throw new Error('Invalid location count')
    if (/^[A-Z]{2}$/.test(key) && value > 0) {
      regions[key] = value
      mapped += value
    }
  }
  if (mapped > data.total) throw new Error('Region counts exceed total')
  return { total: data.total, byCountry: regions }
}

export function countThisPage(location, preferences) {
  return location.hostname === hostname && location.protocol === 'https:' &&
    !preferences.globalPrivacyControl && preferences.doNotTrack !== '1' && !preferences.webdriver
}
