import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PNG } from 'pngjs'

// Both sizes of a mark should survive the final step to a flat browser PNG.
function read(name) {
  return PNG.sync.read(readFileSync(new URL('../assets/' + name + '.png', import.meta.url)))
}
test('the transparent status avatar keeps every ember inside a round Discord crop', () => {
  const { data, width, height } = read('status-avatar')
  assert.deepEqual([width, height], [512, 512])
  let painted = 0
  for (let i = 0; i < width * height; i++) {
    const alpha = data[i * 4 + 3]
    if (!alpha) continue
    painted++
    assert.equal(alpha, 255)
    const x = (i % width) + 0.5 - width / 2
    const y = Math.floor(i / width) + 0.5 - height / 2
    assert.ok(Math.hypot(x, y) < width / 2 - 8)
  }
  assert.ok(painted > width * height / 3)
})
test('the status favicon contains exact integer scales of the campfire tab sprite', () => {
  const ico = readFileSync(new URL('../assets/favicon.ico', import.meta.url))
  const tab = read('favicon')
  assert.deepEqual([...ico.subarray(0, 6)], [0, 0, 1, 0, 4, 0])
  for (let scale = 1; scale <= 4; scale++) {
    const entry = 6 + 16 * (scale - 1)
    const size = scale * 16
    const offset = ico.readUInt32LE(entry + 12)
    const frame = PNG.sync.read(ico.subarray(offset, offset + ico.readUInt32LE(entry + 8)))
    assert.deepEqual([ico[entry], ico[entry + 1], frame.width, frame.height], [size, size, size, size])
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const pixel = 16 * Math.floor(y / scale) + Math.floor(x / scale)
        assert.equal(frame.data.readUInt32BE(4 * (size * y + x)), tab.data.readUInt32BE(4 * pixel))
      }
  }
})
for (const name of ['monogram', 'lantern', 'lodge', 'islet', 'sunset']) {
  test(name + ' has a framed server icon and a native, limited-palette favicon', () => {
    const icon = read(name)
    const tab = read('favicon-' + name)
    assert.deepEqual([icon.width, icon.height, tab.width, tab.height], [64, 64, 16, 16])
    const colors = new Set()
    for (let i = 0; i < icon.data.length; i += 4) assert.equal(icon.data[i + 3], 255)
    let empty = 0
    for (let i = 0; i < tab.data.length; i += 4) {
      const alpha = tab.data[i + 3]
      assert.ok(alpha === 0 || alpha === 255)
      if (alpha === 0) empty++
      else colors.add(tab.data.readUInt32BE(i))
    }
    assert.ok(empty > 0 && empty < 192)
    assert.ok(colors.size >= 4 && colors.size <= 16, name + ' uses ' + colors.size + ' colors')
  })
}
test('L4 grove retains three visibly lit treetops below the wordmark', () => {
  const { data, width } = read('monogram')
  for (const [x, y] of [
    [15, 38],
    [32, 31],
    [49, 38],
  ]) {
    const treetop = data.readUInt32BE((y * width + x) * 4)
    assert.ok([0x8fd357ff, 0xd3ed7bff].includes(treetop))
  }
})
