// Original pixel masters. Positions are in native pixels. Run pnpm art to export.
import { badges } from './marks.mjs'
import { PNG } from 'pngjs'
import { readFileSync, writeFileSync } from 'node:fs'

const palette = {
  k: '101e22',
  d: '102625',
  f: '203936',
  t: '28544a',
  j: '387753',
  g: '4caf50',
  l: '8fd357',
  m: 'd3ed7b',
  b: '35202a',
  v: '5b3030',
  w: '904630',
  u: 'c9753d',
  o: 'f3913c',
  a: 'ffcb73',
  y: 'ffe483',
  h: 'fff5d8',
  r: 'b53336',
  e: 'ec4b2f',
  s: 'ff7141',
  i: '243759',
  p: '315783',
  c: '2489ac',
  x: '4cd4d7',
  z: 'b4f8ed',
  D: '563598',
  B: '9754d2',
  A: 'd891ff',
  H: 'ffe6ff',
}
const colors = new Map()
let canvas, seed
function start(width, height) {
  canvas = new PNG({ width, height })
  seed = 926
}
function random(n) {
  seed = (seed * 16807) % 2147483647
  return Math.floor((seed / 2147483647) * n)
}
function exportAsset(file, bytes) {
  const path = new URL('../assets/' + file, import.meta.url)
  if (process.argv.includes('--check')) {
    if (!readFileSync(path).equals(bytes)) throw Error(file + ' differs from its master. Run pnpm art.')
  } else writeFileSync(path, bytes)
}
function save(file) {
  exportAsset(file + '.png', PNG.sync.write(canvas))
}
function box(x, y, w, h, key) {
  if (!colors.has(key)) {
    const hex = palette[key] ?? key
    if (!/^[0-9a-f]{6}$/i.test(hex)) throw Error('Invalid paint ' + key)
    colors.set(key, parseInt(hex + 'ff', 16))
  }
  x = Math.round(x)
  y = Math.round(y)
  for (let row = Math.max(y, 0); row < Math.min(y + h, canvas.height); row++) {
    for (let col = Math.max(x, 0); col < Math.min(x + w, canvas.width); col++)
      canvas.data.writeUInt32BE(colors.get(key), 4 * (col + row * canvas.width))
  }
}
function sprite(rows, x, y, scale = 1) {
  if (rows.some((line) => line.length !== rows[0].length)) throw Error('Uneven sprite rows: ' + rows[0])
  if (x < 0 || y < 0 || x + scale * rows[0].length > canvas.width || y + scale * rows.length > canvas.height)
    throw Error('Sprite exceeds its canvas')
  rows.forEach((line, row) =>
    [...line].forEach((key, col) => {
      if (key !== '.') box(x + col * scale, y + row * scale, scale, scale, key)
    }),
  )
}
function spark(x, y, c = 'a') {
  box(x - 1, y, 3, 1, c)
  box(x, y - 1, 1, 3, c)
}
const fire = [
  '........b..........',
  '........be.........',
  '........bre........',
  '.......beoe........',
  '......beooeb..e....',
  '.....beoyooeb.eb...',
  '...b.beoyyoebbeeb..',
  '..bebeoayyoeeoeeb..',
  '..beeoayhyooooaeb..',
  '.beoooyhhyyaooaeb..',
  '.beoayhhhhyyaaooeb.',
  '.beoayhhhhhyyyoeeb.',
  '..beoyhhhhhyyooeb..',
  '..bbeoyhhhyyaoebb..',
  '.buwbbeooyoeebwubb.',
  'buaaubbbbbbbbuauuwb',
  'buwuwbuuuwuuwuwuwwb',
  '.bwwbwwvvvwwvbwwwb.',
  '..bbvvvvbbbbvvbbb..',
  '....bbbb....bb.....',
]
const icons = {
  // Velocity. A lightning bolt cuts through two swept-back wings.
  proxy: [
    '........bbbbb...',
    '.......bhyyob...',
    '.......byyob....',
    '......bhyob.....',
    '.kkkk.byyobkkkk.',
    '.khhhbhyobzhhhk.',
    '..kxzbhyyabxxk..',
    '..khbyyyyobzhk..',
    '...kbbbyobxpk...',
    '...kzhbyobzk....',
    '....kpbyobk.....',
    '.....byob.......',
    '....baob........',
    '....bob.........',
    '....bb..........',
    '................',
  ],
  // A stone arch lit from within by the spawn portal.
  hub: [
    '................',
    '......kkkk......',
    '....kkhayykk....',
    '...kzhboobzck...',
    '..kzzpbbbbppck..',
    '..kcpkABDDkcpk..',
    '..kkkABHBDikkk..',
    '..kzxkBBDikxck..',
    '..kxpkDBBHkcpk..',
    '..kkkiDDBBikkk..',
    '..kzxkHDDikxck..',
    '..kcpkiDBikcpk..',
    '.kzxckkkkkkccpk.',
    '.kpppzzxxxxpikk.',
    '..kkkkkkkkkkkk..',
    '................',
  ],
  website: [
    '................',
    '......kkkk......',
    '....kkzxxckk....',
    '...kzmmllcxck...',
    '..kzmllgjccmlk..',
    '..khllgxxcllgk..',
    '.kzxggxxcllljjk.',
    '.kxxglgxccggjtk.',
    '.kcxclllgccgjpk.',
    '.kcxccgggjcjjpk.',
    '..kcccgjtppjpk..',
    '..kpccjjppppik..',
    '...kppjpppiik...',
    '....kkpiiikk....',
    '......kkkk......',
    '................',
  ],
  wiki: [
    '................',
    '................',
    '...bbbb..bbbb...',
    '..bhhhhbbhhhyb..',
    '.byhhhhyyhhhhyb.',
    '.byuuuhyahuuuyb.',
    '.byhhhhyahhhhyb.',
    '.byuuhhyahuuhyb.',
    '.byhhhhyahhhhyb.',
    '.byyyhhyaheyhyb.',
    '.buuaayyaaesaub.',
    '.brrruuaaursrvb.',
    '..bbbrvvvvrrbb..',
    '.....bbbbbbb....',
    '................',
    '................',
  ],
  // A brass link looped through a blue steel link.
  links: [
    '................',
    '.........kkkk...',
    '........khyyak..',
    '.......khyaaoak.',
    '......khykkkaok.',
    '.....khykk.kaok.',
    '.....kykkhykaok.',
    '...kkkkkhykkok..',
    '..kzhkkzxkkk....',
    '.kzxkkzxkck.....',
    '.kzxk.kkxck.....',
    '.kxxkkkxcpk.....',
    '.kcxxxccpk......',
    '..kpccppk.......',
    '...kkkkk........',
    '................',
  ],
  // An emerald arrow dropping into a brass-latched chest.
  downloads: [
    '......kkkk......',
    '.....khmlgk.....',
    '.....kmlggk.....',
    '.....kmlgjk.....',
    '..kkkkllgjkkkk..',
    '..khmmllggggjk..',
    '...kmllgggjtk...',
    '....klgggjtk....',
    '..bb.kggjtk.bb..',
    '.byob.kjtk.boab.',
    '.baovbbkkbbvwob.',
    '.bwoooohyoooowb.',
    '.bwowwbaobwwowb.',
    '.bvvwwvbbvwwvvb.',
    '..bbbbbbbbbbbb..',
    '................',
  ],
  survival: [
    '.......kk.......',
    '......kmlk......',
    '.....kmlggk.....',
    '....kllggjjk....',
    '...klggjjjttk...',
    '.....klgjtk.....',
    '....kmlggjjk....',
    '...kllggjjttk...',
    '..klggjjjttttk..',
    '....kllggjjk....',
    '...kmlgggjjtk...',
    '..kllggjjjtttk..',
    '.klggjjtjjttttk.',
    '..kkkkwuvkkkkk..',
    '.....kwuwvk.....',
    '......kkkk......',
  ],
  creative: [
    '................',
    '................',
    '....kkkkkkkk....',
    '...khzzhhzxxk...',
    '..khzhzzzzxxck..',
    '.kzhhhxxxxxccck.',
    '.kxhzhxxccxxxck.',
    '..kxczxxccxcik..',
    '...kpzxcccpxk...',
    '....kxxccppk....',
    '.....kxccpk.....',
    '......kxpk......',
    '.......kk.......',
    '................',
    '................',
    '................',
  ],
  partygames: [
    '................',
    '......kkkk......',
    '....kksshhkk....',
    '...kssseehhek...',
    '..khhseeeerrrk..',
    '..khheeehherrk..',
    '.kseeeehhheerrk.',
    '.keeerrhherrvvk.',
    '.krrrvvvvvvvvbk.',
    '..kkbuaaaowbkk..',
    '....khyhyawk....',
    '....khbyybwk....',
    '....khbyybwk....',
    '....kyaaauuk....',
    '.....kkkkkk.....',
    '................',
  ],
}
for (const [name, rows] of Object.entries(icons)) {
  start(16, 16)
  sprite(rows, 0, 0)
  save(name)
}
const favicon = [
  '.......e........',
  '.......ee.......',
  '......eoe.......',
  '......eooe......',
  '.....eoyoe..e...',
  '....eoyyooeee...',
  '..eeooyhyoeoe...',
  '..eooohhyoaooe..',
  '..eoayhhhyaooe..',
  '..eoayhhhyyooe..',
  '...eoayhyyaoe...',
  '..bbbeoooeebbb..',
  '.buuwbbbbbbuwub.',
  '.buwvuwuwwvwuub.',
  '..bbwwvvvvvvbb..',
  '....bbbbbbbb....',
]

