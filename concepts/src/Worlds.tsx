import { useLayoutEffect, useRef } from 'react'

const scenes = {
  meadow: 'A red-roofed windmill and cottages above fields of daisies and a winding path',
  lodge: 'A window framed by lanterns, books, oak beams and potted plants, overlooking autumn woods',
  star: 'A moonlit alpine lookout, an aurora and snowy pine trees under shooting stars',
}

export type World = keyof typeof scenes
export function WorldArt({ name }: { name: World }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const el = canvas.current!
    const draw = () => {
      if (!el.clientWidth || !el.clientHeight) return
      const p = paint(el)
      if (name === 'meadow') meadow(p)
      if (name === 'lodge') lodge(p)
      if (name === 'star') starfall(p)
    }
    const observer = new ResizeObserver(draw)
    observer.observe(el)
    draw()
    return () => observer.disconnect()
  }, [name])
  return <canvas className="valley" ref={canvas} aria-label={scenes[name]} role="img" />
}

// Work in whole pixels, expanding the sky at portrait ratios and adding
// peripheral scenery on wide screens. Use a fixed seed for stable previews.
function paint(canvas: HTMLCanvasElement) {
  const ratio = canvas.clientWidth / canvas.clientHeight
  const w = (canvas.width = Math.max(172, Math.round(196 * ratio)))
  const h = (canvas.height = Math.max(196, Math.round(w / ratio)))
  const c = canvas.getContext('2d')!
  let seed = 910
  const roll = (max: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * max)
  function r(x: number, y: number, width: number, height: number, color: string) {
    c.fillStyle = color
    c.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
  }
  function sky(...colors: string[]) {
    const gradient = c.createLinearGradient(0, 0, 0, h)
    colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color))
    c.fillStyle = gradient
    c.fillRect(0, 0, w, h)
  }
  function orb(x: number, y: number, size: number, color: string) {
    for (let j = -size; j <= size; j++) {
      const b = Math.round(Math.sqrt(size ** 2 - j ** 2))
      r(x - b, y + j, b * 2 + 1, 1, color)
    }
  }
  function cloud(x: number, y: number, size: number, light: string, shadow: string) {
    r(x - size, y, size * 2, 2, shadow)
    for (let j = 0; j < 8; j++) {
      const dx = roll(size * 1.4) - size * 0.7
      const height = 2 + roll((size - Math.abs(dx)) * 0.52)
      const width = roll(size * 0.38) + 4
      r(x + dx, y - height, width, height, light)
      r(x + dx - 2, y - height + 2, width + 4, height - 2, light)
    }
    r(x - size - 6, y + 4, size * 0.75, 1, shadow)
  }
  return { w, h, r, roll, sky, orb, cloud, mobile: canvas.clientWidth <= 760 && ratio < 1.42 }
}
type Brush = ReturnType<typeof paint>

