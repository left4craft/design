import {
  Badge,
  Button,
  ButtonLink,
  GameModeCard,
  Landscape,
  Panel,
  SearchField,
  ServerAddress,
} from '@left4craft/ui'
import { online } from '@left4craft/ui/scenes/online'
import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Flame,
  Sprout,
  Lamp,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Users,
  Gamepad2,
  Layers,
  MapPin,
  Menu,
  Mountain,
  PartyPopper,
  Play,
  Search,
  Sun,
  Trees,
  X,
} from 'lucide-react'
import { FaDiscord } from 'react-icons/fa'
import { Item } from './LegacyItem'
import { WorldArt, type World } from './Worlds'
import { Crew } from './Crew'
import { Island } from './Island'
import logo from './art/logo.png'
import dusk from './art/avalon-sunset.webp'
import dawn from './art/avalon-sunrise.webp'
import night from './art/avalon-midnight.webp'
import town from './art/left4craft.jpg'
import plaza from './art/1.webp'
import roofs from './art/2.webp'
import flag from './art/3.webp'
import earth from './art/eartharoid.png'
import captain from './art/captain_sisko.png'
import myles from './art/cpt_myles.png'
import twigo from './art/twigo.png'
import snick from './art/snickreny.png'
import './styles.css'
import './studies.css'
import { Store, Bans, Wiki } from './Pages'
import './pages.css'
import { Assets } from './Assets'
import favicon from '@left4craft/ui/assets/favicon.png'
const tabIcon = document.createElement('link')
tabIcon.rel = 'icon'
tabIcon.href = favicon
document.head.append(tabIcon)

const previous = [
  {
    id: 'gold',
    name: 'Golden Hour',
    font: 'Plus Jakarta Sans',
    idea: 'Give player builds the most space. Warm amber marks places and stories, while green signals the next action.',
    colors: ['#101414', '#1C2121', '#FFCE85', '#F8F8F4'],
  },
  {
    id: 'block',
    name: 'Block Party',
    font: 'Jersey 10',
    idea: 'Use block lettering, hard shadows and hand-built scenes for the playful moments. Keep guides and instructions in a simple sans serif.',
    colors: ['#8CD6FF', '#FFF8E6', '#FFCF47', '#182E3B'],
  },
  {
    id: 'camp',
    name: 'Campfire',
    font: 'Jersey 10',
    idea: 'Frame the first visit with a pixel-art world. Carry the game into everyday controls with amber edges, inventory slots and small item icons.',
    colors: ['#102625', '#203936', '#FFCB73', '#FFF5D8'],
  },
  {
    id: 'crew',
    name: 'Build Crew',
    font: 'Barlow Condensed',
    idea: 'Give players the spotlight. Pair their skins with comic lettering, halftone backdrops and bold, slanted labels for events and game modes.',
    colors: ['#FFD748', '#2645C6', '#181834', '#FFFDF1'],
  },
]
const series = [
  previous[2],
  {
    id: 'meadow',
    name: 'Meadow',
    font: 'Plus Jakarta Sans',
    idea: 'Keep the pixel scenery and use clean headings, lighter cards and rounded controls for the shop and wiki.',
    colors: ['#F7F9E9', '#173D2F', '#B4EBFB', '#FFFFFF'],
  },
  {
    id: 'lodge',
    name: 'Lantern Lodge',
    font: 'Jersey 10',
    idea: 'Make each panel feel like part of a shared base. Use wood frames, brass details and recessed slots for controls.',
    colors: ['#301B1A', '#573124', '#FFD881', '#FFF0CC'],
  },
  {
    id: 'star',
    name: 'Starfall',
    font: 'Jersey 10',
    idea: 'Pair moonlit snow and a northern sky with gold titles, icy blue details and dark panels that stay readable on longer pages.',
    colors: ['#11152C', '#202747', '#9EEFDA', '#FFE9AB'],
  },
]
const campfire = previous[2]
const studies = [
  campfire,
  {
    id: 'ember',
    name: 'Ember',
    font: 'Plus Jakarta Sans',
    colors: campfire.colors,
    idea: 'Pair clean headings with softly raised buttons. Small pixel illustrations keep the controls connected to the landscape.',
  },
  {
    id: 'pixel',
    name: 'Ember Pixel',
    font: 'Jersey 10',
    colors: campfire.colors,
    idea: 'Jersey 10 titles, centered game art and softly raised controls on a deep forest background.',
  },
  {
    id: 'firefly',
    name: 'Firefly',
    font: 'Fredoka',
    colors: campfire.colors,
    idea: 'Use rounded lettering, pill buttons and small illustrated scenes to make game modes feel like places to visit.',
  },
]
function isStudy(id: string) {
  return studies.some((d) => d.id === id)
}

