import { useState } from 'react'
import {
  Article,
  Gallery,
  ModerationTable,
  Breadcrumbs,
  Callout,
  Command,
  Contents,
  DataTable,
  Disclosure,
  GuideNav,
  PageTitle,
  Steps,
  SearchField,
  SelectField,
  Pagination,
  Button,
  Modal,
  Feedback,
  PlayerIdentity,
  Panel,
  SegmentedControl,
} from '@left4craft/ui'
import { BookOpen, ShieldCheck } from 'lucide-react'
import face from '../art/twigo.png'
import alex from '../art/eartharoid.png'
import photo from '../art/1.webp'
import second from '../art/2.webp'
import third from '../art/3.webp'

const guides = [
  { label: 'Chat commands', href: '#wiki', keywords: 'message reply whisper' },
  { label: 'Old worlds', href: '#wiki/worlds', keywords: 'archive downloads' },
  { label: 'Survival', href: '#wiki/survival', keywords: 'game mode claims' },
]
const titles = [
  ['Private messages', 'Replying'],
  ['Downloads', 'Region files'],
  ['Getting started', 'Land claims'],
]
export function Wiki({ id, anchor }: { id?: string; anchor?: string }) {
  const index = id === 'worlds' ? 1 : id === 'survival' ? 2 : 0
  const guide = guides[index]
  const links = titles[index].map((label, i) => ({ label, href: '#wiki/' + (id || 'chat') + '/' + i }))
  return (
    <div className="docs-preview">
      <GuideNav
        active={guide.href}
        groups={[
          { label: 'Player wiki', links: guides.slice(0, 2) },
          { label: 'Game modes', links: guides.slice(2) },
        ]}
      />
      <Article
        updated="Last updated Nov 18, 2026"
        editHref="https://github.com/left4craft/wiki"
        previous={guides[index - 1]}
        next={guides[index + 1]}
      >
        <Breadcrumbs
          links={[
            { label: 'Wiki', href: '#wiki' },
            { ...guide, href: index ? guide.href : '#wiki/chat' },
          ]}
        />
        <PageTitle
          eyebrow={
            <>
              <BookOpen size={16} />
              Player guide
            </>
          }
        >
          {guide.label}
        </PageTitle>
        {index === 0 ? (
          <>
            <p>
              Send a private message to another player with Left4Chat. Press <kbd>T</kbd> to open chat, then
              type a command.
            </p>
            <h2 id="topic0">Private messages</h2>
            <Command value="/message <player> <message>">Send a message to one player.</Command>
            <Callout tone="hint" title="Try it in chat">
              Replace the placeholders, including the brackets, with a name and a message. For example,{' '}
              <code>/msg Alex Meet at spawn?</code>
            </Callout>
            <h2 id="topic1">Replying</h2>
            <Command value="/reply <message>">Reply to your last private message.</Command>
            <Disclosure summary="Which shortcuts can I use?">
              Use <code>/r</code> for replies and <code>/msg</code> or <code>/tell</code> to start a
              conversation.
            </Disclosure>
          </>
        ) : index === 1 ? (
          <>
            <p>Revisit earlier builds or download just the region you need.</p>
            <h2 id="topic0">Downloads</h2>
            <DataTable caption="Survival world downloads">
              <thead>
                <tr>
                  <th>World</th>
                  <th>Seed</th>
                  <th>Spawn</th>
                  <th>Size</th>
                  <th>Files</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['1.18', '-796373454075539119', '1087, 93, -509', '17.5 GB', '18'],
                  ['1.19', '6418865445771694308', '841, 93, -602', '16.2 GB', '19'],
                ].map(([name, seed, spawn, size, key]) => (
                  <tr key={key}>
                    <td>{name}</td>
                    <td>
                      <code>{seed}</code>
                    </td>
                    <td>{spawn}</td>
                    <td>{size}</td>
                    <td>
                      <a href={'https://l4c.link/' + key + '-survival-files'}>Browse</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </DataTable>
            <h2 id="topic1">Region files</h2>
            <Steps
              items={[
                'Identify the region containing your build.',
                'Browse the uncompressed world files.',
                <>
                  Find the corresponding files in <code>region/</code> and <code>entities/</code>.
                </>,
              ]}
            />
          </>
        ) : (
          <>
            <Gallery
              label="Player builds"
              slides={[photo, second, third].map((src, i) => ({
                src,
                alt: 'Left4Craft player builds · ' + (i + 1) + ' of 3',
              }))}
            />
            <h2 id="topic0">Getting started</h2>
            <Command value="/survival">Travel to Survival from the hub.</Command>
            <h2 id="topic1">Land claims</h2>
            <p>Protect your first home with a chest. Use a golden shovel to expand the claim.</p>
          </>
        )}
      </Article>
      <Contents links={links} active={links[Number(anchor) || 0]?.href} />
    </div>
  )
}

const records = Array.from({ length: 13 }, (_, i) => ({
  id: String(i),
  src: i % 2 ? alex : face,
  name: ['Fern', 'Rowan', 'Briar', 'Clover'][i % 4] + (i >= 4 ? i : ''),
  actor: i % 2 ? 'Hazel' : 'Ash',
  type: ['Ban', 'Mute', 'Warning', 'Kick'][i % 4],
  reason: ['Griefing', 'Spam', 'Chat filter', 'Idle'][i % 4],
  date: 'Nov ' + (26 - i) + ', 2026',
  expires: i % 4 === 0 ? 'Permanent' : 'Expired',
  uuid: '00000000-0000-0000-0000-' + String(i + 1).padStart(12, '0'),
}))
export function Moderation() {
  const [q, search] = useState('')
  const [by, filter] = useState('player')
  const [page, set] = useState(1)
  const [kind, change] = useState('All')
  const [item, show] = useState<(typeof records)[number]>()
  const list = records.filter(
    (r) =>
      (kind === 'All' || r.type === kind) &&
      (by === 'player' ? r.name + ' ' + r.uuid : r.actor).toLowerCase().includes(q.trim().toLowerCase()),
  )
  return (
    <div className="stack">
      <PageTitle
        eyebrow={
          <>
            <ShieldCheck size={17} />
            Community
          </>
        }
      >
        Moderation history
      </PageTitle>
      <Panel className="stack">
        <div className="filters">
          <SelectField
            label="Search by"
            value={by}
            onChange={(e) => {
              filter(e.target.value)
              set(1)
            }}
          >
            <option value="player">Player</option>
            <option value="actor">Staff member</option>
          </SelectField>
          <SearchField
            label="Search history"
            placeholder={by === 'player' ? 'Username or UUID' : 'Staff name'}
            value={q}
            onChange={(e) => {
              search(e.target.value)
              set(1)
            }}
          />
        </div>
        <SegmentedControl
          label="Action"
          value={kind}
          options={['All', 'Ban', 'Mute', 'Warning', 'Kick'].map((value) => ({ value, label: value }))}
          onChange={(value) => {
            change(value)
            set(1)
          }}
        />
        {list.length ? (
          <>
            <ModerationTable rows={list.slice((page - 1) * 5, page * 5)} onDetails={(r) => show(r)} />
            <Pagination page={page} pageSize={5} total={list.length} onChange={set} />
          </>
        ) : (
          <Feedback state="empty" title="No records found">
            <Button
              onClick={() => {
                search('')
                change('All')
              }}
            >
              Clear filters
            </Button>
          </Feedback>
        )}
      </Panel>
      <Modal title="Record details" open={!!item} onClose={() => show(undefined)}>
        {item && (
          <div className="stack">
            <PlayerIdentity name={item.name} detail={item.uuid} src={item.actor === 'Ash' ? face : alex} />
            <Callout title={item.type + ' · ' + item.reason}>
              Issued by {item.actor} on {item.date} in Survival. {item.expires}.
            </Callout>
            <Button
              onClick={() => {
                filter('actor')
                search(item.actor)
                change('All')
                set(1)
                show(undefined)
              }}
            >
              History by {item.actor}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