function meadow({ w, h, r, sky, cloud, roll, orb, mobile }: Brush) {
  sky('#8ed6f5', '#c6f2fc', '#fff7cf')
  const floor = h - 36
  const cx = Math.round(w * (mobile ? 0.7 : 0.776))
  const base = h - (mobile ? 37 : 53)
  const scale = mobile ? 0.59 : 1
  for (let i = 0; i < w / 45; i++) cloud(roll(w), h - 58 - roll(42), 12 + roll(18), '#fbfff6', '#d0edf0')
  cloud(0.89 * w, base - 65 * scale, 29, '#fffef1', '#d8f6fe')
  if (!mobile) cloud(w * 0.58, h - 128, 16, '#fbfff3', '#cef0f7')
  for (let i = 0; i < 7; i++) {
    const x = cx - 48 * scale - roll(39 * scale),
      y = base - 70 * scale - roll(20 * scale)
    r(x, y, 2, 1, '#527d88')
    r(x + 2, y + 1, 1, 1, '#527d88')
    r(x + 3, y, 2, 1, '#527d88')
  }
  for (let i = 0; i < 3; i++) {
    let d = 0
    for (let x = 0; x < w; x++) {
      if (x % 2 === 0) d = 0.76 * d + roll(4) - 1.5
      const y =
        floor -
        (mobile ? 0.52 : 1) * (25 - i * 10 + Math.sin(x * 0.043 + i) * 7 + Math.sin(0.12 * x - i) * 5 + d)
      r(x, y, 1, h - y, ['#95cad1', '#70b6a7', '#59966a'][i])
      if (i === 2 && roll(3) === 1) r(x, y - 2, 1, 4, '#59966a')
    }
  }
  function tree(x: number, y: number, size: number) {
    r(x - 1, y - size, 3, size, '#71452b')
    for (let j = 0; j < 10; j++) {
      const a = x + roll(size) - size * 0.5,
        b = y - size + roll(size * 0.67)
      const s = Math.max(2, Math.round(size * 0.26))
      orb(a, b, s, '#30604a')
      orb(a - 1, b - 2, s, '#529542')
      if (roll(2)) r(a - s, b - s, s + 2, 2, '#96c747')
    }
  }
  for (let x = 0; x < w; x++) {
    const y = floor + Math.sin(x * 0.051) * 4 + roll(4)
    r(x, y, 1, h - y, '#54934d')
    if (roll(2)) r(x, y, 1, 3, '#86b544')
  }
  for (let i = 0; i < w / 10; i++) tree(roll(w), floor + roll(7), 6 + roll(12))
  for (let x = 0; x < w; x++) {
    const y = base + Math.min(41, Math.abs(x - cx) * 0.22) + Math.sin(x / 24) * 3
    r(x, y, 1, h - y, '#82ba43')
    r(x, y, 1, 5 + roll(5), '#bed959')
    if (roll(6) === 0) r(x, y + 9, 3, 1, '#588e44')
  }
  function house(x: number, y: number) {
    r(x - 12, y - 11, 23, 12, '#d99554')
    r(x - 11, y - 11, 12, 11, '#fff2bd')
    r(x + 6, y - 21, 3, 11, '#865448')
    for (let i = 0; i < 9; i++) {
      r(x - 6 - i, y - 19 + i, 12 + 2 * i, 1, '#8e3c2b')
      r(x - 6 + i, y - 19 + i, 12, 1, i % 3 ? '#e96731' : '#b54b27')
      r(x - 6 - i, y - 19 + i, 2, 1, '#ffae53')
    }
    r(x - 8, y - 7, 4, 8, '#744030')
    r(x + 4, y - 8, 4, 4, '#613e39')
    r(x + 5, y - 8, 1, 4, '#ffbe56')
  }
  const step = Math.min(1, w / 365)
  house(cx - 64 * step, base + 11)
  if (!mobile) house(cx + 55 * step, base + 10)
  if (w > 411) house(cx + 81, base + 16)
  // The windmill's sails are drawn as four rotated patterns of planks.
  const brick = (x: number, y: number, a: number, b: number, color: string) =>
    r(cx + x * scale, base + y * scale, Math.ceil(a * scale), Math.ceil(b * scale), color)
  for (let j = 0; j < 55; j++) {
    const width = 12 + Math.floor(j / 7)
    brick(-width, j - 55, width * 2, 1, '#a96743')
    brick(-width + 2, j - 55, width * 1.25, 1, '#ffedc7')
    brick(width * 0.35, j - 55, width * 0.39, 1, '#eec18a')
    if (j % 6 === 0) brick(roll(width) - width + 2, j - 55, 4, 1, '#d99c6d')
  }
  for (let j = 0; j < 22; j++) {
    brick(-j * 0.86, j - 76, 2 + 1.72 * j, 1, '#8e362c')
    brick(-j * 0.86, j - 76, 1.1 * j + 1, 1, j % 5 === 4 ? '#c24027' : '#ec5731')
    brick(-j * 0.86, j - 76, 3, 1, '#ffae4b')
  }
  brick(0, -88, 1, 14, '#64372d')
  brick(1, -88, 12, 6, '#dd3b2c')
  brick(11, -86, 7, 6, '#bd3c25')
  brick(-21, -55, 42, 3, '#663731')
  brick(-20, -22, 39, 3, '#6e422a')
  for (let i = 0; i < 9; i++) brick(-17 + i * 4, -28, 1, 6, '#673c2b')
  brick(-20, -28, 39, 1, '#653326')
  brick(-9, -41, 5, 8, '#553533')
  brick(-7, -40, 1, 6, '#f9ac43')
  brick(-9, -14, 8, 15, '#613226')
  brick(-7, -12, 4, 12, '#ab5930')
  for (let blade = 0; blade < 4; blade++) {
    const angle = (blade * Math.PI) / 2 + 0.55
    for (let j = 0; j < 43; j++)
      for (let k = j < 13 ? 0 : -7; k <= 1; k++) {
        const x = j * Math.cos(angle) - k * Math.sin(angle),
          y = j * Math.sin(angle) + k * Math.cos(angle)
        brick(x, y - 52, 1.25, 1.25, k >= 0 || k === -7 || j % 7 === 0 ? '#70412a' : '#fff6d9')
      }
  }
  brick(-3, -55, 7, 7, '#593128')
  brick(-2, -54, 4, 4, '#ffc469')
  for (let y = base; y < h; y++) {
    const t = (y - base) / (h - base)
    const center = cx - 6 * scale - Math.sin(t * 6) * 10 - t * 46
    const half = 3 + t * t * 20
    r(center - half, y, half * 2, 1, '#e1aa53')
    r(center - half + 1, y, half * 1.83, 1, '#ffe186')
    r(center - half + roll(half * 1.6), y, 3, 1, '#f2c46a')
  }
  for (let x = 0; x < w; x++) {
    const y = h - 21 + Math.sin(x * 0.043) * 7 + roll(4)
    if (Math.abs(x - (cx - 44)) > 24) {
      r(x, y, 1, h - y, '#4e942f')
      r(x, y + 7 + roll(6), 1, h - y, '#266141')
    }
  }
  for (let j = 0; j < w * 0.85; j++) {
    const x = roll(w),
      y = h - roll(19)
    if (Math.abs(x - cx + 44) < 25) continue
    const color = ['#fffad7', '#ffcc2e', '#ff7444', '#fffae7'][roll(4)]
    r(x, y, 1, 4, '#73b136')
    r(x - 1, y, 3, 1, color)
    r(x, y - 1, 1, 3, color)
    r(x, y, 1, 1, '#ef981f')
  }
  for (const x of [0, w - 3, w - 13]) tree(x, h - 9, x === 0 ? 23 : 32)
}