// Keep the original tab drawing on 1× through 4× displays. ICO entries can
// store full RGBA PNGs, so no color quantization or anti-aliasing is needed.
const scales = [1, 2, 3, 4]
const directory = Buffer.alloc(6 + 16 * scales.length)
directory.writeUInt16LE(1, 2)
directory.writeUInt16LE(scales.length, 4)
let offset = directory.length
const frames = scales.map((scale, index) => {
  const size = 16 * scale
  start(size, size)
  sprite(favicon, 0, 0, scale)
  if (scale === 1) save('favicon')
  const bytes = PNG.sync.write(canvas)
  const entry = 6 + index * 16
  directory[entry] = directory[entry + 1] = size
  directory.writeUInt16LE(1, entry + 4)
  directory.writeUInt16LE(32, entry + 6)
  directory.writeUInt32LE(bytes.length, entry + 8)
  directory.writeUInt32LE(offset, entry + 12)
  offset += bytes.length
  return bytes
})
exportAsset('favicon.ico', Buffer.concat([directory, ...frames]))

// The same fire that lights the server banner, with room for Discord's round crop.
start(512, 512)
sprite(fire, 56, 46, 21)
sprite(['..o.', '....', '.sy.', '.o..'], 77, 67, 21)
sprite(['.a.', 'aha', '.a.'], 308, 46, 21)
box(413, 172, 21, 21, 'o')
save('status-avatar')

