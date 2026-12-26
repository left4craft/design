import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PageHero, ServerAddress } from '@left4craft/ui'
import { records } from '@left4craft/ui/scenes/records'
import { frames, width, height } from '../dist/scenes/pixel.js'

test('the page heading and action work before the canvas mounts', () => {
  const html = renderToStaticMarkup(
    createElement(PageHero, { title: 'World archives', scene: records }, createElement(ServerAddress)),
  )
  assert.match(html, /<h1>World archives<\/h1>/)
  assert.match(html, /mc\.left4craft\.com/)
  assert.match(html, /<canvas [^>]*width="320" height="96" aria-hidden="true"/)
})

// Compare paint commands without adding a native canvas dependency.
function fingerprint(draw, frame) {
  const hash = createHash('sha256')
  const painted = new Uint8Array(width * height)
  const ctx = {
    createLinearGradient(...points) {
      hash.update(points.join(','))
      return { addColorStop: (at, color) => hash.update(at + color) }
    },
    fillRect(x, y, w, h) {
      assert.ok([x, y, w, h].every(Number.isInteger))
      hash.update([this.fillStyle, x, y, w, h].join(','))
      // A translucent glint alone cannot fill a hole between sky and hills.
      if (typeof this.fillStyle === 'string' && this.fillStyle.length === 9) return
      const left = Math.max(0, Math.min(x, x + w))
      const right = Math.min(width, Math.max(x, x + w))
      if (right <= left) return
      for (let row = Math.max(0, Math.min(y, y + h)); row < Math.min(height, Math.max(y, y + h)); row++) {
        painted.fill(1, row * width + left, row * width + right)
      }
    },
  }
  draw(ctx, frame)
  const gap = painted.indexOf(0)
  assert.equal(gap, -1, `Unpainted pixel at (${gap % width}, ${Math.floor(gap / width)}) in frame ${frame}`)
  return hash.digest('hex')
}

test('records loops on the pixel grid', () => {
  const start = fingerprint(records, 0)
  assert.notEqual(fingerprint(records, 13), start)
  assert.equal(fingerprint(records, frames), start)
})
