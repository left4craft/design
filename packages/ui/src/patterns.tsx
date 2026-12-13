import { useId, useRef, useState, useEffect, type ComponentProps, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Info,
  Menu,
  Moon,
  Search,
  Sun,
  TriangleAlert,
  X,
  CircleCheck,
  Lightbulb,
  Quote,
  MessageCircleQuestion,
  LoaderCircle,
} from 'lucide-react'
import { Button, SearchField } from './core.js'

export type NavItem = { label: string; href: string }
type Navigation = { links: NavItem[]; active?: string }

export type ColorTheme = 'dark' | 'light'
export function ThemeToggle({
  theme,
  onChange,
}: {
  theme: ColorTheme
  onChange: (theme: ColorTheme) => void
}) {
  const next = theme === 'dark' ? 'light' : 'dark'
  const Icon = next === 'light' ? Sun : Moon
  return (
    <button
      type="button"
      className="l4c-theme-toggle"
      aria-label="Toggle color theme"
      title={'Switch to ' + next + ' theme'}
      onClick={() => onChange(next)}
    >
      <Icon size={19} aria-hidden />
    </button>
  )
}

export function SiteHeader({
  brand,
  href = '/',
  links,
  active,
  actions,
}: { brand: ReactNode; href?: string; actions?: ReactNode } & Navigation) {
  const [open, set] = useState(false)
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  return (
    <header
      className="l4c-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          set(false)
          trigger.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) set(false)
      }}
    >
      <nav aria-label="Main">
        <a href={href} className="l4c-brand" onClick={() => set(false)}>
          {brand}
        </a>
        <button
          type="button"
          ref={trigger}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id={id} data-open={open}>
          {links.map((link) => (
            <a
              key={link.href}
              aria-current={link.href === active ? 'page' : undefined}
              href={link.href}
              onClick={() => set(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        {actions && <aside>{actions}</aside>}
      </nav>
    </header>
  )
}
export function SiteFooter({ links, children }: Navigation & { children: ReactNode }) {
  return (
    <footer className="l4c-footer">
      <nav aria-label="Footer">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      {children}
    </footer>
  )
}
export function PageTitle({
  eyebrow,
  children,
  description,
}: {
  eyebrow?: ReactNode
  children: ReactNode
  description?: ReactNode
}) {
  return (
    <div className="l4c-title">
      {eyebrow && <span>{eyebrow}</span>}
      <h1>{children}</h1>
      {description && <p>{description}</p>}
    </div>
  )
}
export function PlayerIdentity({ name, src, detail }: { name: string; src?: string; detail?: ReactNode }) {
  return (
    <span className="l4c-player">
      {src && <img width="36" height="36" alt="" src={src} />}
      <span>
        {name}
        {detail && <small>{detail}</small>}
      </span>
    </span>
  )
}

type FieldProps = { label: string; help?: string; error?: string }
function describe({ label, help, error }: FieldProps, id: string) {
  const message = error || help
  return {
    text: (
      <>
        <span>{label}</span>
        {message && (
          <small id={id} role={error ? 'alert' : undefined}>
            {message}
          </small>
        )}
      </>
    ),
    attributes: {
      'aria-label': label,
      'aria-describedby': message ? id : undefined,
      'aria-invalid': error ? true : undefined,
    },
  }
}
export function TextField({ label, help, error, ...props }: FieldProps & ComponentProps<'input'>) {
  const { text, attributes } = describe({ label, help, error }, useId())
  return (
    <label className="l4c-field">
      {text}
      <input {...attributes} {...props} />
    </label>
  )
}
export function SelectField({ label, help, error, ...props }: FieldProps & ComponentProps<'select'>) {
  const { text, attributes } = describe({ label, help, error }, useId())
  return (
    <label className="l4c-field">
      {text}
      <select {...attributes} {...props} />
    </label>
  )
}
export function Checkbox({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label className="l4c-check">
      <input type="checkbox" {...props} />
      <span>{children}</span>
    </label>
  )
}
export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  label: string
}) {
  return (
    <div className="l4c-segments" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          onClick={() => onChange(o.value)}
          aria-pressed={o.value === value}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const dialog = ref.current!
    if (open) dialog.showModal()
    return () => dialog.close()
  }, [open])
  return (
    <dialog
      className="l4c-modal"
      ref={ref}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div>
        <header>
          <h2 id={id}>{title}</h2>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}

const notices = {
  info: Info,
  hint: Lightbulb,
  warning: TriangleAlert,
  error: TriangleAlert,
  success: CircleCheck,
  question: MessageCircleQuestion,
  quote: Quote,
}
export function Callout({
  tone = 'info',
  title,
  children,
}: {
  tone?: keyof typeof notices
  title?: ReactNode
  children: ReactNode
}) {
  const Icon = notices[tone]
  return (
    <aside className="l4c-callout" data-tone={tone} role={tone === 'error' ? 'alert' : undefined}>
      <Icon size={20} aria-hidden />
      <div>
        {title && <strong>{title}</strong>}
        {children}
      </div>
    </aside>
  )
}
export function Feedback({
  state,
  title,
  children,
  retry,
}: {
  state: 'loading' | 'error' | 'empty' | 'success'
  title: string
  children?: ReactNode
  retry?: () => void
}) {
  const Icon = { loading: LoaderCircle, error: TriangleAlert, empty: Search, success: Check }[state]
  return (
    <div className="l4c-feedback" data-state={state} role={state === 'error' ? 'alert' : 'status'}>
      <Icon aria-hidden />
      <strong>{title}</strong>
      {children}
      {retry && (
        <Button onClick={retry} size="small">
          Try again
        </Button>
      )}
    </div>
  )
}
export function Disclosure({
  summary,
  children,
  ...props
}: { summary: ReactNode } & ComponentProps<'details'>) {
  return (
    <details className="l4c-disclosure" {...props}>
      <summary>
        {summary}
        <ChevronDown aria-hidden size={18} />
      </summary>
      <div>{children}</div>
    </details>
  )
}
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="l4c-steps">
      {items.map((item, i) => (
        <li key={i}>
          <span aria-hidden>{i + 1}</span>
          <div>{item}</div>
        </li>
      ))}
    </ol>
  )
}