// Three stepped branch tiers with irregular tips.
function pine(x, base, height, shadow, face = shadow) {
  box(x - 1, base - height, 2, height, shadow)
  for (let tier = 0; tier < 4; tier++) {
    const top = base - height + Math.floor(height * tier * 0.16)
    const depth = Math.ceil(height * (0.27 + tier * 0.045))
    for (let j = 1; j < depth; j++) {
      const r = Math.floor(j * 0.51) + random(2)
      box(x - r, top + j, 2 * r + 1, 1, shadow)
      box(x - r, top + j, random(r + 1), 1, face)
      if (random(3) === 0) box(x + r, top + j, 1, 2, shadow)
    }
  }
}
badges({ start, box, sprite, spark, save })

// The middle of the sky stays clear for live interface text.
function valley(w, h, phone = false) {
  start(w, h)
  const lake = Math.floor(h * 0.77)
  const bands = ['fca07d', 'ffb283', 'ffc489', 'ffd38f', 'ffdf99', 'ffe6a4', 'ffe6a4', 'ffdd94', 'ffca81']
  for (let y = 0; y <= lake; y++) box(0, y, w, 1, bands[Math.floor((y * 8) / lake)])
  for (let i = 0; i < w / 4; i++) {
    const x = random(w),
      y = random(Math.floor(h * 0.5))
    if (Math.abs(x / w - 0.5) < 0.25 || phone) continue
    box(x, y, random(20) + 3, 1, random(3) ? 'ffda9f' : 'fff1bb')
    if (i % 3 === 1) box(x - 5, y + 2, random(10) + 1, 1, 'fff1bb')
  }
  const sun = Math.floor(w * (phone ? 0.65 : 0.712))
  const sy = Math.floor(h * (phone ? 0.57 : 0.465)),
    radius = Math.round(h * 0.09)
  for (let dy = -radius; dy <= radius; dy++) {
    const dx = Math.round(Math.sqrt(radius ** 2 - dy ** 2))
    box(sun - dx, sy + dy, dx * 2 + 1, 1, 'fffac0')
  }
  for (const [layer, color] of ['e98d67', 'be6054', '824754', '51374b', '323140'].entries()) {
    let noise = 0
    for (let x = 0; x < w; x++) {
      noise = Math.min(3, Math.max(-3, noise + (random(3) - 1) * 0.72))
      const t = x / w
      const peak =
        Math.abs(t - 0.5) * 0.56 + Math.sin(t * 25 + layer) * 0.048 + Math.sin(t * 51 + layer * 1.3) * 0.023
      const y = Math.round(lake - h * ((phone ? 0.105 : 0.14) + peak - layer * 0.052) + noise)
      box(x, y, 1, lake - y, color)
      if (layer > 1 && random(3) === 1) box(x, y - random(5), 1, 6, color)
    }
  }
  box(0, lake, w, h - lake, '805261')
  for (let y = lake; y < h; y++) {
    for (let i = 0; i < w / 6; i++)
      box(random(w), y, random(9) + 1, 1, ['5b4258', 'b76b62', 'd8876d', '67495e'][random(4)])
    for (let i = 0; i < 4; i++) box(sun + random(34) - 20, y, random(14) + 2, 1, random(2) ? 'a' : 'fff1bb')
  }
  for (const side of [0, 1]) {
    const edge = (x) => (side ? w - x - 1 : x)
    const size = phone ? 0.26 : 0.205
    for (let x = 0; x < w * 0.41; x++) {
      let y = Math.round(lake - 3 + Math.pow(x / (w * 0.38), 2) * h * 0.24) + random(2)
      box(edge(x), y, 1, h - y, 'd')
      if (random(2)) box(edge(x), y, 1, random(3) + 1, '285049')
    }
    for (let i = 0; i < w / 18; i++) {
      const x = random(Math.floor(w * size))
      const ht = (1 - x / (w * size)) * (phone ? 0.26 : 0.49) * h + random(11) + 6
      pine(edge(x), lake + 3, Math.floor(ht), 'f', 't')
    }
    pine(edge(Math.floor(w * 0.036)), lake + 8, Math.floor(h * (phone ? 0.41 : 0.71)), 'd', 'f')
  }
  for (let x = 0; x < w; x++) {
    const y = h - Math.floor(h * (0.075 + 0.075 * Math.abs(Math.cos((2 * Math.PI * x) / w)))) + random(3)
    box(x, y, 1, h - y, 'k')
    if (random(2)) box(x, y, 1, random(4) + 1, 'd')
    if (!random(5)) box(x, y - 1, random(5) + 1, 1, 't')
  }
}
function lantern(x, y) {
  box(x - 1, y - 3, 3, 4, 'b')
  box(x - 3, y, 7, 9, 'b')
  box(x - 2, y + 1, 5, 6, 'o')
  box(x - 1, y + 2, 3, 4, 'y')
  box(x - 1, y + 2, 2, 3, 'h')
  box(x - 2, y + 7, 5, 1, 'u')
}
function chest(x, y) {
  box(x, y + 2, 20, 13, 'k')
  box(x + 2, y, 16, 15, 'b')
  box(x + 1, y + 2, 18, 4, 'w')
  box(x + 2, y + 1, 15, 3, 'u')
  box(x + 1, y + 7, 18, 6, 'w')
  box(x + 1, y + 7, 16, 2, 'u')
  for (const dx of [3, 15]) {
    box(x + dx, y + 1, 2, 12, 'o')
    box(x + dx, y + 1, 2, 2, 'y')
    box(x + dx, y + 6, 2, 1, 'b')
  }
  box(x + 8, y + 5, 4, 5, 'b')
  box(x + 8, y + 5, 4, 3, 'a')
  box(x + 9, y + 6, 1, 2, 'v')
}
function stall(cx, base, green) {
  const x = cx - 31,
    top = base - 49
  box(x + 6, top + 8, 50, 41, 'b')
  box(x + 9, top + 13, 44, 23, 'v')
  for (const dx of [6, 51]) {
    box(x + dx, top + 20, 5, 28, 'w')
    box(x + dx + 1, top + 20, 1, 28, 'u')
  }
  box(x + 29, top - 9, 2, 11, 'v')
  box(x + 31, top - 9, 9, 5, 'e')
  box(x + 31, top - 9, 9, 1, 'a')
  box(x + 40, top - 8, 3, 3, 'r')
  const paint = green ? ['l', 'g', 'j', 't'] : ['a', 's', 'e', 'r']
  for (let j = 0; j < 16; j++) {
    let inset = Math.floor((15 - j) * 0.53)
    box(x + inset - 1, top + j, 64 - inset * 2, 1, 'b')
    for (let i = 0; i < 7; i++) {
      const n = Math.round(((62 - inset * 2) / 7) * i),
        end = Math.round(((62 - inset * 2) / 7) * (i + 1))
      const tone = j === 1 ? 0 : j < 10 ? 1 : j === 10 ? 0 : 2
      box(x + inset + n, top + j, end - n, 1, i % 2 ? ['h', 'ffe3a6', 'd99960'][tone] : paint[tone])
    }
  }
  for (let i = 0; i < 7; i++) {
    const left = x + i * 9
    box(left - 1, top + 15, 10, 5, 'b')
    box(left + 1, top + 19, 6, 2, 'b')
    box(left, top + 15, 8, 4, i % 2 ? 'u' : paint[3])
    box(left, top + 15, 8, 2, i % 2 ? 'a' : paint[2])
  }
  lantern(cx - 15, top + 22)
  lantern(cx + 15, top + 22)
  box(x + 4, base - 13, 54, 12, 'b')
  for (let j = 0; j < 3; j++) {
    box(x + 6, base - 12 + j * 4, 50, 3, 'w')
    box(x + 6, base - 12 + j * 4, 49, 1, 'u')
  }
  box(x + 3, base - 15, 56, 3, 'b')
  box(x + 3, base - 15, 56, 1, 'o')
  // Two tiers of fruit fit between the lanterns.
  for (let i = 0; i < 7; i++) {
    const px = cx - 12 + (i < 3 ? 3 + i * 6 : (i - 3) * 6)
    const py = base - (i < 3 ? 24 : 20) - random(2)
    const bright = green ? 'l' : 's'
    const shade = green ? 'j' : 'r'
    box(px + 1, py - 1, 4, 6, 'b')
    box(px - 1, py + 1, 8, 4, 'b')
    box(px, py + 1, 6, 3, shade)
    box(px + 1, py, 4, 5, shade)
    box(px + 1, py, 3, 3, bright)
    box(px + 1, py + 1, 1, 1, green ? 'm' : 'y')
    box(px + 3, py - 2, 2, 2, 't')
  }
  box(cx - 15, base - 16, 30, 1, 'u')
  for (const dx of [-25, -8, 6, 23]) {
    box(cx + dx, base - 12, 2, 11, 'v')
    box(cx + dx, base - 12, 1, 10, 'o')
    box(cx + dx, base - 11, 1, 1, 'w')
    box(cx + dx, base - 4, 1, 1, 'w')
  }
  chest(green ? x - 4 : x + 46, base - 12)
  for (const dx of green ? [31, 36] : [-31, -36]) {
    box(cx + dx, base - 6 - random(4), 1, 8, 'j')
    box(cx + dx - 1, base - 6, 3, 2, 'l')
    spark(cx + dx, base - 9)
  }
}
for (const [size, w, h, margin] of [
  ['wide', 480, 96, 65],
  ['medium', 320, 104, 44],
  ['compact', 180, 128, 41],
]) {
  const phone = size === 'compact'
  valley(w, h, phone)
  stall(margin, h - 8, true)
  stall(w - margin, h - 8, false)
  save('market-' + size)
}

