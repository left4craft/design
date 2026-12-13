// Each browser icon is composed on its own 16px grid. The corresponding
// server badges are drawn separately in a shared, stepped 64px frame.
export function badges({ start, box, sprite, spark, save }) {
  const icons = {
    monogram: [
      '..dddddddddddd..',
      '.djjjjjjjjjjjjd.',
      'djddddddddddddjd',
      'djhh...hh..yydjd',
      'djhh...hh..yydjd',
      'djhh...hh..yydjd',
      'djhh...hhhhyydjd',
      'djhh.......yydjd',
      'djhh.......yydjd',
      'djhhhhhh...yydjd',
      'djddddddddddddjd',
      'djdddddglgddddjd',
      'djdlgdtlggtdlgjd',
      'djllgllggllggljd',
      '.djjjjjjjjjjjjd.',
      '..dddddddddddd..',
    ],
    sunset: [
      '..bbbbbbbbbbbb..',
      '.brreeeeeeeeerr.',
      'breessssssssseev',
      'beooooyyyyooooeb',
      'bsooyyhhhhyyooob',
      'badoyhhhhhhyddab',
      'badyyhhhhhhydtbb',
      'bdtdyyyyyyydttdb',
      'bdtdtwwuuwtdttdb',
      'bdttttayyatttddb',
      'bddddvuwyuvddddb',
      'bvbbvvahhavvbbvb',
      'bbvvwwuuaawwvbbb',
      'bbbbbwwwwwwbbbbb',
      '.bbbbbaaaabbbbb.',
      '..bbbbbbbbbbbb..',
    ],
    lantern: [
      '......bbbb......',
      '.....buwwub.....',
      '.....bw..wb.....',
      '....bbuaaubb....',
      '...buahhhauwb...',
      '..buwuwwwuwwvb..',
      '..bbbaaaaabbbb..',
      '...bsbyyyybsb...',
      '...bobyhhybob...',
      '...bobyhhybob...',
      '...bsbyyyybsb...',
      '...bbboooobbb...',
      '..buaauuuuuwwb..',
      '..bwwvvvvvvvwb..',
      '...bbbbbbbbbb...',
      '................',
    ],
    lodge: [
      '...........bb...',
      '.......bb..bw...',
      '......baub.bb...',
      '.....bauvubwb...',
      '....bauwwvubb...',
      '...bauwwwwvubb..',
      '..bauwwyywwvubb.',
      '.bauwwwaawwwvubb',
      '.bbwwwwwwwwwvvb.',
      '..bvbbbvvbbbvb..',
      '..bvyhybbyhyvb..',
      '..bvaoabbaoavb..',
      '..bvvvvuuvvvvb..',
      '..bwwwbuubwwwb..',
      '..bbbbbbbbbbbb..',
      '................',
    ],
    islet: [
      '.......kk.......',
      '......kmlk......',
      '.....kllgjk.....',
      '......klgk......',
      '.....klggjk.....',
      '....klggjttk....',
      '.....kkwvkk.....',
      '...klmlwvgllk...',
      '.kmlmlllgllggjk.',
      'klmlggggggjjjttk',
      '.kjjjjjjtjttttk.',
      '..kuuwvvbbvvbk..',
      '...kuwvvbbvbk...',
      '....kwvbbbvk....',
      '......kbbk......',
      '.......kk.......',
    ],
  }
  for (const [name, rows] of Object.entries(icons)) {
    start(16, 16)
    sprite(rows, 0, 0)
    save('favicon-' + name)
  }

  function frame() {
    start(64, 64)
    box(0, 0, 64, 64, 'k')
    for (const [i, c] of [
      [2, 't'],
      [4, 'd'],
    ]) {
      box(i, i + 4, 64 - 2 * i, 56 - 2 * i, c)
      box(i + 4, i, 56 - 2 * i, 64 - 2 * i, c)
      box(i + 2, i + 2, 60 - 2 * i, 60 - 2 * i, c)
    }
    box(8, 2, 48, 1, 'j')
  }
  function star(x, y) {
    box(x - 1, y - 1, 3, 3, 'a')
    box(x - 3, y, 7, 1, 'a')
    box(x, y - 3, 1, 7, 'a')
    spark(x, y, 'h')
  }
  // Give each tier a visible shoulder. The light edge and deep shadow
  // distinguish adjacent canopies even when the icon is reduced to 32px.
  function fir(x, y, size, light = 'l', middle = 'g', shadow = 'j') {
    const s = size / 24
    box(x - 1, y + size - 6, 3, 8, 'w')
    for (let i = 0; i < 3; i++) {
      const rows = Math.ceil((7 + i * 2) * s)
      for (let j = 0; j < rows; j++) {
        const radius = Math.floor((j + 1) * 0.64)
        const top = y + Math.round(i * 5 * s) + j
        box(x - radius, top, 2 * radius + 1, 1, shadow)
        box(x - radius, top, radius + 1, 1, middle)
        if (j === rows - 1) box(x - radius, top, 2 * radius + 1, 1, shadow)
        if (j < rows - 2) box(x - radius, top, Math.ceil(s * 1.6), 1, light)
      }
    }
  }
  frame()
  spark(15, 18)
  star(46, 12)
  sprite(
    [
      '.......e.........',
      '.......se........',
      '......esoe.......',
      '......eooe.......',
      '.....eoayoe..e...',
      '....eooyyoe.eoe..',
      '..e.eoyhyoeeooe..',
      '..eeooyhhyooaoe..',
      '.eoooyhhhyyyaooe.',
      '.eooyhhhhhhhysoe.',
      '.esoyhhhhhhyyoe..',
      '..bboohhhyyosbb..',
      '.uawbboooosbbwau.',
      'auaouwwvvvwwwouua',
      'uwwuwwuuwwwuvwuuw',
      '.wwbvvvvvvvvvbww.',
      '...bbbb...bbbb...',
    ],
    6,
    6,
    3,
  )
  box(20, 16, 3, 4, 'o')
  box(23, 11, 2, 2, 'y')
  box(36, 9, 2, 3, 's')
  save('server-icon')

  frame()
  const letters = [
    'hh.....hh...yy',
    'hh.....hh...yy',
    'hh.....hh...yy',
    'hh.....hh...yy',
    'hh.....hhhhyyy',
    'hh..........yy',
    'hhhhh.......yy',
    'hhhhh.......yy',
  ]
  for (const y of [12, 9]) {
    sprite(
      letters.map((row) => (y === 13 ? row.replaceAll('h', 'j').replaceAll('y', 'w') : row)),
      11,
      y,
      3,
    )
  }
  star(27, 16)
  for (const x of [23, 41]) fir(x, 42, 13, 'j', 't', 'f')
  fir(15, 38, 19)
  fir(49, 38, 19)
  fir(32, 31, 26, 'm', 'l', 'g')
  box(7, 56, 50, 2, 't')
  box(12, 56, 24, 1, 'j')
  save('monogram')

  frame()
  const bands = ['e', 's', 'o', 'a', 'y', 'a']
  bands.forEach((key, n) => box(5, 6 + n * 5, 54, 5, key))
  box(8, 5, 48, 1, 'e')
  box(8, 11, 12, 1, 'y')
  box(14, 13, 10, 1, 'a')
  box(41, 14, 14, 1, 'a')
  for (let i = -12; i <= 12; i++) {
    const r = Math.round(Math.sqrt(144 - i * i))
    box(32 - r, 27 + i, r * 2 + 1, 1, 'h')
  }
  for (let i = 0; i < 54; i++) {
    const d = Math.abs(i - 27)
    box(5 + i, 35 - Math.floor(d * 0.46 + Math.sin(i * 0.55) * 1.5), 1, 17, 'b15b55')
    box(5 + i, 37 - Math.round(d * 0.36 + Math.sin(i * 0.8)), 1, 13, '51374b')
  }
  box(5, 39, 54, 17, '804756')
  for (let i = 0; i < 9; i++) {
    box(19 + ((i * 7) % 11), 39 + i * 2, 12 + (i % 5), 1, i % 3 ? 'a' : 'h')
    box(21 + ((i * 5) % 12), 40 + i * 2, 12, 1, 's')
  }
  for (const x of [13, 50]) {
    fir(x, 18, 28, 't', 'd', 'k')
    fir(x > 32 ? 43 : 20, 29, 18, 'j', 't', 'd')
    box(x - 7, 44, 15, 3, 'd')
    box(x - 6, 47, 12, 2, 'd')
  }
  for (const [x, y, width] of [
    [15, 49, 7],
    [10, 51, 17],
    [5, 53, 13],
    [41, 51, 13],
    [36, 54, 17],
    [40, 48, 8],
  ]) {
    box(x, y, width, 1, 'b15b55')
  }
  box(7, 56, 50, 2, 'v')
  box(20, 56, 11, 1, 's')
  save('sunset')

  frame()
  for (const [x, y] of [
    [13, 16],
    [51, 41],
  ])
    star(x, y)
  spark(50, 12)
  spark(11, 46)
  spark(46, 18, 'h')
  // Punched brass handle and ribs, orange glass and pale wick.
  box(23, 10, 18, 12, 'w')
  box(26, 7, 12, 4, 'u')
  box(26, 7, 10, 1, 'a')
  box(26, 11, 12, 10, 'd')
  box(23, 11, 1, 9, 'a')
  for (let n = 0; n < 9; n++) {
    box(25 - n, 16 + n, 14 + 2 * n, 1, n < 2 ? 'a' : n === 7 ? 'u' : 'w')
    box(26 - n, 16 + n, 5, 1, 'o')
  }
  box(14, 24, 36, 4, 'v')
  box(14, 24, 36, 1, 'a')
  box(14, 25, 16, 1, 'u')
  box(17, 28, 30, 20, 'v')
  box(19, 28, 26, 18, 'e')
  box(19, 30, 26, 14, 'o')
  box(21, 32, 22, 11, 'y')
  box(28, 31, 8, 12, 'h')
  box(26, 34, 12, 7, 'h')
  for (const x of [22, 39]) {
    box(x, 28, 3, 18, 'w')
    box(x, 28, 1, 18, 'a')
  }
  box(15, 47, 34, 6, 'w')
  box(14, 50, 36, 4, 'v')
  box(16, 54, 32, 2, 'b')
  box(16, 47, 28, 1, 'a')
  box(16, 48, 14, 2, 'u')
  save('lantern')

  frame()
  star(16, 12)
  spark(22, 17)
  spark(49, 15)
  fir(11, 22, 28, 'g', 'j', 't')
  fir(52, 18, 33, 'l', 'g', 't')
  box(14, 32, 36, 21, 'b')
  for (let i = 0; i < 5; i++) {
    box(16, 33 + 4 * i, 32, 3, 'w')
    box(16, 33 + 4 * i, 30, 1, 'u')
  }
  box(39, 11, 6, 15, 'v')
  box(38, 11, 8, 2, 'u')
  for (let j = 0; j < 23; j++) {
    box(31 - j, 12 + j, j * 2 + 2, 2, 'b')
    box(31 - j, 12 + j, 2, 2, 'o')
    if (j > 3) box(35 - j, 12 + j, (j - 3) * 2, 1, j % 4 === 0 ? 'w' : 'v')
  }
  box(29, 24, 6, 5, 'a')
  box(30, 24, 3, 3, 'h')
  for (const x of [18, 38]) {
    box(x - 1, 36, 10, 10, 'b')
    box(x, 37, 8, 8, 'o')
    box(x, 37, 8, 5, 'y')
    box(x, 37, 3, 3, 'h')
    box(x + 3, 37, 1, 8, 'v')
    box(x, 40, 8, 1, 'v')
  }
  box(28, 37, 8, 16, 'b')
  box(29, 38, 6, 14, 'u')
  box(30, 39, 4, 5, 'y')
  box(27, 52, 10, 2, 'a')
  box(24, 55, 16, 2, 'u')
  box(21, 58, 22, 1, 'w')
  save('lodge')

  frame()
  star(15, 17)
  spark(51, 26)
  spark(47, 10, 'h')
  // Hand-cut diamond turf, clay strata with protruding roots and a single pine.
  for (let i = 0; i < 21; i++) {
    const r = 21 - i
    box(32 - r, 36 + i, 2 * r, 1, 'v')
    box(32 - r, 36 + i, r, 1, i < 7 ? 'u' : i < 13 ? 'w' : 'v')
    if (i > 12) box(32, 36 + i, r, 1, 'b')
  }
  for (const [x, y] of [
    [19, 44],
    [25, 49],
    [42, 46],
    [35, 54],
  ]) {
    box(x, y, 3, 4, 'w')
    box(x, y, 1, 2, 'u')
  }
  for (let y = -10; y <= 10; y++) {
    const r = Math.round((11 - Math.abs(y)) * 2.1)
    box(32 - r, 33 + y, 2 * r, 5, 't')
    box(32 - r, 33 + y, r, 5, 'j')
    box(32 - r, 33 + y, 2 * r, 1, 'g')
    box(32 - r, 33 + y, r, 1, 'l')
    box(32 - r, 33 + y, 2, 1, 'm')
  }
  box(26, 33, 14, 2, 'j')
  fir(32, 7, 27, 'm', 'l', 'j')
  box(31, 31, 1, 5, 'o')
  box(17, 32, 2, 3, 't')
  spark(18, 30, 'y')
  box(46, 32, 2, 3, 't')
  spark(47, 30, 'h')
  save('islet')
}
