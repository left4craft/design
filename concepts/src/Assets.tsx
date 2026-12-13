import { Download, Flame } from 'lucide-react'
import { Panel } from '@left4craft/ui'
import flame from '@left4craft/ui/assets/server-icon.png'
import mark from '@left4craft/ui/assets/monogram.png'
import favicon from '@left4craft/ui/assets/favicon.png'
import banner from '@left4craft/ui/assets/server-banner.png'
import pine from '@left4craft/ui/assets/survival.png'
import gem from '@left4craft/ui/assets/creative.png'
import cap from '@left4craft/ui/assets/partygames.png'
import wide from '@left4craft/ui/assets/market-wide.png'
import medium from '@left4craft/ui/assets/market-medium.png'
import compact from '@left4craft/ui/assets/market-compact.png'
import './assets.css'

const marks = [
  ['Campfire', 'server-icon', flame, 64],
  ['L4 monogram', 'monogram', mark, 64],
  ['Favicon', 'favicon', favicon, 16],
] as const
const modes = [
  ['Survival', 'survival', pine],
  ['Creative', 'creative', gem],
  ['Party Games', 'partygames', cap],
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
export function Assets() {
  return (
    <main className="artboard">
      <div className="art-kicker">
        <Flame size={19} /> Left4Craft &nbsp; / &nbsp; Ember Pixel
      </div>
      <h1>Pixel art collection</h1>
      <p>
        Two server icon proposals and a matching set of graphics. Select a label to download the original PNG.
      </p>
      <div className="marks">
        {marks.map(([name, file, src, size]) => (
          <Panel key={file}>
            <div className="art-stage">
              <img src={src} alt={name} width={128} />
              <img src={src} alt="" width={size} />
            </div>
            <div className="art-caption">
              <Save {...{ file, src }} label={name} />
              <small>
                {size} × {size}
              </small>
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
      <div className="marks modes-art">
        {modes.map(([name, file, src]) => (
          <Panel key={file}>
            <img width={64} src={src} alt="" />
            <div>
              <Save {...{ file, src }} label={name} />
              <small>16 × 16</small>
            </div>
          </Panel>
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