const worlds = ['meadow', 'lodge', 'star']
function isWorld(id: string): id is World {
  return worlds.includes(id)
}
const photos = [
  [dusk, 'Avalon at sunset'],
  [dawn, 'Avalon at sunrise'],
  [night, 'Avalon at midnight'],
]
const modes = [
  {
    name: 'Survival',
    url: 'survival' as const,
    desc: 'Claim land, trade with players and build a town together.',
    img: plaza,
    face: earth,
    Icon: Trees,
  },
  {
    name: 'Creative',
    url: 'creative' as const,
    desc: 'Experiment with redstone and build on your own 101 × 101 plot.',
    img: flag,
    face: captain,
    Icon: Blocks,
  },
  {
    name: 'Party Games',
    url: 'partygames' as const,
    desc: 'Bring 4–8 friends for a round of custom minigames.',
    img: roofs,
    face: myles,
    Icon: PartyPopper,
  },
]
const discord = 'https://l4c.link/discord',
  wiki = 'https://wiki.left4craft.com'
const external = { target: '_blank', rel: 'noreferrer' }
type Join = { join: () => void }
const params = new URLSearchParams(location.search)
const clean = params.has('clean')
const sets = [
  { id: 'type', name: 'Type & UI', items: studies },
  { id: 'campfire', name: 'Landscapes', items: series },
  { id: 'earlier', name: 'Earlier concepts', items: previous },
]
const currentSet =
  sets.find((group) => group.id === params.get('set')) ??
  sets.find((group) => group.items.some((d) => d.id === params.get('theme'))) ??
  sets[0]
