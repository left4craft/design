import { useState, type ReactNode } from 'react'
import { Check, Minus, Plus, Trash2, ArrowUpRight } from 'lucide-react'
import { Button, Panel } from './core.js'
import { Checkbox, Feedback, PlayerIdentity, TextField, type NavItem } from './patterns.js'

export function AccountBar({
  user,
  links = [],
  onLogin,
  onLogout,
  loading,
}: {
  user?: { name: string; src?: string }
  links?: NavItem[]
  onLogin: () => void
  onLogout: () => void
  loading?: boolean
}) {
  return (
    <div className="l4c-account">
      {loading ? (
        <span role="status">Checking account…</span>
      ) : user ? (
        <>
          <PlayerIdentity {...user} />
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <button type="button" onClick={onLogout}>
            Log out
          </button>
        </>
      ) : (
        <Button size="small" onClick={onLogin}>
          Log in
        </Button>
      )}
    </div>
  )
}

export function LoginForm({
  onEmail,
  provider,
  pending,
  error,
}: {
  onEmail: (email: string) => void
  provider?: ReactNode
  pending?: boolean
  error?: string
}) {
  return (
    <form
      className="l4c-form"
      onSubmit={(e) => {
        e.preventDefault()
        onEmail(String(new FormData(e.currentTarget).get('email')))
      }}
    >
      <TextField
        label="Email address"
        autoComplete="email"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        error={error}
      />
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Email me a sign-in link'}
      </Button>
      {provider && (
        <>
          <span>or</span>
          {provider}
        </>
      )}
    </form>
  )
}
export function ProductCard({
  name,
  art,
  price,
  description,
  perks,
  children,
}: {
  name: string
  art?: ReactNode
  price: ReactNode
  description?: ReactNode
  perks?: string[]
  children: ReactNode
}) {
  return (
    <Panel className="l4c-product">
      {art}
      <h3>{name}</h3>
      <strong>{price}</strong>
      {description && <p>{description}</p>}
      {perks && (
        <ul>
          {perks.map((p) => (
            <li key={p}>
              <Check size={16} />
              {p}
            </li>
          ))}
        </ul>
      )}
      <div>{children}</div>
    </Panel>
  )
}
export function QuantityInput({
  name,
  quantity,
  onChange,
  max = 99,
}: {
  name: string
  quantity: number
  onChange: (n: number) => void
  max?: number
}) {
  return (
    <div className="l4c-quantity" role="group" aria-label={name + ' quantity'}>
      <button
        type="button"
        disabled={quantity <= 1}
        aria-label={'Decrease ' + name}
        onClick={() => onChange(quantity - 1)}
      >
        <Minus size={16} />
      </button>
      <output>{quantity}</output>
      <button
        type="button"
        disabled={quantity >= max}
        aria-label={'Increase ' + name}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}
export type CartItem = { id: string; name: string; unitAmount: number; quantity: number; max?: number }
export function Cart({
  items,
  onQuantity,
  format,
  children,
}: {
  items: CartItem[]
  onQuantity: (id: string, quantity: number) => void
  format: (amount: number) => string
  children?: ReactNode
}) {
  if (!items.length)
    return (
      <Feedback state="empty" title="Your cart is empty">
        Add an item to get started.
      </Feedback>
    )
  return (
    <div className="l4c-cart">
      {items.map((item) => (
        <div key={item.id}>
          <span>
            {item.name}
            <small>{format(item.unitAmount)} each</small>
          </span>
          <QuantityInput {...item} onChange={(n) => onQuantity(item.id, n)} />
          <strong>{format(item.quantity * item.unitAmount)}</strong>
          <button type="button" aria-label={'Remove ' + item.name} onClick={() => onQuantity(item.id, 0)}>
            <Trash2 size={17} />
          </button>
        </div>
      ))}
      <footer>
        <span>Subtotal</span>
        <strong>{format(items.reduce((sum, item) => sum + item.unitAmount * item.quantity, 0))}</strong>
      </footer>
      {children}
    </div>
  )
}
export type Recipient = { name: string; uuid: string; src?: string; skin?: ReactNode }
export function RecipientForm({
  lookup,
  onConfirm,
  terms,
  pending,
  submitLabel = 'Continue to checkout',
}: {
  lookup: (name: string) => Promise<Recipient>
  onConfirm: (recipient: Recipient) => void
  terms: ReactNode
  pending?: boolean
  submitLabel?: string
}) {
  const [recipient, set] = useState<Recipient>()
  const [checking, busy] = useState(false)
  const [error, fail] = useState('')
  return (
    <form
      className="l4c-form"
      onSubmit={async (e) => {
        e.preventDefault()
        if (checking || pending) return
        if (recipient) {
          onConfirm(recipient)
          return
        }
        const name = String(new FormData(e.currentTarget).get('username')).trim()
        fail('')
        busy(true)
        try {
          set(await lookup(name))
        } catch {
          fail('Could not verify this player. Check the username and try again.')
        } finally {
          busy(false)
        }
      }}
    >
      <TextField
        label="Minecraft username"
        name="username"
        required
        minLength={1}
        pattern="[A-Za-z0-9_]{1,16}"
        maxLength={16}
        readOnly={checking || pending}
        onChange={() => {
          set(undefined)
          fail('')
        }}
        error={error}
      />
      {recipient && (
        <>
          <PlayerIdentity name={recipient.name} detail={recipient.uuid} src={recipient.src} />
          {recipient.skin}
          <Checkbox required disabled={pending}>
            This is the correct Minecraft account
          </Checkbox>
          <Checkbox required disabled={pending}>
            {terms}
          </Checkbox>
        </>
      )}
      <Button type="submit" disabled={checking || pending}>
        {checking ? 'Checking…' : pending ? 'Please wait…' : recipient ? submitLabel : 'Check username'}
      </Button>
    </form>
  )
}

export function VoteList({
  sites,
  visited,
  onVisit,
}: {
  sites: NavItem[]
  visited: readonly string[]
  onVisit: (site: NavItem) => void
}) {
  return (
    <div className="l4c-votes">
      <progress
        value={sites.filter((s) => visited.includes(s.href)).length}
        max={sites.length || 1}
        aria-label="Sites opened"
      />
      {sites.map((s) => (
        <a href={s.href} key={s.href} target="_blank" rel="noreferrer" onClick={() => onVisit(s)}>
          {s.label}
          {visited.includes(s.href) ? (
            <span>
              Opened <Check size={16} />
            </span>
          ) : (
            <ArrowUpRight size={18} />
          )}
        </a>
      ))}
    </div>
  )
}
