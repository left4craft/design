import { useId, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  ChevronRight,
  Clock3,
  RefreshCw,
  Activity,
  CircleCheck,
  Radio,
  Users,
} from 'lucide-react'
import { Panel } from './core.js'
import { StatusLandscape } from './StatusLandscape.js'
import { Callout, PageTitle, Feedback, SegmentedControl, SelectField } from './patterns.js'

export const statusLabels = {
  online: 'Operational',
  degraded: 'Degraded',
  severe: 'Severe lag',
  offline: 'Offline',
  maintenance: 'Maintenance',
  unknown: 'Unknown',
}
export type ServiceState = keyof typeof statusLabels
export type ServiceDay = { date: string; counts: Partial<Record<ServiceState, number>> }
export type MetricPoint = [time: number, players: number | null, tps: number | null, mspt: number | null]
export type StatusNotice = {
  start: number
  end?: number
  ids: string[]
  title: string
  kind: 'incident' | 'maintenance'
}
const priority: ServiceState[] = ['offline', 'severe', 'degraded', 'unknown', 'maintenance', 'online']
export const dayMs = 86400000

export function availability(days: ServiceDay[], now: number) {
  const records = new Map(days.map((d) => [d.date, d.counts]))
  let up = 0,
    down = 0
  const timeline = Array.from({ length: 90 }, (_, i) => {
    const date = new Date(now - (89 - i) * dayMs).toISOString().slice(0, 10)
    const c = records.get(date)
    const state = priority.find((key) => c?.[key])
    if (c) {
      up += (c.online ?? 0) + (c.degraded ?? 0) + (c.severe ?? 0)
      down += c.offline ?? 0
    }
    const summary = state
      ? priority
          .filter((k) => c?.[k])
          .map((k) => c?.[k] + ' min ' + statusLabels[k].toLowerCase())
          .join(', ')
      : 'No data'
    return { date, state, summary }
  })
  return { timeline, uptime: up + down ? ((100 * up) / (up + down)).toFixed(2) + '%' : '—' }
}

export function StatusBadge({ state, reason }: { state: ServiceState; reason?: string }) {
  return (
    <span className="l4c-state" data-state={state} title={reason}>
      <i />
      {statusLabels[state]}
    </span>
  )
}
export function StatusLegend() {
  return (
    <div className="l4c-legend">
      {(Object.keys(statusLabels) as ServiceState[]).map((s) => (
        <StatusBadge key={s} state={s} />
      ))}
    </div>
  )
}

function Scrubber({
  count,
  valueAt,
  indexAt,
  label,
  children,
}: {
  count: number
  valueAt: (index: number) => string
  indexAt?: (ratio: number) => number
  label: string
  children: (index: number) => ReactNode
}) {
  const [at, set] = useState<number>()
  const [hover, show] = useState(false)
  const [focused, focus] = useState(false)
  const last = count - 1
  const index = Math.min(last, at ?? last)
  const active = focused || hover
  return (
    <div className="l4c-scrub" onPointerLeave={() => show(false)}>
      {children(active ? index : -1)}
      <input
        type="range"
        min={0}
        max={last}
        value={index}
        aria-label={label}
        aria-valuetext={valueAt(index)}
        onChange={(e) => set(+e.target.value)}
        onFocus={() => focus(true)}
        onBlur={() => focus(false)}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
          set(indexAt ? indexAt(ratio) : Math.round(ratio * last))
          show(true)
        }}
      />
      {active && (
        <span
          aria-hidden
          className="l4c-tip"
          style={{ left: index < last / 3 ? 0 : 'auto', right: index > (last * 2) / 3 ? 0 : 'auto' }}
        >
          {valueAt(index)}
        </span>
      )}
    </div>
  )
}

export function UptimeBar({ days, now, label }: { days: ServiceDay[]; now: number; label: string }) {
  const { timeline, uptime } = availability(days, now)
  return (
    <div className="l4c-uptime">
      <Scrubber
        label={label + ' daily availability, last 90 days'}
        count={timeline.length}
        valueAt={(i) => timeline[i].date + ' UTC · ' + timeline[i].summary}
      >
        {(index) => (
          <div className="l4c-bars">
            {timeline.map((d, i) => (
              <i key={d.date} data-state={d.state} data-active={index === i} />
            ))}
          </div>
        )}
      </Scrubber>
      <strong>{uptime}</strong>
    </div>
  )
}
export function ServiceGroup({ title, children }: { title: string; children: ReactNode }) {
  const id = useId()
  return (
    <div className="l4c-service-group">
      <div>
        <h2 id={id}>{title}</h2>
        <small>90-day uptime</small>
      </div>
      <Panel aria-labelledby={id}>{children}</Panel>
    </div>
  )
}

// Decorative companion to a service name. New services default to the campfire.
export function ServiceSprite({ service }: { service: string }) {
  return <span className="l4c-sprite" aria-hidden data-service={service} />
}