function starfall({ w, h, sky, roll, r, orb, mobile }: Brush) {
  sky('#111431', '#22205c', '#6c539c', '#ed9293')
  const peak = h - (mobile ? 57 : 81)
  for (let x = 0; x < w; x++) {
    const wave = 0.5 + 0.5 * Math.cos((14 * x) / w)
    const y = peak + Math.sin((x / w) * 13 + 1) * 14 - 11 * wave
    const thickness = 13 + roll(10) + wave * 26
    for (let i = 0; i < thickness; i++) {
      const opacity = Math.floor(
        (1 - i / thickness) ** 1.8 * (0.85 - 0.72 * Math.sin((Math.PI * x) / w)) * 196,
      )
      r(x, y - i, 1, 1, (i < 6 ? '#80fff0' : '#30ffc7') + opacity.toString(16).padStart(2, '0'))
    }
  }
  for (let i = 0; i < w * 0.81; i++) {
    const x = roll(w),
      y = roll(h - 45)
    if (Math.abs(x / w - 0.5) < (mobile ? 0.47 : 0.31) && y > 11 && y < h - 60) continue
    r(x, y, 1, 1, ['#ffffe3', '#b2aae2', '#817bd4'][roll(3)])
    if (roll(14) === 1) {
      r(x - 1, y, 3, 1, '#fffbcf')
      r(x, y - 2, 1, 5, '#fffbcf')
    }
  }
  for (const [pos, offset, length] of [
    [0.1, 24, 25],
    [0.78, 8, 15],
    [0.15, 47, 11],
  ]) {
    const x = pos * w
    for (let n = 0; n < length; n++)
      r(
        x + n,
        offset + (mobile ? h - 110 : 0) - Math.floor(n * 0.5),
        2,
        1,
        '#ffe2aa' +
          Math.round(245 * (1 - n / length))
            .toString(16)
            .padStart(2, '0'),
      )
  }
  const mx = w * (w < 330 && !mobile ? 0.89 : 0.84),
    my = mobile ? h - 89 : 39
  for (const size of [36, 28, 23, 19]) orb(mx, my, size, '#ffe5bb0f')
  orb(mx, my, 13, '#fff3bf')
  for (const [a, b, s] of [
    [7, 2, 3],
    [1, 7, 2],
    [-6, -4, 2],
    [-8, -1, 1],
  ])
    orb(mx + a, my + b, s, '#fbd99d')
  for (let j = 0; j < 3; j++) {
    let drift = 0
    for (let x = 0; x < w; x++) {
      if (x % 3 === 0) drift = drift * 0.72 + roll(5) - 2
      const summit = 1 - Math.abs(Math.sin(x / (w * 0.19) + j * 2))
      const size = (mobile ? 26 : 54) * (1 - 0.22 * j)
      const y = h - 37 + j * 9 - size * (0.33 + summit * 0.76) - drift
      const light = Math.cos(2 * (x / (w * 0.19) + j * 2)) > 0
      r(x, y, 1, h - y, ['#5a5592', '#3d396d', '#242451'][j])
      if (j < 2 && summit > 0.39) {
        const ice = Math.max(
          1,
          (summit - 0.35) * size * (light ? 0.44 : 0.24) + Math.sin(x * 0.47) * 3 + roll(4),
        )
        r(x, y, 1, ice, j === 0 ? '#f1c8d6' : '#9386b6')
        r(x, y, 1, ice * 0.58, j === 0 ? '#ffe9d7' : '#c8bfdb')
      }
    }
  }
  function spruce(x: number, y: number, size: number, shadow: string) {
    r(x - 1, y - size, 2, size, shadow)
    for (let i = 0; i < 6; i++) {
      const rad = Math.round(size * (0.04 + 0.024 * i))
      for (let xx = -rad; xx <= rad; xx++) {
        const top = y - size + Math.floor(size * i * 0.125) + Math.abs(xx) + roll(2)
        r(x + xx, top, 1, Math.max(1, rad - Math.abs(xx) + size * 0.062), shadow)
        if (xx >= 0) r(x + xx, top, 1, 1 + roll(2), '#8e9bc9')
      }
    }
  }
  for (let x = 0; x < w; x += 2 + roll(4)) spruce(x, h - 12, 13 + roll(21), '#171c3c')
  const tower = Math.round(w * 0.786)
  for (let x = 0; x < w; x++) {
    const y = h - 11 - 18 * Math.exp(-((x - tower) ** 2) / 740) - 10 * Math.cos(x * 0.032) ** 2
    r(x, y, 1, h - y, '#11152c')
    r(x, y, 1, roll(4) + 1, '#8c93bc')
  }
  const bottom = h - 28
  for (const d of [-8, 6]) r(tower + d, bottom - 24, 3, 24, '#17102b')
  for (let a = 0; a < 16; a++) {
    r(tower - 7 + a, bottom - 20 + a, 2, 3, '#281935')
    r(tower + 7 - a, bottom - 20 + a, 2, 3, '#281935')
  }
  r(tower - 14, bottom - 23, 28, 3, '#1d1331')
  r(tower - 10, bottom - 35, 20, 12, '#361939')
  for (let i = 0; i < 4; i++) {
    r(tower - 9 + i * 5, bottom - 33, 3, 8, '#ff8d44')
    r(tower - 9 + i * 5, bottom - 33, 3, 5, '#ffe084')
  }
  for (let i = 0; i < 10; i++) {
    r(tower - i - 3, bottom - 44 + i, 7 + i * 2, 2, '#1b112f')
    r(tower + i + 1, bottom - 44 + i, 4, 1, '#e3d9ed')
  }
  orb(tower, bottom - 29, 16, '#ff9c3621')
  for (const [x, s] of [
    [0, 114],
    [0.045, 86],
    [0.097, 93],
    [0.15, 62],
    [0.23, 36],
    [0.93, 73],
    [0.99, 94],
  ]) {
    spruce(x * w, h - 5, Math.round(s * (mobile ? 0.55 : 1)), '#11152c')
  }
  for (let x = 0; x < w; x++) r(x, h - roll(5) - 6, 1, 12, '#11152c')
}

