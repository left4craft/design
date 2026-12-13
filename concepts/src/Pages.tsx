import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coins,
  Copy,
  Home,
  Info,
  Map,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Trees,
  X,
} from 'lucide-react'
import { Campfire, Button, ButtonLink, SearchField, Panel, StoreBanner } from '@left4craft/ui'

const ranks = [
  {
    name: 'User+',
    price: [149, 1399],
    perks: ['4 Survival homes', '4 Creative plots', '500 coins per month', 'User+ chat prefix'],
    color: ['#aaeef1', '#629da8', '#355772'],
  },
  {
    name: 'Donor',
    price: [499, 4499],
    perks: ['6 Survival homes', '6 Creative plots', '1,000 coins per month', '1 Mythic key per month'],
    color: ['#7deb97', '#30ad6a', '#19724f'],
  },
  {
    name: 'Patron',
    price: [799, 7499],
    perks: ['10 Survival homes', '16 Creative plots', '2,000 coins per month', '2 Mythic keys per month'],
    color: ['#ffdb72', '#f49039', '#af492c'],
  },
  {
    name: 'Patron+',
    price: [1499, 14999],
    perks: [
      'Unlimited Survival homes',
      '32 Creative plots',
      '4,000 coins per month',
      '1 Legendary key per month',
    ],
    color: ['#ebb1ff', '#bc6cfa', '#8242c7'],
  },
]
const money = (amount: number) => '$' + (amount / 100).toFixed(2)
function Gem({ index }: { index: number }) {
  const [a, b, c] = ranks[index].color
  const gems = [
    [
      '....aaaa....',
      '..aawwbbaa..',
      '.aawwaaaabb.',
      'aawaaaaaabbb',
      'aaabbbbabbcc',
      '.aabbbbbbcc.',
      '..abbbbbcc..',
      '...abbccc...',
      '....abcc....',
      '.....cc.....',
    ],
    [
      '...aaaaaa...',
      '..awwaaaab..',
      '.awaaaaaabb.',
      '.waabbbbbbc.',
      '.aaabbbccbc.',
      '.aaabbbccbc.',
      '.aaabbbccbc.',
      '.aaabbbccbc.',
      '.baabbbbbbc.',
      '..bbaaaacc..',
      '...bbbbcc...',
    ],
    [
      '.....aa.....',
      '....awwa....',
      '....awab....',
      '...awaabb...',
      '..awaaabbc..',
      'aaaabbbbcccc',
      '.aaabbbcccc.',
      '..aabbbccc..',
      '...aabbcc...',
      '....abcc....',
      '.....bc.....',
    ],
    [
      'a....aa....a',
      'wa..awwa..aw',
      'aa..awba..aa',
      'bbaabbbbaabb',
      'baabbccbbacb',
      '.aabcaacbbc.',
      '.abbcwwcbbc.',
      '.abbcaacbbc.',
      '.bbbbbccccc.',
      '.aaaaaaaaac.',
      '.bccccccccb.',
    ],
  ]
  const palette: Record<string, string> = { a, b, c, w: '#fffbd5' }
  return (
    <svg className="gem" viewBox="0 0 26 17" shapeRendering="crispEdges" aria-hidden="true">
      <ellipse cx="13" cy="15" rx="6" ry="1" fill="#102625" />
      <path
        fill={a}
        d="M3 4h1V3h1v1h1v1H5v1H4V5H3zm18 6h1V9h1v1h1v1h-1v1h-1v-1h-1zM4 12h1v1H4zm18-9h1v1h-1z"
      />
      {gems[index].map((line, y) =>
        [...line].map(
          (key, x) =>
            key !== '.' && (
              <rect key={x + 12 * y} x={7 + x} y={2 + y} width="1" height="1" fill={palette[key]} />
            ),
        ),
      )}
    </svg>
  )
}
const faq = [
  [
    'What does my rank support?',
    'Ranks help cover hosting, the website and the domain so everyone can keep playing for free.',
  ],
  [
    'How does the free trial work?',
    'The first subscription on a Minecraft account includes a 30-day trial. Billing starts when the trial ends.',
  ],
  ['Can I cancel at any time?', 'Yes. You can cancel during the trial or before the next renewal.'],
]
export function Store({ pixel }: { pixel: boolean }) {
  const [annual, setAnnual] = useState(false)
  const [choice, choose] = useState(0)
  const summary = useRef<HTMLDialogElement>(null)
  const unit = annual ? 'year' : 'month'
  const selected = ranks[choice]
  return (
    <div className="wrap subpage store">
      {pixel ? (
        <StoreBanner />
      ) : (
        <section className="storeBanner">
          <Campfire className="valley" />
          <div>
            <h1>Server store</h1>
            <p>Help keep Left4Craft free to play.</p>
          </div>
        </section>
      )}
      <div className="rackHead">
        <div>
          <h2>Server ranks</h2>
          <p>First subscription? Your first 30 days are free.</p>
        </div>
        <div className="toggle" role="group" aria-label="Billing interval">
          {['Monthly', 'Annual'].map((label, i) => (
            <button key={label} aria-pressed={annual === !!i} onClick={() => setAnnual(!!i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="rankGrid">
        {ranks.map(({ name, price, perks }, i) => (
          <Panel className="rank panel" key={name}>
            <Gem index={i} />
            <h3>{name}</h3>
            <p className="price">
              <strong>{money(price[+annual])}</strong> / {unit}
            </p>
            {annual && <p className="savings">Save {money(price[0] * 12 - price[1])} per year</p>}
            <ul>
              {perks.map((perk) => (
                <li key={perk}>
                  <Check size={16} />
                  {perk}
                </li>
              ))}
            </ul>
            <Button
              className="btn primary"
              onClick={() => {
                choose(i)
                summary.current?.showModal()
              }}
            >
              Select {name}
            </Button>
          </Panel>
        ))}
      </div>
      <p className="sampleNote">
        <Info size={16} />
        Sample prices in USD. Subscriptions renew automatically until canceled. Checkout is disabled in this
        preview.
      </p>
      <section className="faq">
        <h2>Frequently asked questions</h2>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <ChevronDown size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <dialog ref={summary} className="panel" aria-labelledby="rank-title">
        <div>
          <button className="close" aria-label="Close" onClick={() => summary.current?.close()}>
            <X />
          </button>
          <div className="eyebrow">
            <ShoppingBag size={18} /> Order preview
          </div>
          <h2 id="rank-title">{selected.name} rank</h2>
          <p className="price">
            <strong>{money(selected.price[+annual])}</strong> / {unit}
          </p>
          <p>This sample order won’t create a subscription or charge you.</p>
          <Button className="btn primary" onClick={() => summary.current?.close()}>
            Back to ranks
          </Button>
        </div>
      </dialog>
    </div>
  )
}

const categories = ['Bans', 'Mutes', 'Kicks', 'Warnings']
const reasons = [
  ['Griefing', 'Ban evasion', 'X-ray mining', 'Griefing', 'Account sharing', 'Repeated harassment'],
  ['Chat spam', 'Inappropriate language', 'Advertising', 'Chat spam'],
  ['AFK farming', 'Chat spam', 'Inappropriate name'],
  ['Chat spam', 'Inappropriate language', 'Advertising'],
]
const handles = [
  'FernFox',
  'BirchBoat',
  'CopperOwl',
  'MapleMoon',
  'MossyPeak',
  'CloudCart',
  'AcornAsh',
  'LapisLeaf',
  'RedstoneRay',
  'PineTrail',
  'PearlFrost',
  'OakOtter',
]
const statuses = ['Active', 'Expired', 'Active', 'Revoked', 'Expired', 'Active']
const avatarColors = ['#eb9b59', '#7ac5cc', '#c898d7', '#7dc683', '#ebd67a', '#de8173']
function Avatar({ n }: { n: number }) {
  const color = avatarColors[n % 6]
  return (
    <svg aria-hidden="true" viewBox="0 0 8 8" width="30" height="30" shapeRendering="crispEdges">
      <rect width="8" height="8" fill={color} />
      <path fill="#0003" d="M0 0h8v2H0zm0 6h8v2H0z" />
      <path d={n % 2 ? 'M1 3h2v2H1zm4 0h2v2H5z' : 'M1 2h2v3H1zm4 0h2v3H5z'} fill="#173233" />
      <path d="M2 3h1v1H2zm4 0h1v1H6z" fill="white" />
      <rect x={n % 3 === 0 ? 2 : 3} y="6" width={n % 3 === 0 ? 4 : 2} height="1" fill="#173233" />
    </svg>
  )
}
export function Bans() {
  const [category, change] = useState(0)
  const [query, search] = useState('')
  const [filter, setFilter] = useState('All statuses')
  const [page, turn] = useState(0)
  const [open, expand] = useState(-1)
  function reset() {
    turn(0)
    expand(-1)
  }
  const rows = handles
    .map((_, id) => ({
      id,
      name: handles[(id + category) % handles.length],
      reason: reasons[category][id % reasons[category].length],
      status: category >= 2 ? 'Recorded' : statuses[id % 6],
      date: 'Dec ' + (12 - id) + ', 2026',
      duration:
        category >= 2
          ? 'Once'
          : id === 6
            ? 'Permanent'
            : id % 3 === 0
              ? '7 days'
              : id % 3 === 1
                ? '24 hours'
                : 'Permanent',
    }))
    .filter(
      (row) =>
        (filter === 'All statuses' || row.status === filter) &&
        row.name.toLowerCase().includes(query.toLowerCase().trim()),
    )
  const pages = Math.ceil(rows.length / 6)
  return (
    <div className="wrap subpage moderation">
      <div className="toolTitle">
        <div>
          <span className="eyebrow">
            <ShieldCheck size={17} /> Community
          </span>
          <h1>Player moderation</h1>
        </div>
        <ButtonLink
          size="small"
          className="btn secondary small"
          href="https://wiki.left4craft.org/rules/"
          target="_blank"
          rel="noreferrer"
        >
          <BookOpen size={17} />
          Server rules
          <ArrowUpRight size={16} />
        </ButtonLink>
      </div>
      <div className="banTools">
        <div className="toggle" role="group" aria-label="Action type">
          {categories.map((name, i) => (
            <button
              key={name}
              aria-pressed={category === i}
              onClick={() => {
                change(i)
                setFilter('All statuses')
                reset()
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <SearchField
          className="search"

          label="Search players"
          placeholder="Search players"
          value={query}
          onChange={(e) => {
            search(e.target.value)
            reset()
          }}
        />
        {category < 2 && (
          <select
            aria-label="Filter status"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value)
              reset()
            }}
          >
            {['All statuses', 'Active', 'Expired', 'Revoked'].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </div>
      <div className="panel banList">
        <div className="banHead banGrid">
          <span>Player</span>
          <span>Reason</span>
          <span>Date</span>
          <span>Duration</span>
          <span>Status</span>
        </div>
        {rows.slice(page * 6, page * 6 + 6).map(({ id, name, reason, status, date, duration }) => (
          <div className="record" key={id}>
            <button
              className="banGrid"
              aria-expanded={id === open}
              onClick={() => expand(open === id ? -1 : id)}
            >
              <span className="who">
                <Avatar n={(id + category) % handles.length} />
                {name}
              </span>
              <span className="why">{reason}</span>
              <span className="when">{date}</span>
              <span className="duration">{duration}</span>
              <span className={'status ' + status}>{status}</span>
              <ChevronDown size={17} />
            </button>
            {open === id && (
              <p className="expanded">
                Record #{2180 - category * 100 - id} · {categories[category]} · {date} · {duration} · {reason}{' '}
                · {status}
              </p>
            )}
          </div>
        ))}
        {!rows.length && (
          <div className="empty">
            No records match your filters.{' '}
            <button
              onClick={() => {
                search('')
                setFilter('All statuses')
                reset()
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        <div className="pager">
          <span aria-live="polite">
            {rows.length ? page * 6 + 1 : 0}–{Math.min(rows.length, page * 6 + 6)} of {rows.length} records
          </span>
          <button
            disabled={page === 0}
            aria-label="Previous page"
            onClick={() => {
              turn(page - 1)
              expand(-1)
            }}
          >
            <ChevronLeft size={19} />
          </button>
          <button
            disabled={page + 1 >= pages}
            aria-label="Next page"
            onClick={() => {
              turn(page + 1)
              expand(-1)
            }}
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>
      <p className="sampleNote">
        <Info size={16} />
        Design preview. All player names, records and dates on this page are fictional.
      </p>
    </div>
  )
}

const guides = [
  {
    name: 'Getting started',
    icon: Home,
    group: 'Basics',
    lead: 'Left4Craft is a small community server for Minecraft Java Edition.',
    section: 'Join the server',
    body: 'Choose Multiplayer, then Add Server. Set the name to Left4Craft and enter mc.left4craft.org as the address. Select Done, then Join Server.',
    tip: 'In the Hub, right-click your compass to choose a game mode.',
    next: 'Choose a world',
    detail:
      'Try Survival to explore with other players, or sketch your next build on your own 101 × 101 Creative plot.',
    cmds: [
      ['/game', 'Open the server switcher.'],
      ['/hub', 'Return to the Hub.'],
      ['/creative', 'Go to Creative.'],
    ],
  },
  {
    name: 'Server rules',
    icon: Shield,
    group: 'Basics',
    lead: 'Help make the server welcoming for players of every age.',
    section: 'Be a good neighbor',
    body: 'Be kind to other players. Respect shared spaces and avoid offensive names, skins and language.',
    tip: 'You are responsible for the activity on your account.',
    next: 'Chat and conduct',
    detail:
      'Keep public chat in English, avoid spam, and never use private messages for advertising. Alternate accounts cannot be used to evade bans.',
    cmds: [],
    url: 'rules',
  },
  {
    name: 'Survival',
    icon: Trees,
    group: 'Game modes',
    lead: 'Build a home and explore the player economy in a semi-vanilla world.',
    section: 'Your first home',
    body: 'Choose Survival from the Hub. Find a spot to build, gather resources and place your first chest to protect the area.',
    tip: 'The Land claims guide explains how to mark a larger plot.',
    next: 'TreeAssist',
    detail:
      'TreeAssist helps you cut down trees faster. Toggle the feature off if you prefer to harvest one block at a time.',
    cmds: [
      ['/survival', 'Go to Survival.'],
      ['/treeassist toggle', 'Switch TreeAssist on or off.'],
    ],
  },
  {
    name: 'Land claims',
    icon: Map,
    group: 'Game modes',
    lead: 'Protect your home, chests and builds in Survival with a land claim.',
    section: 'Your first claim',
    body: 'Place a chest on unclaimed land. The server protects a 9 × 9 area centered on the chest. Temporary markers show the edges of your claim.',
    tip: 'Right-click a block with a stick to see the boundaries. Right-click outside the claim to hide them.',
    next: 'Claim a larger area',
    detail:
      'Use /kit claim to get a golden shovel. Right-click two opposite corners of the land you want to protect. Make the claim at least five blocks wide and use at least 100 claim blocks.',
    cmds: [
      ['/kit claim', 'Get a golden shovel once a day.'],
      ['/claimslist', 'List your claims and coordinates.'],
      ['/trustlist', 'See who can use this claim.'],
    ],
  },
  {
    name: 'Economy',
    icon: Coins,
    group: 'Game modes',
    lead: 'Trade with other players or sell items at the market.',
    section: 'Using the market',
    body: 'Open the marketplace to browse offers or list items. Players can buy your items even when you are offline.',
    tip: 'Most market transactions are taxed.',
    next: 'Trading with a player',
    detail:
      'Use /trade followed by the player’s name. They have 15 seconds to accept the invitation. Both players must approve the exchange.',
    cmds: [
      ['/balance', 'Check your credit balance.'],
      ['/mt market', 'Browse player listings.'],
      ['/mt price', 'Check the value of the item in your hand.'],
    ],
  },
]
function ClaimPlot() {
  return (
    <svg
      viewBox="0 0 204 130"
      className="plot"
      role="img"
      aria-label="A chest in the center of nine by nine grass blocks"
    >
      <path fill="#462c25" d="M12 65l90 45 90-45v10l-90 45-90-45Z" />
      <path fill="#75452d" d="M12 65l90 45v10L12 75Z" />
      {Array.from({ length: 81 }, (_, n) => (
        <path
          key={n}
          transform={
            'translate(' +
            (102 + ((n % 9) - Math.floor(n / 9)) * 10) +
            ' ' +
            (20 + ((n % 9) + Math.floor(n / 9)) * 5) +
            ')'
          }
          d="M0 0l10 5-10 5-10-5z"
          fill={n % 2 ? '#5a9951' : '#75ac50'}
          stroke="#42743d"
          strokeWidth=".7"
        />
      ))}
      <path
        d="M102 20l90 45-90 45-90-45Z"
        fill="none"
        stroke="#ffdc76"
        strokeWidth="2"
        strokeDasharray="5 3"
      />
      {[
        [12, 65],
        [102, 20],
        [192, 65],
        [102, 110],
      ].map(([x, y]) => (
        <g key={x + '-' + y}>
          <rect x={x - 4} y={y - 9} width="8" height="10" fill="#b77524" />
          <rect x={x - 4} y={y - 9} width="8" height="5" fill="#ffe889" />
        </g>
      ))}
      <g stroke="#3a231e" strokeWidth="2" strokeLinejoin="round">
        <path d="M85 47l17-9 17 9-17 9Z" fill="#ffd968" />
        <path d="M85 47l17 9v17l-17-9Z" fill="#df8b31" />
        <path d="M102 56l17-9v17l-17 9Z" fill="#a04d25" />
        <path d="M85 53l17 9 17-9" fill="none" />
        <path d="M91 54l5 3v7l-5-3z" fill="#f7ecd8" />
      </g>
    </svg>
  )
}
function Command({ code, text }: { code: string; text: string }) {
  const [label, set] = useState('Copy')
  const command = useRef<HTMLElement>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      set('Copied')
    } catch {
      window.getSelection()?.selectAllChildren(command.current!)
      set('Selected')
    }
    setTimeout(() => set('Copy'), 2000)
  }
  return (
    <div className="command">
      <code ref={command}>{code}</code>
      <span>{text}</span>
      <button onClick={copy} aria-label={label + ' ' + code}>
        {label === 'Copy' ? <Copy size={16} /> : <Check size={16} />}
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}

export function Wiki() {
  const [topic, select] = useState(3)
  const [query, search] = useState('')
  const guide = guides[topic]
  const [activeAnchor, setActiveAnchor] = useState('basics')
  const matches = guides.filter((g) =>
    [g.name, g.lead, g.body, g.detail, ...g.cmds.flat()]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  function go(n: number) {
    setActiveAnchor('basics')
    select(n)
    search('')
    window.scrollTo(0, 0)
  }
  return (
    <div className="wrap subpage docs">
      <aside className="library">
        <h2>
          <BookOpen size={23} />
          Player wiki
        </h2>
        <SearchField
          className="search"
          label="Search guides"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Search guides"
        />
        <nav aria-label="Wiki guides">
          {['Basics', 'Game modes'].map(
            (group) =>
              matches.some((g) => g.group === group) && (
                <section key={group}>
                  <h3>{group}</h3>
                  {matches
                    .filter((g) => g.group === group)
                    .map((g) => (
                      <button
                        key={g.name}
                        aria-current={g === guide ? 'page' : undefined}
                        onClick={() => go(guides.indexOf(g))}
                      >
                        <g.icon size={17} />
                        {g.name}
                      </button>
                    ))}
                </section>
              ),
          )}
          {!matches.length && <p>No matching guides.</p>}
        </nav>
      </aside>
      <article className="article" key={topic}>
        <div className="crumbs">
          <button onClick={() => go(0)}>Wiki</button>
          <ChevronRight size={14} />
          {guide.group}
          <ChevronRight size={14} />
          <span>{guide.name}</span>
        </div>
        <h1>{guide.name}</h1>
        <p className="lead">{guide.lead}</p>
        <section id="basics" className="firstClaim">
          <div>
            <h2>{guide.section}</h2>
            <p>{guide.body}</p>
          </div>
          {topic === 3 && <ClaimPlot />}
        </section>
        <aside className="hint">
          <Info size={20} />
          <p>{guide.tip}</p>
        </aside>
        <section id="next">
          <h2>{guide.next}</h2>
          <p>
            {guide.detail
              .split(/(\/kit claim|\/trade)/g)
              .map((part, i) => (part.startsWith('/') ? <code key={i}>{part}</code> : part))}
          </p>
        </section>
        {guide.cmds.length > 0 ? (
          <section id="commands">
            <h2>Useful commands</h2>
            <div className="panel commandList">
              {guide.cmds.map(([code, text]) => (
                <Command key={code} code={code} text={text} />
              ))}
            </div>
          </section>
        ) : (
          <a className="rulesLink" href="https://wiki.left4craft.org/rules/" target="_blank" rel="noreferrer">
            Read the full server rules <ArrowUpRight size={16} />
          </a>
        )}
        <button className="nextGuide" onClick={() => go((topic + 1) % guides.length)}>
          Next guide · {guides[(topic + 1) % guides.length].name} <ChevronRight size={17} />
        </button>
      </article>
      <nav aria-label="On this page" className="wikiToc">
        <h3>On this page</h3>
        <a
          href="#basics"
          onClick={() => setActiveAnchor('basics')}
          aria-current={activeAnchor === 'basics' ? 'location' : undefined}
        >
          {guide.section}
        </a>
        <a
          href="#next"
          onClick={() => setActiveAnchor('next')}
          aria-current={activeAnchor === 'next' ? 'location' : undefined}
        >
          {guide.next}
        </a>
        {guide.cmds.length > 0 && (
          <a
            href="#commands"
            onClick={() => setActiveAnchor('commands')}
            aria-current={activeAnchor === 'commands' ? 'location' : undefined}
          >
            Useful commands
          </a>
        )}
      </nav>
    </div>
  )
}
