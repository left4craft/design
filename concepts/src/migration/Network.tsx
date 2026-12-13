import { useState, useMemo } from 'react'
import {
  ActivityList,
  ButtonLink,
  Campfire,
  Panel,
  StatusHero,
  PerformanceChart,
  RefreshBar,
  ServiceRow,
  StatusLegend,
  dayMs,
  type MetricPoint,
  type ServiceDay,
  type ServiceState,
  Callout,
} from '@left4craft/ui'
import { ArrowLeft, BookOpen, Server, Landmark, Globe } from 'lucide-react'
import tree from '@left4craft/ui/assets/survival.png'
import crystal from '@left4craft/ui/assets/creative.png'
import cap from '@left4craft/ui/assets/partygames.png'

const sprite = (src: string) => <img src={src} width={32} alt="" />
const services = [
  { id: 'proxy', name: 'Velocity', icon: <Server />, players: 38 },
  { id: 'hub', name: 'Hub', icon: <Landmark />, players: 3 },
  { id: 'survival', name: 'Survival', icon: sprite(tree), players: 22 },
  { id: 'creative', name: 'Creative', icon: sprite(crystal), players: 5 },
  { id: 'partygames', name: 'Party Games', icon: sprite(cap), players: 8 },
  { id: 'website', name: 'Main website', icon: <Globe />, url: 'https://left4craft.org/' },
  { id: 'wiki', name: 'Wiki', icon: <BookOpen />, url: 'https://wiki.left4craft.org/' },
]
function daysFor(now: number, index: number): ServiceDay[] {
  return Array.from({ length: 90 }, (_, i) => {
    const offline = i === 24 + index || (i === 56 && index < 3) ? 72 : 0
    const lag = i === 72 - index || i === 30 - index * 2 ? 25 : 0
    return {
      date: new Date(now - (89 - i) * dayMs).toISOString().slice(0, 10),
      counts: { online: 1440 - offline - lag, offline, degraded: lag },
    }
  })
}
function history(now: number, range: number, players: number): MetricPoint[] {
  return Array.from({ length: 288 * range + 1 }, (_, i) => {
    const cycle = i / 288
    const n = Math.sin(i * 12.53) * 0.75 + Math.cos(i * 7.7) * 0.46
    const wave = players * (0.68 + 0.3 * Math.cos(cycle * 6.283) + 0.1 * Math.sin(i / 10) + 0.06 * n)
    return [
      now - (range * 288 - i) * 300000,
      Math.round(wave),
      Math.min(20, 20 - (0.1 * Math.abs(n) * wave) / players),
      +(8 + wave * 0.3 + 2 * n).toFixed(1),
    ]
  })
}
export function Network({ id }: { id?: string }) {
  const [now, set] = useState(() => Date.now())
  const [busy, refresh] = useState(false)
  const [range, choose] = useState(1)
  const selected = services.find((s) => s.id === id)
  const points = useMemo(
    () => (selected?.players ? history(now, range, selected.players) : []),
    [selected, range, now],
  )
  const groups = selected
    ? [{ title: 'Availability', rows: [selected] }]
    : [
        { title: 'Minecraft', rows: services.slice(0, 5) },
        { title: 'Websites', rows: services.slice(5) },
      ]
  const state: ServiceState = 'online'
  return (
    <div className="stack">
      {selected && (
        <ButtonLink size="small" href="#status">
          <ArrowLeft size={16} /> All services
        </ButtonLink>
      )}
      <StatusHero
        serviceName={selected?.name}
        readings={(selected ? [selected] : services).map((s) => ({ ...s, state, reason: 'Operational' }))}
        art={<Campfire animated={false} />}
      />
      <RefreshBar
        busy={busy}
        onRefresh={() => {
          refresh(true)
          setTimeout(() => {
            set(Date.now())
            refresh(false)
          }, 500)
        }}
      >
        Sample updated {new Date(now).toLocaleTimeString()}
      </RefreshBar>
      {groups.map((g) => (
        <section key={g.title}>
          <div className="spread section-title">
            <h2>{g.title}</h2>
            <small>90-day uptime</small>
          </div>
          <Panel style={{ padding: 0 }}>
            {g.rows.map((s) => (
              <ServiceRow
                key={s.id}
                name={s.name}
                icon={s.icon}
                players={s.players}
                tps={s.players && s.id !== 'proxy' ? 20 : undefined}
                mspt={selected && s.players && s.id !== 'proxy' ? 14.6 : undefined}
                now={now}
                state={state}
                days={daysFor(now, services.indexOf(s))}
                href={selected ? s.url : '#status/' + s.id}
                external={!!selected}
              />
            ))}
          </Panel>
        </section>
      ))}
      <StatusLegend />
      {selected?.players && (
        <PerformanceChart
          now={now}
          proxy={selected.id === 'proxy'}
          range={range}
          onRange={choose}
          points={points}
        />
      )}
      {(!selected || selected.id === 'survival') && (
        <Callout tone="info" title="Scheduled maintenance">
          Survival backups · Tomorrow, 06:00–06:15 UTC
        </Callout>
      )}
      <Panel>
        <h2>Recent activity</h2>
        <ActivityList
          formatTime={(t) =>
            new Date(t).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
          }
          notices={
            selected && selected.id !== 'survival'
              ? []
              : [
                  {
                    title: 'Performance restored',
                    kind: 'incident',
                    ids: ['Survival'],
                    start: now - 15 * dayMs,
                  },
                ]
          }
        />
      </Panel>
    </div>
  )
}
