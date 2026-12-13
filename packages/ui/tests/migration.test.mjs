import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  availability,
  dayMs,
  summarizeStatus,
  PerformanceChart,
  Cart,
  TextField,
  Pagination,
  Command,
  StatusHero,
  statusLabels,
  ThemeToggle,
  ActivityList,
  StatusWindow,
  ServiceRow,
  ServiceGroup,
  GuideNav,
} from '@left4craft/ui'
const render = (component, props) => renderToStaticMarkup(createElement(component, props))
const now = Date.UTC(2026, 11, 12, 9)
const day = (offset, counts) => ({ date: new Date(now - offset * dayMs).toISOString().slice(0, 10), counts })
test('availability keeps 90 UTC days, excludes unmeasured and planned time and counts lag as available', () => {
  const result = availability(
    [
      day(90, { offline: 99 }),
      day(89, { maintenance: 10 }),
      day(2, { severe: 4, degraded: 6 }),
      day(0, { online: 10, offline: 5, unknown: 30 }),
    ],
    now,
  )
  assert.equal(result.timeline.length, 90)
  assert.equal(result.timeline[0].state, 'maintenance')
  assert.equal(result.timeline[87].state, 'severe')
  assert.equal(result.timeline[88].summary, 'No data')
  assert.equal(result.timeline[89].state, 'offline')
  assert.equal(result.uptime, '80.00%')
  assert.equal(availability([], now).uptime, '—')
})
test('monitor distinguishes network outage, partial outage and stale or missing data', () => {
  const readings = [
    { id: 'proxy', state: 'online', players: 22 },
    { id: 'creative', state: 'offline' },
  ]
  assert.equal(summarizeStatus(readings, 'ready').title, 'Partial outage')
  assert.equal(summarizeStatus([{ id: 'proxy', state: 'offline' }], 'ready').title, 'Network outage')
  assert.equal(summarizeStatus([], 'ready').state, 'unknown')
  const stale = render(StatusHero, { mode: 'stale', readings })
  assert.match(stale, /Status unavailable/)
  assert.match(stale, /data-scene="unknown"/)
  assert.doesNotMatch(stale, /22 online/)
})
test('headers follow the service state and preserve static and custom artwork options', () => {
  for (const state of Object.keys(statusLabels)) {
    const readings = [{ id: 'proxy', state }]
    const header = render(StatusHero, { readings })
    assert.match(header, new RegExp('data-scene="' + state + '"'))
    assert.doesNotMatch(header, /<button/)
    assert.match(render(StatusHero, { readings, animated: false }), /<canvas/)
    assert.doesNotMatch(render(StatusHero, { readings, art: null }), /canvas/)
  }
})
test('theme control names the destination and is safe inside a form', () => {
  const dark = render(ThemeToggle, { theme: 'dark', onChange: () => {} })
  assert.match(dark, /type="button"/)
  assert.match(dark, /aria-label="Toggle color theme"/)
  assert.match(dark, /Switch to light theme/)
  assert.match(render(ThemeToggle, { theme: 'light', onChange: () => {} }), /Switch to dark theme/)
})
test('availability distinguishes zero readings, missing readings and inapplicable metrics', () => {
  const service = { name: 'Hub', state: 'unknown', days: [], now }
  const group = render(ServiceGroup, {
    title: 'Minecraft',
    children: createElement(ServiceRow, { ...service, players: 0, tps: null, mspt: null }),
  })
  assert.match(group, /<h2 id="([^"]+)">Minecraft<\/h2>.*aria-labelledby="\1"/)
  assert.match(group, /90-day uptime/)
  assert.match(group, /0 players · — TPS · — MSPT/)
  assert.match(group, /aria-label="Hub daily availability, last 90 days"/)
  assert.match(render(ServiceRow, { ...service, players: 1, tps: 20 }), /1 player · 20.0 TPS/)
  assert.doesNotMatch(render(ServiceRow, { ...service, name: 'Wiki' }), /player|TPS|MSPT/)
})
test('maintenance windows and activity support resolved services and machine-readable intervals', () => {
  const format = { formatTime: String, serviceName: (id) => (id === 'proxy' ? 'Velocity' : 'Hub') }
  const notice = {
    title: 'Rolling update',
    ids: ['proxy', 'hub'],
    kind: 'maintenance',
    start: now,
    end: now + 60000,
  }
  const window = render(StatusWindow, { notice, ...format })
  assert.match(window, /Maintenance · Rolling update/)
  assert.match(window, /Velocity, Hub/)
  assert.match(window, /dateTime="2026-12-12T09:00:00.000Z"/i)
  assert.match(window, /dateTime="2026-12-12T09:01:00.000Z"/i)
  const incident = { ...notice, kind: 'incident', end: undefined }
  assert.match(render(StatusWindow, { notice: incident, ...format }), /data-tone="warning"/)
  const activity = render(ActivityList, { notices: [incident], ...format })
  assert.match(activity, /Incident · Velocity, Hub/)
  assert.equal(activity.match(/<time /g).length, 1)
})
test('chart handles empty data and draws separate lines across gaps', () => {
  const props = { range: 1, now, onRange: () => {}, points: [] }
  assert.match(render(PerformanceChart, props), /Waiting for five-minute samples/)
  const html = render(PerformanceChart, {
    ...props,
    points: [
      [now - 900000, 10, 20, 7],
      [now - 300000, null, 20, 7],
      [now, 12.6666667, 20, 8],
    ],
  })
  assert.match(html, /h0.1M1000/)
  assert.match(html, /12.67 Players/)
  assert.doesNotMatch(html, /NaN/)
  assert.doesNotMatch(render(PerformanceChart, { ...props, proxy: true }), />TPS</)
})
test('cart renders exact integer subtotal and empty state', () => {
  const props = { format: (n) => '$' + (n / 100).toFixed(2), onQuantity: () => {} }
  assert.match(render(Cart, { ...props, items: [] }), /cart is empty/)
  assert.match(
    render(Cart, { ...props, items: [{ id: '1', name: 'Coins', quantity: 3, unitAmount: 299 }] }),
    /\$8.97/,
  )
})
test('invalid fields associate errors and controls retain accessible labels', () => {
  const input = render(TextField, { label: 'Username', error: 'No match' })
  assert.match(input, /aria-invalid="true"/)
  assert.ok(input.includes('aria-describedby="' + input.match(/id="([^"]+)"/)[1] + '"'))
  assert.match(render(Pagination, { page: 2, pageSize: 5, total: 8, onChange: () => {} }), /6–8 of 8/)
  assert.match(render(Command, { value: '/msg <player>' }), /&lt;player&gt;/)
  assert.match(
    render(GuideNav, {
      groups: [{ label: 'Basics', links: [{ href: '/wiki', label: 'Wiki' }] }],
      active: '/wiki',
    }),
    /aria-current="page"/,
  )
})
