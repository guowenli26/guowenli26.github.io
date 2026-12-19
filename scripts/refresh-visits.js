import { appendFile, writeFile } from 'node:fs/promises'
import { setTimeout as pause } from 'node:timers/promises'
import { hostname, statsUrl, summarizeVisits } from '../src/utils/visits.js'

async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10000), cache: 'no-store' })
  if (!response.ok) throw new Error('Stats endpoint returned ' + response.status)
  const data = await response.json()
  return { ...summarizeVisits(data), updated: data.updated }
}

const now = new Date()
const previous = await read('https://' + hostname + '/visitor-stats.json')
  .then(data => Number.isFinite(Date.parse(data.updated)) ? data : null)
  .catch(() => null)
let current
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    current = await read(statsUrl(now))
    break
  } catch (err) {
    console.warn('Visit update attempt', attempt, err.message)
    if (attempt < 3) await pause(1000 * attempt)
  }
}

if (previous && (!current || current.total < previous.total)) {
  console.warn('::warning::Keeping previous snapshot after failed or incomplete response.')
  current = previous
}
if (!current && process.env.GITHUB_EVENT_NAME === 'schedule') {
  throw new Error('No valid visit data. Keeping current deployment.')
}
const changed = current && (current.total !== previous?.total ||
  JSON.stringify(current.byCountry) !== JSON.stringify(previous?.byCountry))
if (current) {
  const updated = changed ? now.toISOString() : previous.updated
  await writeFile('public/visitor-stats.json', JSON.stringify({ ...current, updated }) + '\n')
  console.log('Public map:', current.total, 'views across', Object.keys(current.byCountry).length, 'regions')
} else {
  console.warn('::warning::No visit snapshot available. The site will link to the public report.')
}
if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, 'publish=' + Boolean(changed || process.env.GITHUB_EVENT_NAME !== 'schedule') + '\n')
}
