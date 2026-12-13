import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Article,
  Button,
  ButtonLink,
  Callout,
  Campfire,
  Disclosure,
  PageTitle,
  Panel,
  ServerAddress,
  SiteHeader,
  SiteFooter,
  Steps,
  VoteList,
} from '@left4craft/ui'
import { Moon, Sun, Gamepad2, Heart } from 'lucide-react'
import logo from '../art/logo.png'
import { Network } from './Network'
import { Orders, Login, Shop } from './Shop'
import { Wiki, Moderation } from './Library'
import '@left4craft/ui/styles.css'
import './preview.css'

const screens = [
  ['status', 'Status'],
  ['status/survival', 'Service detail'],
  ['join', 'Join'],
  ['vote', 'Vote'],
  ['login', 'Login'],
  ['shop', 'Store & checkout'],
  ['history', 'Order history'],
  ['bans', 'Moderation'],
  ['wiki', 'Wiki'],
  ['wiki/worlds', 'Downloads'],
  ['terms', 'Terms'],
  ['privacy', 'Privacy'],
]
const nav = ['join', 'vote', 'shop', 'bans', 'wiki', 'status'].map((key, i) => ({
  label: ['Join', 'Vote', 'Store', 'Bans', 'Wiki', 'Status'][i],
  href: '#' + key,
}))
const footer = [
  ...nav,
  ...['terms', 'privacy', 'history'].map((key, i) => ({
    href: '#' + key,
    label: ['Terms', 'Privacy', 'Purchase history'][i],
  })),
]
const sites = [
  ['MinecraftServers.org', 'https://minecraftservers.org/vote/691880'],
  ['Planet Minecraft', 'https://www.planetminecraft.com/server/left4craft-survival-horde-no-lag-247/vote/'],
  ['Minecraft Server List', 'https://minecraft-server-list.com/server/394241/vote/'],
  ['Minecraft MP', 'https://minecraft-mp.com/server/27140/vote/'],
  ['TopG', 'https://topg.org/minecraft-servers/server-685174'],
  ['Minecraft Buzz', 'https://minecraft.buzz/vote/left4craft'],
].map(([label, href]) => ({ label, href }))

