import { Download, Flame } from 'lucide-react'
import { Landscape, Panel } from '@left4craft/ui'
import { pageScenes } from './pageScenes'
import flame from '@left4craft/ui/assets/server-icon.png'
import mark from '@left4craft/ui/assets/monogram.png'
import favicon from '@left4craft/ui/assets/favicon.png'
import groveTab from '@left4craft/ui/assets/favicon-monogram.png'
import sunset from '@left4craft/ui/assets/sunset.png'
import sunsetTab from '@left4craft/ui/assets/favicon-sunset.png'
import lantern from '@left4craft/ui/assets/lantern.png'
import lanternTab from '@left4craft/ui/assets/favicon-lantern.png'
import lodge from '@left4craft/ui/assets/lodge.png'
import lodgeTab from '@left4craft/ui/assets/favicon-lodge.png'
import islet from '@left4craft/ui/assets/islet.png'
import isletTab from '@left4craft/ui/assets/favicon-islet.png'
import banner from '@left4craft/ui/assets/server-banner.png'
import pine from '@left4craft/ui/assets/survival.png'
import gem from '@left4craft/ui/assets/creative.png'
import cap from '@left4craft/ui/assets/partygames.png'
import bolt from '@left4craft/ui/assets/proxy.png'
import portal from '@left4craft/ui/assets/hub.png'
import globe from '@left4craft/ui/assets/website.png'
import tome from '@left4craft/ui/assets/wiki.png'
import chain from '@left4craft/ui/assets/links.png'
import chest from '@left4craft/ui/assets/downloads.png'
import wide from '@left4craft/ui/assets/market-wide.png'
import medium from '@left4craft/ui/assets/market-medium.png'
import compact from '@left4craft/ui/assets/market-compact.png'
import './assets.css'

const marks = [
  ['Campfire', 'server-icon', flame, favicon],
  ['L4 grove', 'monogram', mark, groveTab],
  ['Sunset', 'sunset', sunset, sunsetTab],
  ['Lantern', 'lantern', lantern, lanternTab],
  ['Lodge', 'lodge', lodge, lodgeTab],
  ['Sky island', 'islet', islet, isletTab],
] as const
const sprites = [
  ['Survival', 'survival', pine],
  ['Creative', 'creative', gem],
  ['Party Games', 'partygames', cap],
  ['Velocity', 'proxy', bolt],
  ['Hub', 'hub', portal],
  ['Main website', 'website', globe],
  ['Wiki', 'wiki', tome],
  ['Short links', 'links', chain],
  ['Downloads', 'downloads', chest],
] as const
const scenes = [
  ['Wide', '480 × 96', wide],
  ['Medium', '320 × 104', medium],
  ['Compact', '180 × 128', compact],
] as const
function Save({ src, file, label }: { src: string; file: string; label: string }) {
  return (
    <a download={file + '.png'} href={src} aria-label={'Download ' + file + '.png'}>
      {label}
      <Download aria-hidden size={16} />
    </a>
  )
}
export function Assets({ selected, onSelect }: { selected: string; onSelect: (src: string) => void }) {
  return (
    <main className="artboard">
      <div className="art-kicker">
        <Flame size={19} /> Left4Craft &nbsp; / &nbsp; Ember Pixel
      </div>
      <h1>Pixel art collection</h1>
      <p>
        Six pairs of server icons and favicons. Compare the enlarged art with the originals below, then select
        a label to download the PNG.
      </p>
      <div className="marks icon-pairs">
        {marks.map(([name, file, src, tab]) => (
          <Panel key={file}>
            <div className="art-choice">
              <h3>{name}</h3>
              <button
                type="button"
                aria-pressed={selected === tab}
                aria-label={'Try ' + name + ' favicon'}
                onClick={() => onSelect(tab)}
              >
                {selected === tab ? 'In this tab' : 'Try in tab'}
              </button>
            </div>
            <div className="art-stage">
              <div className="enlarged">
                <img src={src} alt={name + ' server icon'} width={128} />
              </div>
              <div className="enlarged">
                <img src={tab} alt={name + ' favicon'} width={80} />
              </div>
              <div className="native">
                <img src={src} alt="" width={64} />
              </div>
              <div className="native">
                <img src={tab} alt="" width={16} />
              </div>
              <div>
                <Save {...{ file, src }} label="Server icon" />
                <small>64 × 64</small>
              </div>
              <div>
                <Save
                  file={file === 'server-icon' ? 'favicon' : 'favicon-' + file}
                  src={tab}
                  label="Favicon"
                />
                <small>16 × 16</small>
              </div>
            </div>
          </Panel>
        ))}
      </div>
      <Panel className="listing">
        <img width={936} src={banner} alt="Left4Craft • mc.left4craft.org, campfire and cabin at dusk" />
        <div className="art-caption">
          <Save src={banner} file="server-banner" label="Server listing banner" />
          <small>468 × 60</small>
        </div>
      </Panel>
      <h2>Service sprites</h2>
      <div className="marks modes-art">
        {sprites.map(([name, file, src]) => (
          <Panel key={file}>
            <img width={64} src={src} alt="" />
            <div>
              <Save {...{ file, src }} label={name} />
              <small>16 × 16</small>
            </div>
          </Panel>
        ))}
      </div>
      <h2>Page landscapes</h2>
      <div className="page-scenes">
        {pageScenes.map(([title, scene]) => (
          <figure key={title}>
            <Landscape draw={scene} />
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
      <h2>Market at sunset</h2>
      <p>Three compositions keep both stalls in frame as the available space changes.</p>
      {scenes.map(([label, size, src]) => (
        <Panel className="scene-art" key={label}>
          <img
            width={label === 'Wide' ? 960 : label === 'Medium' ? 640 : 360}
            src={src}
            alt={label + ' market scene'}
          />
          <div className="art-caption">
            <Save src={src} file={'market-' + label.toLowerCase()} label={label} />
            <small>{size}</small>
          </div>
        </Panel>
      ))}
    </main>
  )
}
