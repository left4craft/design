import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PNG } from 'pngjs'

// Both sizes of a mark should survive the final step to a flat browser PNG.
function read(name) {
  return PNG.sync.read(readFileSync(new URL('../assets/' + name + '.png', import.meta.url)))
}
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
