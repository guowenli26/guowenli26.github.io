import assert from 'node:assert/strict'
import test from 'node:test'
import { existsSync, readFileSync } from 'node:fs'
import { countThisPage, hostname, statsUrl, summarizeVisits } from '../src/utils/visits.js'

test('calendar includes the first UTC day, even beyond 30 days', () => {
  assert.match(statsUrl(Date.parse('2026-12-19T23:59Z')), /days=1$/)
  assert.match(statsUrl(Date.parse('2027-01-19T00:00Z')), /days=32$/)
})

test('unlocated views stay in total, only location aggregates reach the map', () => {
  assert.deepEqual(summarizeVisits({total:0}), {total:0, byCountry:{}})
  assert.deepEqual(summarizeVisits({total:8, byCountry:{GB:1,CN:5,'-':1,'us':1},byPage:{'/path':8},byOs:{other:8}}),
    {total:8,byCountry:{CN:5,GB:1}})
  for (const invalid of [{}, {total:2,byCountry:{ES:3}}, {total:-1}, {total:1,byCountry:{IT:-1}}, {total:'1'}]) {
    assert.throws(()=>summarizeVisits(invalid))
  }
})

test('count eligible public views only and respect privacy preferences', () => {
  const live = {hostname,protocol:'https:'}
  assert.equal(countThisPage(live, {}), true)
  for (const prefs of [{globalPrivacyControl:true},{doNotTrack:'1'},{webdriver:true}]) {
    assert.equal(countThisPage(live, prefs), false)
  }
  assert.equal(countThisPage({...live,hostname:'localhost'}, {}), false)
  assert.equal(countThisPage({...live,protocol:'http:'}, {}), false)
})

test('each university has a local seal and awards are visible', () => {
  const config = name => JSON.parse(readFileSync('config/'+name+'.json','utf8'))
  const schools = config('education').items
  assert.equal(new Set(schools.map(x=>x.logo)).size, schools.length)
  schools.forEach(item=>assert.ok(existsSync('public'+item.logo)))
  assert.ok(config('awards').enabled && config('awards').items.length)
})
