import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { PNG } from 'pngjs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Button, ButtonLink, GameModeCard, SearchField, ServerAddress, ServiceSprite, StoreBanner } from '@left4craft/ui'

const render = (component, props) => renderToStaticMarkup(createElement(component, props))
test('actions preserve native semantics', () => {
  assert.match(render(Button, { disabled: true }), /disabled/)
  assert.match(render(Button, {}), /type="button"/)
  assert.match(render(Button, { type: 'submit' }), /type="submit"/)
  assert.match(render(ButtonLink, { href: '/wiki' }), /^<a .*href="\/wiki"/)
  assert.match(render(SearchField, { label: 'Find a guide' }), /aria-label="Find a guide"/)
})
test('server, mode and store text render without browser APIs', () => {
  assert.match(render(ServerAddress, {}), /mc\.left4craft\.com/)
  assert.match(
    render(GameModeCard, { name: 'Creative', mode: 'creative', href: '/creative', children: 'Build a home' }),
    /<h3>Creative<\/h3><p>Build a home<\/p>/,
  )
  assert.match(render(StoreBanner, {}), /<h1>Server store<\/h1>/)
})
test('art masters reproduce all checked-in exports', () => {
  execFileSync(process.execPath, [fileURLToPath(new URL('../art/draw.mjs', import.meta.url)), '--check'])
})
test('service sprites decorate adjacent labels without duplicating their accessible names', () => {
  const services = ['proxy', 'hub', 'survival', 'creative', 'partygames', 'website', 'wiki', 'links', 'downloads']
  for (const service of services) {
    const html = render(ServiceSprite, { service })
    assert.match(html, /aria-hidden="true"/)
    assert.ok(html.includes('data-service="' + service + '"'))
  }
})
const sizes = {
  'server-icon': [64, 64],
  monogram: [64, 64],
  favicon: [16, 16],
  'server-banner': [468, 60],
  proxy: [16, 16],
  hub: [16, 16],
  website: [16, 16],
  wiki: [16, 16],
  links: [16, 16],
  downloads: [16, 16],
  survival: [16, 16],
  creative: [16, 16],
  partygames: [16, 16],
  'market-wide': [480, 96],
  'market-medium': [320, 104],
  'market-compact': [180, 128],
}
for (const [name, expected] of Object.entries(sizes)) {
  test(name + ' has the right grid and hard edges', () => {
    const { width, height, data } = PNG.sync.read(
      readFileSync(new URL('../assets/' + name + '.png', import.meta.url)),
    )
    assert.deepEqual([width, height], expected)
    const colors = new Set()
    let transparent = 0
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3]
      assert.ok(alpha === 0 || alpha === 255)
      if (!alpha) transparent++
      else colors.add(data.readUInt32BE(i))
    }
    assert.ok(colors.size >= 4)
    if (width === 16) {
      assert.ok(transparent > 0 && transparent < 192)
      assert.ok(colors.size <= 16)
      for (let y = 0; y < height; y++) {
        assert.equal(data[(y * width) * 4 + 3], 0)
        assert.equal(data[(y * width + width - 1) * 4 + 3], 0)
      }
    } else assert.equal(transparent, 0)
  })
}
test('brand and reading colors have at least 4.5 to 1 contrast', () => {
  const tokens = readFileSync(new URL('../tokens.css', import.meta.url), 'utf8')
  function luminance(name) {
    const hex = tokens.match(new RegExp('--l4c-' + name + ':\\s*#([0-9a-f]{6});', 'i'))[1]
    return hex.match(/../g).reduce((sum, pair, index) => {
      const c = parseInt(pair, 16) / 255
      return sum + [0.2126, 0.7152, 0.0722][index] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
    }, 0)
  }
  function check(light, dark) {
    assert.ok((luminance(light) + 0.05) / (luminance(dark) + 0.05) >= 4.5, light + ' on ' + dark)
  }
  check('primary', 'on-primary')
  for (const color of ['text', 'muted', 'accent'])
    for (const surface of ['background', 'panel']) check(color, surface)
})