const directions = currentSet.items
const views = {
  page: 'Home',
  kit: 'Components',
  store: 'Store',
  bans: 'Bans',
  wiki: 'Wiki',
  assets: 'Assets',
}
type View = keyof typeof views
const groupViews = (Object.keys(views) as View[]).filter(
  (id) => directions === studies || id === 'page' || id === 'kit',
)
type Navigation = { view: View; go: (view: View) => void }
function Actions({ join }: Join) {
  return (
    <div className="actions flex items-center">
      <Button className="btn primary" onClick={join}>
        <Play size={17} fill="currentColor" />
        Play Now
      </Button>
      <ButtonLink className="btn secondary" href={discord} {...external}>
        <FaDiscord size={21} />
        Join Discord
      </ButtonLink>
    </div>
  )
}
function Brand() {
  return (
    <span className="brand inline-flex items-center gap-2.5">
      <img src={logo} alt="" />
      Left4Craft
    </span>
  )
}
function Faces() {
  return (
    <span className="faces inline-flex">
      {[earth, captain, myles, snick, twigo].map((src) => (
        <img key={src} src={src} alt="" />
      ))}
    </span>
  )
}
function Header({ join, view, go }: Join & Navigation) {
  const [open, show] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') show(false)
      }}
    >
      <nav className="wrap flex items-center justify-between" aria-label="Left4Craft">
        <a
          href="#top"
          onClick={() => {
            show(false)
            if (view !== 'page') go('page')
          }}
        >
          <Brand />
        </a>
        <div className={'links ' + (open ? 'open' : '')} onClick={() => show(false)}>
          {directions === studies ? (
            <>
              {(['page', 'store', 'bans', 'wiki'] as View[]).map((id) => (
                <button key={id} aria-current={view === id ? 'page' : undefined} onClick={() => go(id)}>
                  {views[id]}
                </button>
              ))}
              <a href={discord} {...external}>
                Discord <ArrowUpRight size={14} />
              </a>
            </>
          ) : (
            <>
              <a href="#modes">Game modes</a>
              <a href="#community">Community</a>
              <a href={wiki} {...external}>
                Wiki <ArrowUpRight size={15} />
              </a>
              <a href="https://www.left4craft.com/shop" {...external}>
                Shop
              </a>
            </>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Button
            size="small"
            className="btn primary small"
            onClick={() => {
              show(false)
              join()
            }}
          >
            Play Now <ArrowRight size={17} />
          </Button>
          <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => show(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  )
}
function Hero({ dir, join, go }: { dir: string } & Join & Pick<Navigation, 'go'>) {
  const [slide, change] = useState(0)
  const tag = {
    meadow: (
      <>
        <Sprout size={19} /> Growing together since 2013
      </>
    ),
    lodge: (
      <>
        <Lamp size={19} /> Our home since 2013
      </>
    ),
    star: (
      <>
        <Sparkles size={18} /> Exploring together since 2013
      </>
    ),
    gold: (
      <>
        <Sun size={17} /> A Minecraft community since 2013
      </>
    ),
    block: (
      <>
        <Gamepad2 size={21} /> Playing together since 2013
      </>
    ),

    camp: (
      <>
        <Flame size={18} fill="#ea702e" />
        Gathering since 2013
      </>
    ),
    crew: (
      <>
        <Users size={18} />
        Playing together since 2013
      </>
    ),
  }[isStudy(dir) ? 'camp' : dir]
  return (
    <section className="hero">
      {dir === 'gold' && <img className="landscape" src={photos[slide][0]} alt={photos[slide][1]} />}
      {dir === 'block' && (
        <div className="sky" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      )}
      <Header join={join} view="page" go={go} />
      {isStudy(dir) && <div className="valley"><Landscape draw={online} /></div>}
      {isWorld(dir) && <WorldArt name={dir} />}
      <div className="wrap heroBody">
        <div className="intro">
          <div className="eyebrow">{tag}</div>
          <h1>
            {dir === 'crew' ? (
              <>
                Minecraft is
                <br />
                better with
                <br />
              </>
            ) : (
              <>
                Minecraft is better
                <br />
                with{' '}
              </>
            )}
            <em>neighbors.</em>
          </h1>
          <p>
            Join a small, friendly Java Edition server. Build a home, protect your land and play semi-vanilla
            Survival for free.
          </p>
          <Actions join={join} />
          <ServerAddress className="address" />
        </div>
        {dir === 'crew' && <Crew />}
        {dir === 'block' && <Island />}
        {dir === 'gold' && (
          <div className="gallery flex items-center gap-2">
            <span className="flex items-center gap-2" aria-live="polite">
              <MapPin size={16} />
              {photos[slide][1]}
            </span>
            <button aria-label="Previous photo" onClick={() => change((slide + 2) % 3)}>
              <ChevronLeft size={19} />
            </button>
            <button aria-label="Next photo" onClick={() => change((slide + 1) % 3)}>
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
function Habitat({ index }: { index: number }) {
  return (
    <div className="habitat" aria-hidden="true">
      <span className="glint">✦</span>
      <Item index={index} />
      <span className="glint">✧</span>
    </div>
  )
}
function Modes({ dir }: { dir: string }) {
  return (
    <section id="modes" className="wrap">
      <div className="sectionHead">
        <h2>Find your place</h2>
        <span />
        <a href={wiki + '/gamemodes/survival/'} {...external}>
          Player guide <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="modes">
        {modes.map(({ name, desc, url, img, face, Icon }, i) =>
          dir === 'pixel' ? (
            <GameModeCard
              key={url}
              mode={url}
              name={name}
              href={wiki + '/gamemodes/' + url + '/'}
              {...external}
            >
              {desc}
            </GameModeCard>
          ) : (
            <a key={url} className="mode panel" href={wiki + '/gamemodes/' + url + '/'} {...external}>
              {dir === 'gold' && <img className="cover" src={img} alt="" />}
              {dir === 'firefly' ? (
                <Habitat index={i} />
              ) : isStudy(dir) || isWorld(dir) ? (
                <Item index={i} />
              ) : dir === 'block' ? (
                <img className="avatar" src={face} alt="" />
              ) : (
                <Icon className="modeIcon" size={31} strokeWidth={1.7} />
              )}
              {dir === 'crew' && <small>0{i + 1}</small>}
              <h3>{name}</h3>
              <p>{desc}</p>
              <ArrowUpRight className="modeArrow" size={23} />
            </a>
          ),
        )}
      </div>
    </section>
  )
}
function Community() {
  return (
    <section id="community" className="wrap panel community flex items-center gap-6">
      <Faces />
      <div>
        <h3>Meet your neighbors</h3>
        <p>Share your latest build or find someone to play with on Discord.</p>
      </div>
      <ButtonLink className="btn secondary" href={discord} {...external}>
        <FaDiscord size={20} />
        Join Discord
      </ButtonLink>
    </section>
  )
}
function Samples({ n, join }: { n: number } & Join) {
  const d = directions[n]
  const [query, update] = useState('')
  const results = modes.filter((m) => m.name.toLowerCase().includes(query.toLowerCase().trim()))
  return (
    <main className="wrap samples">
      <div className="eyebrow">
        <Layers size={17} /> {d.id === 'pixel' ? 'Component library' : 'Design direction 0' + (n + 1)}
      </div>
      <h1>{d.name}</h1>
      <p>{d.idea}</p>
      <div className="samplesGrid grid md:grid-cols-2 gap-5">
        <Panel className="panel">
          <h3>Color & type</h3>
          <div className="flex gap-2 swatches">
            {['#4CAF50', ...d.colors].map((c) => (
              <span key={c}>
                <i style={{ background: c }} />
                {c}
              </span>
            ))}
          </div>
          <h2 className="fontSample">{d.font}</h2>
          <p>Plus Jakarta Sans for headings, controls and body text.</p>
        </Panel>
        <Panel className="panel">
          <h3>Actions</h3>
          <Actions join={join} />
          <ServerAddress className="address" />
          <div className="flex flex-wrap gap-3 items-center tags">
            <Badge>
              <Trees size={16} /> Survival
            </Badge>
            <Badge>
              <Gamepad2 size={16} /> Java Edition
            </Badge>
          </div>
        </Panel>
        <Panel className="panel">
          <h3>Wiki search</h3>
          {d.id === 'pixel' ? (
            <SearchField
              label="Search game modes"
              placeholder="Search game modes"
              className="mt-5 mb-2"
              value={query}
              onChange={(e) => update(e.target.value)}
            />
          ) : (
            <label className="search flex items-center gap-3">
              <Search size={19} />
              <input
                type="search"
                placeholder="Search game modes"
                aria-label="Search game modes"
                value={query}
                onChange={(e) => update(e.target.value)}
              />
            </label>
          )}
          {results.map(({ url, name }) => (
            <a key={url} className="result" href={wiki + '/gamemodes/' + url + '/'} {...external}>
              <BookOpen size={17} />
              {name}
              <ArrowUpRight size={16} />
            </a>
          ))}
          {!results.length && <p role="status">No matches. Try “Survival”.</p>}
        </Panel>
        <Panel className="panel feature">
          {isWorld(d.id) ? (
            <div className="sceneSample">
              <WorldArt name={d.id} />
            </div>
          ) : isStudy(d.id) ? (
            <div className="sceneSample">
              <div className="valley"><Landscape draw={online} /></div>
            </div>
          ) : d.id === 'crew' ? (
            <div className="crewSample">
              <Crew />
            </div>
          ) : (
            <img src={town} alt="Avalon" />
          )}
          <div>
            <Faces />
            <h3>Meet your neighbors</h3>
            <a href={discord} {...external}>
              Join the community <ArrowUpRight size={16} />
            </a>
          </div>
        </Panel>
      </div>
    </main>
  )
}
function App() {
  const [selectedIcon, setIcon] = useState(favicon)
  useEffect(() => {
    tabIcon.href = selectedIcon
  }, [selectedIcon])
  const [n, setN] = useState(
    directions === studies && !directions.some((d) => d.id === params.get('theme'))
      ? 2
      : Math.max(
          0,
          directions.findIndex((d) => d.id === params.get('theme')),
        ),
  )
  const availableViews = groupViews.filter((id) => id !== 'assets' || directions[n].id === 'pixel')
  const [headline, setHeadline] = useState('auto')
  const [view, setView] = useState<View>(availableViews.find((id) => id === params.get('view')) ?? 'page')
  function go(page: View) {
    select(n, page)
  }
  const modal = useRef<HTMLDialogElement>(null)
  function select(index: number, next: View) {
    if (next === 'assets' && directions[index].id !== 'pixel') next = 'kit'
    setN(index)
    setView(next)
    if (index !== n) setHeadline('auto')
    window.scrollTo(0, 0)
    const url = new URL(location.href)
    url.hash = ''
    url.searchParams.set('theme', directions[index].id)
    url.searchParams.set('view', next)
    try {
      history.replaceState(null, '', url)
    } catch {
      /* Local file previews may restrict history. */
    }
  }
  useEffect(() => {
    const keyboard = (e: KeyboardEvent) => {
      if (
        document.querySelector('dialog[open]') ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement
      )
        return
      if (/^[1-4]$/.test(e.key)) select(Number(e.key) - 1, view)
    }
    window.addEventListener('keydown', keyboard)
    return () => window.removeEventListener('keydown', keyboard)
  }, [n, view])
  const dir = directions[n].id
  const join = () => modal.current?.showModal()
  function changeSet(set: string) {
    if (set === 'migration') return location.assign('./migration.html')
    location.assign('?set=' + set + '&view=' + (view === 'kit' ? 'kit' : 'page'))
  }
  return (
    <>
      {!clean && (
        <aside aria-label="Design preview" className="toolbar flex items-center justify-between">
          <label className="groupPick">
            <Layers size={16} />
            <select
              aria-label="Concept group"
              value={currentSet.id}
              onChange={(e) => changeSet(e.target.value)}
            >
              <option value="migration">Migration</option>
              {sets.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </label>
          <div className="themes">
            {directions.map((d, i) => (
              <button key={d.id} onClick={() => select(i, view)} aria-pressed={i === n}>
                <span>0{i + 1}</span>
                {d.name}
              </button>
            ))}
          </div>
          <select
            className="directionPick"
            aria-label="Direction"
            value={n}
            onChange={(e) => select(+e.target.value, view)}
          >
            {directions.map((d, i) => (
              <option key={d.id} value={i}>
                0{i + 1} {d.name}
              </option>
            ))}
          </select>
          {currentSet.items === studies && view === 'page' && (
            <label className="fontPick">
              Headline
              <select
                aria-label="Headline font"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
              >
                <option value="auto">Default</option>
                {studies
                  .filter((d) => d.id !== 'pixel')
                  .map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.font}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <div className="views">
            {availableViews.map((id) => (
              <button key={id} aria-pressed={view === id} onClick={() => go(id)}>
                {views[id]}
              </button>
            ))}
          </div>
          <select
            className="viewPick"
            value={view}
            aria-label="Preview page"
            onChange={(e) => go(e.target.value as View)}
          >
            {availableViews.map((id) => (
              <option key={id} value={id}>
                {views[id]}
              </option>
            ))}
          </select>
        </aside>
      )}
      <div
        className={
          'site ' + (isWorld(dir) || isStudy(dir) ? 'camp ' : '') + (dir === 'pixel' ? 'ember pixel' : dir)
        }
        key={dir + view}
        id="top"
        data-headline={
          isStudy(dir) ? (headline === 'auto' ? (dir === 'pixel' ? 'camp' : dir) : headline) : undefined
        }
      >
        {view === 'assets' ? (
          <Assets selected={selectedIcon} onSelect={setIcon} />
        ) : view === 'kit' ? (
          <Samples n={n} join={join} />
        ) : (
          <main>
            {view !== 'page' ? (
              <>
                <Header join={join} go={go} view={view} />
                {view === 'store' ? <Store /> : view === 'bans' ? <Bans /> : <Wiki />}
              </>
            ) : (
              <>
                <Hero dir={dir} join={join} go={go} />
                <Modes dir={dir} />
                <Community />
              </>
            )}
          </main>
        )}
        <dialog
          className="panel"
          ref={modal}
          aria-labelledby="dialog-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) modal.current?.close()
          }}
        >
          <div>
            <button aria-label="Close" className="close" onClick={() => modal.current?.close()}>
              <X />
            </button>
            <div className="eyebrow">
              <Mountain size={18} />
              Java Edition
            </div>
            <h2 id="dialog-title">Join Left4Craft</h2>
            <ol>
              <li>
                Open Minecraft Java Edition and choose <b>Multiplayer</b>.
              </li>
              <li>
                Select <b>Add Server</b> and enter this address.
              </li>
            </ol>
            <ServerAddress className="address" />
            <p>
              Choose <b>Done</b>, select Left4Craft and click <b>Join Server</b>.
            </p>
          </div>
        </dialog>
      </div>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