function Join() {
  return (
    <div className="stack">
      <PageTitle
        eyebrow={
          <>
            <Gamepad2 size={16} />
            Java Edition
          </>
        }
      >
        Join Left4Craft
      </PageTitle>
      <div className="two">
        <Panel className="stack">
          <h2>Connect in three steps</h2>
          <Steps
            items={[
              <>
                Open Minecraft Java Edition and choose <b>Multiplayer</b>.
              </>,
              <>
                Choose <b>Add Server</b> and name it Left4Craft.
              </>,
              <>
                Paste the address below, press <b>Done</b> and then <b>Join Server</b>.
              </>,
            ]}
          />
          <ServerAddress />
        </Panel>
        <div className="scenery">
          <Campfire />
        </div>
      </div>
      <section>
        <h2>Having trouble joining?</h2>
        <Disclosure summary="Can’t find the server?">
          Use the address above without spaces or a URL prefix.
        </Disclosure>
        <Disclosure summary="Lost your compass?">
          Type <code>/menu</code> in chat to open the server menu.
        </Disclosure>
      </section>
    </div>
  )
}
function Vote() {
  const [visited, set] = useState<string[]>([])
  return (
    <div className="stack">
      <PageTitle
        eyebrow={
          <>
            <Heart size={16} />
            Community
          </>
        }
      >
        Vote for Left4Craft
      </PageTitle>
      <div className="two">
        <Panel>
          <VoteList
            sites={sites}
            visited={visited}
            onVisit={(s) => set([...new Set([...visited, s.href])])}
          />
        </Panel>
        <div className="stack">
          <h2>
            {visited.length === sites.length ? 'Thanks for visiting all six sites!' : 'Help players find us'}
          </h2>
          <p>
            Each link opens a voting site in a new tab. This preview tracks the sites you open, without
            verifying votes or issuing rewards.
          </p>
          <Callout tone="hint" title={visited.length + ' of ' + sites.length + ' sites opened'}>
            If a tab is blocked, use the site link again.
          </Callout>
          {!!visited.length && (
            <Button variant="secondary" onClick={() => set([])}>
              Reset progress
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
function Policies({ privacy }: { privacy: boolean }) {
  return (
    <div className="reading">
      <Article updated="Sample layout">
        <PageTitle eyebrow="Left4Craft">{privacy ? 'Privacy policy' : 'Terms of service'}</PageTitle>
        <Callout>
          Layout sample only. Read the{' '}
          <a href={'https://left4craft.org/' + (privacy ? 'privacy' : 'tos')}>full document</a> on Left4Craft.
        </Callout>
        <h2>{privacy ? 'Information we collect' : 'Purchases'}</h2>
        <p>
          {privacy
            ? 'When you contact us, we may receive your name, email address and the contents of your message.'
            : 'Review your Minecraft username and order carefully before completing a purchase. The server rules apply to all players.'}
        </p>
        <h2>Cookies</h2>
        <p>
          Cookies help remember preferences between visits. Your browser settings control how cookies are
          stored.
        </p>
      </Article>
    </div>
  )
}

function Preview() {
  const [path, go] = useState(location.hash.slice(1) || 'status')
  const [light, toggle] = useState(false)
  const [page, id, anchor] = path.split('/')
  useEffect(() => {
    const handle = () => go(location.hash.slice(1) || 'status')
    window.addEventListener('hashchange', handle)
    return () => window.removeEventListener('hashchange', handle)
  }, [])
  useEffect(() => {
    if (anchor) document.getElementById('topic' + anchor)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [path])
  const route = screens.find(([k]) => k === path)?.[0] ?? page
  return (
    <>
      <div className="preview-bar">
        <a href="./index.html?theme=pixel">← Ember Pixel</a>
        <span>Migration preview · Sample data</span>
        <select aria-label="Preview page" value={route} onChange={(e) => (location.hash = e.target.value)}>
          {screens.map(([key, name]) => (
            <option key={key} value={key}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div className="l4c-theme" data-theme={light ? 'light' : 'dark'}>
        <SiteHeader
          brand={
            <>
              <img alt="" src={logo} />
              Left4Craft
            </>
          }
          href="./index.html?theme=pixel"
          links={nav}
          active={'#' + page}
          actions={
            <div className="row">
              <button className="theme" onClick={() => toggle(!light)} aria-label="Toggle color theme">
                {light ? <Moon size={19} /> : <Sun size={19} />}
              </button>
              <ButtonLink size="small" href="#login" variant="primary">
                Log in
              </ButtonLink>
            </div>
          }
        />
        <main key={page}>
          {page === 'join' ? (
            <Join />
          ) : page === 'vote' ? (
            <Vote />
          ) : page === 'login' ? (
            <Login />
          ) : page === 'history' ? (
            <Orders />
          ) : page === 'shop' && id === 'manage' ? (
            <Panel className="stack">
              <h2>Manage subscriptions</h2>
              <p>In the store, this opens the billing portal. No billing account is connected here.</p>
              <ButtonLink href="#shop">Return to store</ButtonLink>
            </Panel>
          ) : page === 'shop' ? (
            <Shop />
          ) : page === 'bans' ? (
            <Moderation />
          ) : page === 'wiki' ? (
            <Wiki id={id} anchor={anchor} />
          ) : page === 'terms' || page === 'privacy' ? (
            <Policies privacy={page === 'privacy'} />
          ) : (
            <Network key={id} id={id} />
          )}
        </main>
        <SiteFooter links={footer}>Left4Craft · Local design preview · Sample data</SiteFooter>
      </div>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Preview />)