function lodge({ w, h, r, roll, sky, orb, mobile }: Brush) {
  sky('#fac17f', '#ffedbe', '#ffe4a2', '#df7840')
  const wall = mobile ? 6 : Math.min(71, Math.round(w * 0.159))
  const base = h - 18
  for (let i = 0; i < 4; i++) {
    let drift = 0
    for (let x = wall; x < w - wall; x++) {
      if (x % 4 === 0) drift = 0.7 * drift + roll(5) - 2
      const y = base - 27 + 8 * i + Math.sin(x * 0.038 + i * 4) * 11 + drift
      r(x, y, 1, h - y, ['#f4ad60', '#db793a', '#994332', '#5e2a28'][i])
      if (roll(10) === 0) orb(x, y, 2 + roll(4), ['#ffc86b', '#ea913f', '#b94b27', '#742726'][i])
    }
  }
  for (let i = 0; i < w / 2; i++) {
    const x = roll(w)
    if (Math.abs(x / w - 0.5) < 0.29) continue
    const y = base - 19 - roll(55)
    r(x, y, 2, 1, '#d48639')
    r(x + 1, y - 1, 2, 1, '#f5aa36')
  }
  const ink = '#281519'
  function plank(x: number, y: number, width: number, height: number) {
    r(x, y, width, height, ink)
    r(x + 1, y + 1, width - 2, height - 3, '#633025')
    r(x + 1, y + 1, width - 2, 2, '#a7562c')
    for (let i = 0; i < width * 0.28; i++) {
      const xx = roll(width - 5)
      r(
        x + xx + 1,
        y + 3 + roll(height - 6),
        Math.min(width - xx - 2, 2 + roll(14)),
        1,
        roll(2) ? '#492124' : '#813820',
      )
    }
  }
  for (let side = 0; side < 2; side++) {
    const x = side ? w - wall : 0
    r(x, 0, wall, h, ink)
    if (!mobile) {
      const edge = x + 3
      for (let y = 0; y < base; y += 40) {
        r(edge, y, wall - 6, 38, '#38191b')
        for (let k = 5; k < wall - 10;) {
          const width = 3 + roll(4),
            n = 12 + roll(17)
          r(x + k, y + 35 - n, width, n, ['#874527', '#993927', '#50604a', '#ac6430', '#593133'][roll(5)])
          r(x + k, y + 38 - n, width, 1, '#d99b5280')
          r(x + k, y + 31, width, 1, '#e9b56c70')
          k += width + 1
        }
        plank(x, y + 35, wall, 9)
      }
      r(side ? x : wall - 6, 0, 6, h, '#512126')
      r(side ? x : wall - 2, 0, 2, h, '#ec893d')
    }
  }
  plank(0, 0, w, 12)
  plank(0, base, w, 13)
  r(0, base + 13, w, 5, ink)
  for (const side of [0, 1]) {
    const x = side ? w - wall - 18 : wall + 18
    const y = mobile ? 19 : 29
    for (let j = 0; j < y; j += 5) {
      r(x - 1, j, 3, 5, '#582521')
      r(x, j, 1, 4, '#ed8e37')
    }
    orb(x, y + 12, 19, '#ffcd5160')
    r(x - 3, y, 7, 3, ink)
    r(x - 6, y + 3, 13, 17, ink)
    r(x - 7, y + 5, 15, 2, '#bb6431')
    r(x - 5, y + 7, 11, 10, '#ff862a')
    r(x - 3, y + 8, 7, 8, '#ffeb52')
    r(x - 2, y + 10, 5, 6, '#fffde0')
    r(x - 7, y + 17, 15, 2, '#713326')
    r(x - 4, y + 20, 9, 2, ink)
    const p = side ? w - wall - 14 : wall + 14
    for (let i = 0; i < 11; i++) {
      const pos = p + roll(26) - 13,
        y = base - 18 - roll(17)
      r(pos, y, 1, base - y, '#373727')
      orb(pos, y, 4, '#2d4731')
      orb(pos - 2, y - 2, 3, '#598038')
      if (i % 2) orb(pos, y - 4, 2, side ? '#ff5e30' : '#fff7c1')
    }
    r(p - 9, base - 14, 18, 14, '#622219')
    r(p - 8, base - 11, 13, 10, '#ba4826')
    r(p - 11, base - 15, 22, 5, '#722620')
    r(p - 10, base - 15, 18, 3, '#ec7534')
  }
}