// Server listing: custom bitmap lettering, drawn at native size.
const glyphs = {
  L: [16, 16, 16, 16, 16, 16, 31],
  E: [31, 16, 16, 30, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16],
  T: [31, 4, 4, 4, 4, 4, 4],
  4: [18, 18, 18, 31, 2, 2, 2],
  C: [15, 16, 16, 16, 16, 16, 15],
  R: [30, 17, 17, 30, 20, 18, 17],
  A: [14, 17, 17, 31, 17, 17, 17],
  M: [17, 27, 21, 21, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  G: [15, 16, 16, 23, 17, 17, 15],
  '.': [0, 0, 0, 0, 0, 0, 4],
}
function label(text, y, scale, ink, offset = 0) {
  let x = Math.round((canvas.width - (text.length * 6 - 1) * scale) / 2) + offset
  for (const ch of text) {
    glyphs[ch].forEach((row, i) => {
      for (let j = 0; j < 5; j++)
        if (row & (16 >> j)) box(x + j * scale, y + i * scale, scale + (scale === 3 ? 1 : 0), scale, ink)
    })
    x += 6 * scale
  }
}
valley(468, 60)
for (const x of [15, 41, 103, 355, 442, 465]) pine(x, 49, 29 + random(20), 'd', 'f')
sprite(fire, 66, 32)
for (const [x, y] of [
  [61, 30],
  [88, 36],
  [95, 28],
])
  spark(x, y, 'h')
const hut = 372
box(hut, 31, 41, 21, 'b')
for (let i = 0; i < 5; i++) box(hut + 2, 32 + i * 4, 37, 3, 'v')
box(hut + 29, 15, 5, 12, 'b')
for (let i = 0; i < 13; i++) {
  box(hut + 7 - i, 18 + i, 27 + i * 2, 3, 'b')
  box(hut + 8 - i, 18 + i, 25 + i * 2, 1, i % 3 === 0 ? 'w' : 'v')
}
for (const x of [hut + 5, hut + 28])
  for (const dx of [0, 4]) for (const y of [35, 39]) box(x + dx, y, 3, 3, 'a')
box(hut + 17, 37, 8, 15, 'u')
box(hut + 18, 38, 6, 14, 'w')
label('LEFT4CRAFT', 10, 3, 'u', 2)
label('LEFT4CRAFT', 8, 3, 'd')
box(123, 36, 222, 18, 'k')
box(125, 34, 218, 22, 'd')
label('MC.LEFT4CRAFT.COM', 38, 2, 'h')
save('server-banner')