export function DataTable({ caption, children, ...props }: { caption: string } & ComponentProps<'table'>) {
  return (
    <div className="l4c-table" role="region" aria-label={caption} tabIndex={0}>
      <table {...props}>
        <caption>{caption}</caption>
        {children}
      </table>
    </div>
  )
}
export function Pagination({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number
  pageSize: number
  total: number
  onChange: (page: number) => void
}) {
  const last = Math.min(page * pageSize, total)
  return (
    <nav className="l4c-pager" aria-label="Pagination">
      <span aria-live="polite">
        {total ? (page - 1) * pageSize + 1 : 0}–{last} of {total}
      </span>
      <Button
        size="small"
        variant="secondary"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous page"
      >
        <ArrowLeft size={16} />
      </Button>
      <Button
        size="small"
        variant="secondary"
        disabled={last >= total}
        onClick={() => onChange(page + 1)}
        aria-label="Next page"
      >
        <ArrowRight size={16} />
      </Button>
    </nav>
  )
}
export function Breadcrumbs({ links }: Navigation) {
  return (
    <nav className="l4c-crumbs" aria-label="Breadcrumbs">
      {links.map((link, i) => (
        <span key={link.href}>
          {i > 0 && <ChevronRight size={14} aria-hidden />}
          <a href={link.href} aria-current={i === links.length - 1 ? 'page' : undefined}>
            {link.label}
          </a>
        </span>
      ))}
    </nav>
  )
}
export function GuideNav({
  groups,
  active,
}: {
  groups: { label: string; links: (NavItem & { keywords?: string })[] }[]
  active?: string
}) {
  const [query, setQuery] = useState('')
  const filtered = groups
    .map((g) => ({
      ...g,
      links: g.links.filter((l) =>
        [l.label, g.label, l.keywords].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
      ),
    }))
    .filter((g) => g.links.length)
  return (
    <nav className="l4c-guides" aria-label="Guides">
      <SearchField
        label="Search guides"
        placeholder="Search guides"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {filtered.map((g) => (
        <section key={g.label}>
          <strong>{g.label}</strong>
          {g.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setQuery('')}
              aria-current={l.href === active ? 'page' : undefined}
            >
              {l.label}
            </a>
          ))}
        </section>
      ))}
      {!filtered.length && <p role="status">No matching guides.</p>}
    </nav>
  )
}
export function Contents({ links, active }: Navigation) {
  return (
    <nav className="l4c-contents" aria-label="On this page">
      <strong>On this page</strong>
      {links.map((l) => (
        <a key={l.href} href={l.href} aria-current={active === l.href ? 'location' : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}
export function Article({
  children,
  updated,
  editHref,
  previous,
  next,
}: {
  children: ReactNode
  updated?: ReactNode
  editHref?: string
  previous?: NavItem
  next?: NavItem
}) {
  return (
    <article className="l4c-article">
      {children}
      {(updated || editHref) && (
        <footer>
          {updated}
          {editHref && <a href={editHref}>Edit this page</a>}
        </footer>
      )}
      {(previous || next) && (
        <nav aria-label="Related guides">
          {previous && (
            <a href={previous.href}>
              <ArrowLeft size={16} />
              {previous.label}
            </a>
          )}
          {next && (
            <a href={next.href}>
              {next.label}
              <ArrowRight size={16} />
            </a>
          )}
        </nav>
      )}
    </article>
  )
}
export function Command({ value, children }: { value: string; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const [label, set] = useState('Copy')
  useEffect(() => {
    if (label === 'Copy') return
    const timer = setTimeout(() => set('Copy'), 2500)
    return () => clearTimeout(timer)
  }, [label])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      set('Copied')
    } catch {
      if (ref.current) window.getSelection()?.selectAllChildren(ref.current)
      set('Selected')
    }
  }
  return (
    <div className="l4c-command">
      <code ref={ref}>{value}</code>
      <button type="button" onClick={copy} aria-live="polite">
        {label === 'Copied' ? <Check size={15} /> : <Copy size={15} />}
        {label}
      </button>
      {children && <div>{children}</div>}
    </div>
  )
}
