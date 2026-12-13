import { useEffect, useState, type ReactNode } from 'react'
import { Button } from './core.js'
import { DataTable, Feedback, PlayerIdentity } from './patterns.js'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type ModerationRecord = {
  id: string
  name: string
  actor: string
  type: string
  reason: string
  date: string
  expires: string
  src?: string
}
export function ModerationTable<T extends ModerationRecord>({
  rows,
  onDetails,
}: {
  rows: T[]
  onDetails: (record: T) => void
}) {
  return (
    <DataTable caption="Moderation records">
      <thead>
        <tr>
          {['Player', 'Type', 'Reason', 'Issued by', 'Date', 'Expires', 'Record'].map((c) => (
            <th key={c} scope="col">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>
              <PlayerIdentity name={r.name} src={r.src} />
            </td>
            <td>{r.type}</td>
            <td>{r.reason}</td>
            <td>{r.actor}</td>
            <td>{r.date}</td>
            <td>{r.expires}</td>
            <td>
              <Button size="small" variant="secondary" onClick={() => onDetails(r)}>
                Details
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </DataTable>
  )
}

export type Purchase = {
  id: string
  date: string
  name: string
  total: string
  refund: string
  receipt: ReactNode
}
export function PurchaseHistory({ orders }: { orders: Purchase[] }) {
  if (!orders.length) return <Feedback state="empty" title="No one-time purchases yet" />
  return (
    <DataTable caption="One-time purchases">
      <thead>
        <tr>
          {['Time', 'Purchase', 'Total', 'Refund', 'Receipt'].map((s) => (
            <th key={s} scope="col">
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {orders.map((p) => (
          <tr key={p.id}>
            <td>{p.date}</td>
            <td>{p.name}</td>
            <td>{p.total}</td>
            <td>{p.refund}</td>
            <td>{p.receipt}</td>
          </tr>
        ))}
      </tbody>
    </DataTable>
  )
}

export function ElapsedTime({ since }: { since: number }) {
  const [at, set] = useState<number>()
  useEffect(() => {
    const tick = () => set(Date.now())
    tick()
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [])
  const s = Math.max(0, Math.floor(((at ?? since) - since) / 1000))
  return (
    <span role="timer" style={{ fontVariantNumeric: 'tabular-nums' }}>
      {at &&
        Math.floor(s / 86400) +
          ' days · ' +
          (Math.floor(s / 3600) % 24) +
          'h ' +
          (Math.floor(s / 60) % 60) +
          'm ' +
          (s % 60) +
          's'}
    </span>
  )
}

export function Gallery({
  label,
  slides,
}: {
  label: string
  slides: { src: string; alt: string; caption?: ReactNode }[]
}) {
  const [index, change] = useState(0)
  const slide = slides[index] ?? slides[0]
  if (!slide) return null
  return (
    <figure className="l4c-gallery" aria-label={label}>
      <img src={slide.src} alt={slide.alt} />
      <figcaption>
        {slides.length > 1 && (
          <Button
            size="small"
            variant="secondary"
            aria-label="Previous image"
            onClick={() => change((index + slides.length - 1) % slides.length)}
          >
            <ChevronLeft size={17} />
          </Button>
        )}
        <span aria-live="polite">{slide.caption ?? slide.alt}</span>
        {slides.length > 1 && (
          <Button
            size="small"
            variant="secondary"
            aria-label="Next image"
            onClick={() => change((index + 1) % slides.length)}
          >
            <ChevronRight size={17} />
          </Button>
        )}
      </figcaption>
    </figure>
  )
}