export function ServiceRow({
  icon,
  name,
  state,
  href,
  external,
  reason,
  days,
  now,
  players,
  tps,
  mspt,
}: {
  icon: ReactNode
  name: string
  href?: string
  external?: boolean
  reason?: string
  state: ServiceState
  days: ServiceDay[]
  now: number
  // Omit metrics that don't apply. Null marks an expected but unavailable reading.
  players?: number | null
  tps?: number | null
  mspt?: number | null
}) {
  const detail = [
    players !== undefined && (players ?? '—') + (players === 1 ? ' player' : ' players'),
    tps !== undefined && (tps?.toFixed(1) ?? '—') + ' TPS',
    mspt !== undefined && (mspt?.toFixed(1) ?? '—') + ' MSPT',
  ]
    .filter(Boolean)
    .join(' · ')
  const body = (
    <>
      <i aria-hidden>{icon}</i>
      <span>
        {name}
        {detail && <small>{detail}</small>}
      </span>
      {href && (external ? <ArrowUpRight size={16} aria-hidden /> : <ChevronRight size={16} aria-hidden />)}
    </>
  )
  return (
    <div className="l4c-service">
      {href ? <a href={href}>{body}</a> : <div>{body}</div>}
      <StatusBadge state={state} reason={reason} />
      <UptimeBar days={days} label={name} now={now} />
    </div>
  )
}
export function RefreshBar({
  children,
  busy,
  onRefresh,
}: {
  children: ReactNode
  busy: boolean
  onRefresh: () => void
}) {
  return (
    <div className="l4c-refresh">
      <span>
        <Clock3 size={16} />
        {children}
      </span>
      <button type="button" disabled={busy} aria-busy={busy} onClick={onRefresh}>
        <RefreshCw size={15} aria-hidden />
        {busy ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  )
}
type NoticeFormat = {
  formatTime: (time: number) => string
  serviceName?: (id: string) => string
}
function NoticeTime({ notice, formatTime }: { notice: StatusNotice } & Pick<NoticeFormat, 'formatTime'>) {
  const time = (at: number) => <time dateTime={new Date(at).toISOString()}>{formatTime(at)}</time>
  return (
    <span className="l4c-notice-time">
      {time(notice.start)}
      {notice.end != null && <> – {time(notice.end)}</>}
    </span>
  )
}

export function StatusWindow({
  notice,
  formatTime,
  serviceName = (id) => id,
}: { notice: StatusNotice } & NoticeFormat) {
  const maintenance = notice.kind === 'maintenance'
  return (
    <Callout
      tone={maintenance ? 'info' : 'warning'}
      title={(maintenance ? 'Maintenance' : 'Incident') + ' · ' + notice.title}
    >
      <NoticeTime notice={notice} formatTime={formatTime} />
      {' · ' + notice.ids.map(serviceName).join(', ')}
    </Callout>
  )
}

export function ActivityList({
  notices,
  empty = 'No incidents reported',
  formatTime,
  serviceName = (id) => id,
}: NoticeFormat & {
  notices: StatusNotice[]
  empty?: string
}) {
  return (
    <div className="l4c-activity">
      {notices.length ? (
        notices.map((n) => (
          <div key={n.start + n.title}>
            <Activity size={18} aria-hidden />
            <span>
              {n.title}
              <small>
                {n.kind === 'maintenance' ? 'Maintenance' : 'Incident'} · {n.ids.map(serviceName).join(', ')}
              </small>
            </span>
            <NoticeTime notice={n} formatTime={formatTime} />
          </div>
        ))
      ) : (
        <p>{empty}</p>
      )}
    </div>
  )
}

const metrics = ['Players', 'TPS', 'MSPT']
const ranges = [1, 7, 30, 90].map((value) => ({ value, label: value === 1 ? '24h' : value + 'd' }))
export function PerformanceChart({
  points,
  range,
  onRange,
  now,
  proxy,
  loading,
  error,
}: {
  points: MetricPoint[]
  range: number
  onRange: (days: number) => void
  now: number
  proxy?: boolean
  loading?: boolean
  error?: string
}) {
  const [selected, select] = useState(1)
  const field = proxy ? 1 : selected
  const id = useId()
  const duration = range * dayMs
  const start = now - duration
  const samples = points.filter((p) => p[0] >= start && p[0] <= now)
  const data = samples.map((p) => p[field]).filter((n): n is number => n != null)
  const low = field === 2 ? Math.floor(Math.min(17, ...data)) : 0
  const high = Math.ceil(Math.max(field === 2 ? 20.5 : 1, ...data))
  const x = (time: number) => (1000 * (time - start)) / duration
  const y = (value: number) => 180 - (180 * (value - low)) / (high - low)
  const format = new Intl.DateTimeFormat('en', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
  const label = metrics[field - 1]
  // Align pointer inspection with the time axis, including gaps in monitoring.
  function nearest(ratio: number) {
    const time = start + ratio * duration
    let left = 0,
      right = samples.length - 1
    while (left < right) {
      const mid = (left + right) >>> 1
      if (samples[mid][0] < time) left = mid + 1
      else right = mid
    }
    return left && time - samples[left - 1][0] < samples[left][0] - time ? left - 1 : left
  }
  const paths: string[] = []
  let previous = 0
  for (const p of samples) {
    const v = p[field]
    if (v == null) {
      previous = 0
      continue
    }
    const move = !previous || p[0] - previous > 600000
    paths.push((move ? 'M' : 'L') + x(p[0]) + ',' + y(v) + (move ? 'h0.1' : ''))
    previous = p[0]
  }
  return (
    <Panel className="l4c-plot">
      <div>
        <SelectField label="Metric" value={field} onChange={(e) => select(+e.target.value)}>
          {metrics.slice(0, proxy ? 1 : 3).map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </SelectField>
        <SegmentedControl label="Time range" options={ranges} value={range} onChange={onRange} />
      </div>
      {loading ? (
        <Feedback state="loading" title="Loading samples…" />
      ) : error ? (
        <Feedback state="error" title={error} />
      ) : !data.length ? (
        <Feedback state="empty" title="Waiting for five-minute samples" />
      ) : (
        <figure>
          <figcaption id={id}>{label} · UTC</figcaption>
          <div className="l4c-axis">
            <span>{high}</span>
            <span>{(high + low) / 2}</span>
            <span>{low}</span>
          </div>
          <Scrubber
            key={range + '-' + field}
            label={label + ' history'}
            count={samples.length}
            indexAt={nearest}
            valueAt={(i) => {
              const value = samples[i][field]
              const reading = value == null ? 'No data' : Number(value.toFixed(2)) + ' ' + label
              return format.format(samples[i][0]) + ' UTC · ' + reading
            }}
          >
            {(i) => (
              <svg role="img" aria-labelledby={id} viewBox="0 0 1000 180" preserveAspectRatio="none">
                <path d="M0 0H1000M0 90H1000M0 180H1000" stroke="var(--l4c-rule)" />
                <path
                  d={paths.join('')}
                  stroke="var(--l4c-success)"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                {i >= 0 && (
                  <path d={'M' + x(samples[i][0]) + ' 0v180'} stroke="var(--l4c-accent)" strokeWidth="2" />
                )}
              </svg>
            )}
          </Scrubber>
          <div className="l4c-dates">
            {[0, 0.5, 1].map((t) => (
              <span key={t}>
                {range === 1
                  ? new Date(start + t * duration).toISOString().slice(11, 16)
                  : new Date(start + t * duration).toISOString().slice(5, 10)}
              </span>
            ))}
          </div>
        </figure>
      )}
    </Panel>
  )
}

export type MonitorReading = {
  id: string
  state: ServiceState
  reason: string
  players?: number
  tps?: number
  mspt?: number
}
export function summarizeStatus(readings: MonitorReading[], mode: 'loading' | 'stale' | 'ready') {
  if (mode !== 'ready')
    return {
      state: 'unknown' as const,
      title: mode === 'loading' ? 'Checking services…' : 'Status unavailable',
    }
  const state = priority.find((s) => readings.some((r) => r.state === s)) ?? 'unknown'
  const titles = {
    online: 'All systems operational',
    offline: readings.some((r) => r.id === 'proxy' && r.state === 'offline')
      ? 'Network outage'
      : 'Partial outage',
    severe: 'Severe lag',
    degraded: 'Degraded performance',
    unknown: 'Monitoring impaired',
    maintenance: 'Scheduled maintenance',
  }
  return { state, title: titles[state] }
}

export function StatusHero({
  readings,
  mode = 'ready',
  serviceName,
  art,
  animated = true,
}: {
  readings: MonitorReading[]
  mode?: 'loading' | 'ready' | 'stale'
  serviceName?: string
  art?: ReactNode
  animated?: boolean
}) {
  const { title, state } = summarizeStatus(readings, mode)
  const selected = serviceName ? readings[0] : readings.find((r) => r.id === 'proxy')
  const status =
    mode === 'loading'
      ? 'Waiting for monitor'
      : mode === 'stale'
        ? 'No fresh readings'
        : serviceName
          ? (selected?.reason ?? 'No data')
          : readings.filter((r) => r.state === 'online').length + ' of ' + readings.length + ' operational'
  return (
    <section className="l4c-status-hero" data-state={state} aria-live="polite">
      {art === undefined ? <StatusLandscape state={state} animated={animated} /> : art}
      <div>
        <PageTitle
          eyebrow={
            <>
              <Radio size={16} />
              {serviceName ? 'Service status' : 'Network status'}
            </>
          }
        >
          {mode === 'ready' && serviceName ? serviceName : title}
        </PageTitle>
        <div>
          <span>
            {state === 'online' ? <CircleCheck size={17} /> : <Activity size={17} />}
            {status}
          </span>
          {mode === 'ready' && selected?.players != null && (
            <span>
              <Users size={17} />
              {selected.players} online
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
