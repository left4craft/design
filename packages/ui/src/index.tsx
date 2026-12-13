import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { ArrowUpRight, Check, Copy, Search } from 'lucide-react'

export { Campfire } from './Campfire.js'

type Action = {
  variant?: 'primary' | 'secondary'
  size?: 'regular' | 'small'
}
function classes(...values: (string | undefined)[]) {
  return values.filter(Boolean).join(' ')
}

export function Button({
  variant = 'primary',
  size = 'regular',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & Action) {
  return (
    <button
      className={classes('l4c-button', className)}
      type={type}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  )
}

export function ButtonLink({
  variant = 'secondary',
  size = 'regular',
  className,
  ...props
}: ComponentProps<'a'> & Action & { href: string }) {
  return <a className={classes('l4c-button', className)} data-variant={variant} data-size={size} {...props} />
}

export function Panel({ className, ...props }: ComponentProps<'section'>) {
  return <section className={classes('l4c-panel', className)} {...props} />
}

export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return <span className={classes('l4c-badge', className)} {...props} />
}

export function SearchField({
  label,
  className,
  ...props
}: Omit<ComponentProps<'input'>, 'type'> & { label: string }) {
  return (
    <label className={classes('l4c-search', className)}>
      <Search size={19} aria-hidden />
      <input type="search" aria-label={label} {...props} />
    </label>
  )
}

export function ServerAddress({
  address = 'mc.left4craft.org',
  className,
}: {
  address?: string
  className?: string
}) {
  const [status, setStatus] = useState('Copy IP')
  const field = useRef<HTMLElement>(null)
  useEffect(() => {
    if (status === 'Copy IP') return
    const timer = setTimeout(() => setStatus('Copy IP'), 3000)
    return () => clearTimeout(timer)
  }, [status])
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('Copied!')
    } catch {
      if (field.current) window.getSelection()?.selectAllChildren(field.current)
      setStatus('Copy manually')
    }
  }
  return (
    <div className={classes('l4c-address', className)}>
      <code ref={field}>{address}</code>
      <button type="button" onClick={copy} aria-live="polite">
        {status === 'Copied!' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
        {status}
      </button>
    </div>
  )
}

export type GameMode = 'survival' | 'creative' | 'partygames'
export function ModeSprite({ mode }: { mode: GameMode }) {
  return <span className="l4c-sprite" aria-hidden data-mode={mode} />
}

export function GameModeCard({
  mode,
  name,
  className,
  children,
  ...props
}: Omit<ComponentProps<'a'>, 'name'> & { mode: GameMode; name: string; href: string; children: ReactNode }) {
  return (
    <a className={classes('l4c-panel', 'l4c-mode', className)} {...props}>
      <ModeSprite mode={mode} />
      <h3>{name}</h3>
      <p>{children}</p>
      <ArrowUpRight aria-hidden size={31} />
    </a>
  )
}

export function StoreBanner({
  title = 'Server store',
  subtitle = 'Help keep Left4Craft free to play.',
  className,
}: {
  title?: string
  subtitle?: string
  className?: string
}) {
  return (
    <section className={classes('l4c-market', className)}>
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  )
}
