import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  StatusHero,
  StatusLegend,
  RefreshBar,
  ServiceGroup,
  ServiceRow,
  StatusWindow,
  ThemeToggle,
  ServiceSprite,
  PerformanceChart,
  ActivityList,
  Callout,
  Cart,
  RecipientForm,
  LoginForm,
  Button,
  ButtonLink,
  ProductCard,
  PageTitle,
  Disclosure,
  Command,
  Article,
  Contents,
  GuideNav,
  DataTable,
  ModerationTable,
  Pagination,
  Feedback,
  Modal,
  Panel,
  SegmentedControl,
  SiteHeader,
  SiteFooter,
  ServerAddress,
  Steps,
  VoteList,
  PurchaseHistory,
  AccountBar,
  SearchField,
  SelectField,
  PlayerIdentity,
  dayMs,
  type MetricPoint,
  type ColorTheme,
  type ServiceState,
} from '@left4craft/ui'

export default {
  title: 'Ember Pixel/Migration',
  decorators: [
    (Story) => (
      <div
        className="l4c-theme"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr)',
          gap: 18,
          maxWidth: 1140,
          margin: 'auto',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta

type Story = StoryObj
const now = Date.UTC(2026, 11, 12, 18)
const history = Array.from({ length: 76 }, (_, i) => ({
  date: new Date(now - i * dayMs).toISOString().slice(0, 10),
  counts: i === 16 ? { offline: 42, online: 1398 } : { online: 1440 },
}))
const links = [
  { label: 'Join', href: '#join' },
  { label: 'Vote', href: '#vote' },
  { label: 'Store', href: '#store' },
]
export const Navigation: Story = {
  render: () => (
    <>
      <SiteHeader brand="Left4Craft" links={links} active="#join" />
      <PageTitle eyebrow="Java Edition">Join the server</PageTitle>
      <Panel>
        <Steps items={['Open Multiplayer.', 'Choose Add Server.', <ServerAddress />]} />
      </Panel>
      <SiteFooter links={links}>Left4Craft</SiteFooter>
    </>
  ),
}
export const ServiceStates: Story = {
  render: () => {
    const services: [string, string, ServiceState][] = [
      ['proxy', 'Velocity', 'online'],
      ['hub', 'Hub', 'degraded'],
      ['survival', 'Survival', 'severe'],
      ['creative', 'Creative', 'offline'],
      ['partygames', 'Party Games', 'maintenance'],
      ['website', 'Main website', 'online'],
      ['wiki', 'Wiki', 'unknown'],
      ['links', 'Short links', 'online'],
      ['downloads', 'Downloads', 'online'],
    ]
    return (
      <>
        <StatusLegend />
        <ServiceGroup title="Availability">
          {services.map(([id, name, state]) => (
            <ServiceRow
              key={id}
              icon={<ServiceSprite service={id} />}
              name={name}
              state={state}
              days={state === 'unknown' ? [] : history}
              now={now}
            />
          ))}
        </ServiceGroup>
        <ActivityList notices={[]} formatTime={(time) => String(time)} />
      </>
    )
  },
}
export const ScheduledWork: Story = {
  render: function ScheduledWork() {
    const [theme, setTheme] = useState<ColorTheme>('dark')
    const formatTime = (time: number) => new Date(time).toISOString().slice(11, 16) + ' UTC'
    const serviceName = (id: string) => (id === 'survival' ? 'Survival' : 'Party Games')
    return (
      <div className="l4c-theme" data-theme={theme} style={{ display: 'grid', gap: 20, padding: 16 }}>
        <SiteHeader
          brand="Left4Craft Status"
          links={links}
          actions={<ThemeToggle theme={theme} onChange={setTheme} />}
        />
        <StatusWindow
          notice={{
            kind: 'maintenance',
            ids: ['survival'],
            title: 'World backup',
            start: now,
            end: now + 900000,
          }}
          formatTime={formatTime}
          serviceName={serviceName}
        />
        <ServiceGroup title="Minecraft">
          <ServiceRow
            icon={<ServiceSprite service="survival" />}
            name="Survival"
            href="#survival"
            state="maintenance"
            players={null}
            tps={null}
            days={history}
            now={now}
          />
          <ServiceRow
            icon={<ServiceSprite service="partygames" />}
            name="Party Games"
            href="#partygames"
            state="online"
            players={0}
            tps={20}
            days={history}
            now={now}
          />
        </ServiceGroup>
        <ActivityList
          formatTime={formatTime}
          serviceName={serviceName}
          notices={[
            { kind: 'incident', ids: ['partygames'], title: 'Performance restored', start: now - 3600000 },
          ]}
        />
      </div>
    )
  },
}
export const Monitor: Story = {
  render: function Monitor() {
    const [mode, set] = useState('offline')
    return (
      <>
        <SegmentedControl
          label="Snapshot"
          value={mode}
          onChange={set}
          options={['loading', 'online', 'offline', 'maintenance', 'stale'].map((value) => ({
            value,
            label: value,
          }))}
        />
        <StatusHero
          readings={[
            {
              id: 'proxy',
              reason: 'Sample',
              state: mode === 'offline' ? 'offline' : mode === 'maintenance' ? 'maintenance' : 'online',
            },
          ]}
          mode={mode === 'stale' || mode === 'loading' ? mode : 'ready'}
        />
        <RefreshBar busy={mode === 'loading'} onRefresh={() => set('online')}>
          Simulated snapshot
        </RefreshBar>
        <Callout tone="warning">Some history or notices could not be refreshed.</Callout>
      </>
    )
  },
}
export const Metrics: Story = {
  render: function Metrics() {
    const [range, set] = useState(1)
    const points: MetricPoint[] = Array.from({ length: 289 }, (_, i) => [
      now - (288 - i) * 300000,
      i > 100 && i < 120 ? null : Math.round(14 + 8 * Math.sin(i / 20)),
      20,
      10,
    ])
    return (
      <>
        <PerformanceChart points={points} now={now} onRange={set} range={range} />
        <PerformanceChart
          points={[]}
          now={now}
          range={range}
          onRange={set}
          error="Performance history unavailable"
        />
      </>
    )
  },
}
export const Help: Story = {
  render: () => (
    <>
      <GuideNav groups={[{ label: 'Community', links }]} />
      <Contents links={links} />
      <Article next={links[1]} updated="Updated today">
        <Command value="/survival">Return to Survival.</Command>
        <Callout tone="hint" title="Quick tip">
          Press <kbd>T</kbd> to open chat.
        </Callout>
        <Disclosure summary="What about Creative?">Use /creative.</Disclosure>
        <DataTable caption="Shortcuts">
          <thead>
            <tr>
              <th>Action</th>
              <th>Command</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Reply</td>
              <td>/r</td>
            </tr>
          </tbody>
        </DataTable>
      </Article>
    </>
  ),
}
export const Orders: Story = {
  render: function Orders() {
    const [qty, set] = useState(1)
    const [open, show] = useState(false)
    return (
      <>
        <ProductCard name="Cosmetic coins" price="$2.99">
          <Button onClick={() => set(qty + 1)}>Add to cart</Button>
        </ProductCard>
        <Cart
          items={qty ? [{ id: 'coins', quantity: qty, unitAmount: 299, name: 'Coins' }] : []}
          onQuantity={(_, n) => set(n)}
          format={(n) => '$' + (n / 100).toFixed(2)}
        >
          <Button onClick={() => show(true)}>Checkout</Button>
        </Cart>
        <Modal title="Confirm recipient" open={open} onClose={() => show(false)}>
          <RecipientForm
            lookup={async (name) => ({ name, uuid: 'Sample ID' })}
            terms="Accept the terms"
            onConfirm={() => show(false)}
          />
        </Modal>
        <PurchaseHistory orders={[]} />
      </>
    )
  },
}
export const Account: Story = {
  render: function Account() {
    const [user, set] = useState('')
    return (
      <>
        <AccountBar
          onLogin={() => set('Demo')}
          onLogout={() => set('')}
          user={user ? { name: user } : undefined}
        />
        {user ? (
          <Feedback state="success" title="Signed in locally" />
        ) : (
          <LoginForm
            onEmail={set}
            provider={<ButtonLink href="#discord">Continue with Discord</ButtonLink>}
          />
        )}
      </>
    )
  },
}
export const Records: Story = {
  render: function Records() {
    const [page, set] = useState(1)
    const [open, show] = useState(false)
    return (
      <>
        <SelectField label="Search by">
          <option>Player</option>
          <option>Staff</option>
        </SelectField>
        <SearchField label="Search players" placeholder="Username or UUID" />
        <ModerationTable
          rows={[
            {
              id: '1',
              name: page === 1 ? 'Alex' : 'Fern',
              actor: 'Ash',
              type: 'Mute',
              reason: 'Spam',
              date: 'Nov 21',
              expires: 'Expired',
            },
          ]}
          onDetails={() => show(true)}
        />
        <Pagination page={page} pageSize={1} total={2} onChange={set} />
        <Modal title="Record" open={open} onClose={() => show(false)}>
          <PlayerIdentity name={page === 1 ? 'Alex' : 'Fern'} detail="Survival" />
        </Modal>
      </>
    )
  },
}
export const FeedbackStates: Story = {
  render: () => (
    <>
      <Feedback title="Checking account…" state="loading" />
      <Feedback title="No results" state="empty" />
      <Feedback title="Data unavailable" state="error" />
      <Feedback title="Thanks for voting!" state="success" />
    </>
  ),
}
export const Voting: Story = {
  render: function Voting() {
    const [visited, set] = useState<string[]>([])
    return (
      <VoteList
        sites={[{ label: 'MinecraftServers.org', href: 'https://minecraftservers.org/vote/691880' }]}
        visited={visited}
        onVisit={(s) => set([s.href])}
      />
    )
  },
}
