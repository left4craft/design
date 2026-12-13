import { useLayoutEffect, useRef } from 'react'

// Draw at a deliberately low resolution. Anchor the scenery to opposite banks so
// both the cabin and the fire stay in the shot on a narrow display.
function landscape(canvas: HTMLCanvasElement) {
  const ratio = canvas.clientWidth / canvas.clientHeight
  const w = (canvas.width = Math.max(160, Math.round(172 * ratio)))
  const h = (canvas.height = Math.max(172, Math.round(w / ratio)))
  const ctx = canvas.getContext('2d')!
  let seed = 438
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const int = (n: number) => Math.floor(n * random())
  function rect(x: number, y: number, a: number, b: number, color: string) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b))
  }
  function disc(x: number, y: number, r: number, color: string) {
    for (let i = -r; i <= r; i++) {
      const radius = Math.round(Math.sqrt(r * r - i * i))
      rect(x - radius, y + i, radius * 2 + 1, 1, color)
    }
  }
  const water = h - 37
  const edge = Math.min(1, w / 350)
  const sx = Math.round((w > 180 && w < 280 ? 0.8 : 0.77) * w)
  const sy = water - 26 - Math.round(20 * Math.max(0, Math.min(1, (w - 180) / 130)))
  const sky = ctx.createLinearGradient(0, 0, 0, water)
  sky.addColorStop(0, '#ffad8b')
  sky.addColorStop(0.35, '#ffdb9b')
  sky.addColorStop(0.7, '#ffe5a0')
  sky.addColorStop(1, '#ff9462')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)
  for (let i = 0; i < w / 6; i++) {
    const x = int(w),
      y = int(water * 0.84)
    if (Math.abs(x / w - 0.5) < 0.25 && y > 10) continue
    for (let j = 0; j < 5; j++) {
      const d = int(13)
      rect(x + d, y - j, 5 + int(20) - j, 1, '#ff926349')
    }
    rect(x - 3, y + 1, 19 + int(23), 1, '#fff2aecc')
  }
  for (const r of [28, 22, 17]) disc(sx, sy, r, '#fff3a738')
  disc(sx, sy, 12, '#fffcc0')
  for (let i = 0; i < 10; i++) {
    const x = int(w * 0.12) + w * 0.18,
      y = water - 47 + int(20)
    rect(x, y, 2, 1, '#985350')
    rect(x + 2, y + 1, 1, 1, '#985350')
    rect(x + 3, y, 2, 1, '#985350')
  }
  // Successive stepped ridges, with warm sunlit slopes facing the valley.
  const layers = [
    ['#e37b60', '#fb9a63'],
    ['#a85755', '#d16a56'],
    ['#594356', '#824454'],
    ['#30424b', '#414152'],
  ]
  layers.forEach(([shade, light], i) => {
    let last = water,
      drift = 0
    for (let x = 0; x < w; x++) {
      const distance = Math.abs(x / w - 0.5) * 2
      if (x % 3 === 0) drift = drift * 0.8 + int(4) - 1.5
      const slope = (0.15 + distance * distance * 1.4) * edge
      const ridge =
        water -
        Math.round(
          (44 - i * 7 + Math.sin(x * 0.071 + i * 4) * 10 + Math.cos(x * 0.14 + i) * 6) * slope +
            drift +
            8 -
            i * 3,
        )
      rect(x, ridge, 1, water - ridge, shade)
      if (i < 3 && (ridge - last) * (x < sx ? 1 : -1) > 0) rect(x, ridge, 1, 2 + int(5), light)
      if (i > 1 && random() > 0.4) rect(x, ridge - int(3), 1, 4, shade)
      last = ridge
    }
  })
  // Pixel reflections and ripples.
  const reflected = ctx.getImageData(0, water - 37, w, 37)
  for (let y = 0; y < 37; y++) {
    ctx.putImageData(reflected, 0, water + 2 * y - 36, 0, 36 - y, w, 1)
    rect(0, water + y, w, 1, y < 10 ? '#dc757166' : '#462f5699')
    const glow = 14 + int(y + 12)
    rect(sx - glow, water + y, glow * 2, 1, '#f9a050')
    rect(sx - int(18), water + y, 12 + int(11), 1, '#ffdd83')
    for (let j = 0; j < w / 27; j++)
      rect(int(w), water + y, 1 + int(9), 1, random() > 0.5 ? '#ffae7799' : '#39295599')
  }
  function pine(x: number, base: number, size: number, shade: string, light: string) {
    const width = Math.max(1, Math.round(size / 25))
    rect(x - width / 2, base - size, width, size, shade)
    for (let j = 1; j <= 9; j++) {
      const extent = Math.ceil((j + 3) * size * 0.015)
      const bottom = base - size + Math.floor(j * size * 0.095)
      for (let k = -extent; k <= extent; k++) {
        const ht = Math.round((extent - Math.abs(k)) * 0.82) + int(3)
        const y = bottom - ht + int(3)
        rect(x + k, y, 1, ht + 1, shade)
        if (k * (x < w / 2 ? 1 : -1) > 0 && random() < 0.68) rect(x + k, y, 1, 1 + int(2), light)
      }
    }
  }
  for (const side of [0, 1]) {
    for (let n = 0; n < w * 0.23; n += 2 + int(4)) {
      const x = side ? w - n : n
      pine(
        x,
        water + 1,
        Math.max(4, Math.round((1 - n / (w * 0.23)) * (24 + int(45)) * edge)),
        '#21383d',
        '#58444a',
      )
    }
    for (let x = 0; x < w * 0.45; x++) {
      const coast = water + Math.round((x / w) ** 1.4 * 112) + int(2)
      rect(side ? w - x - 1 : x, coast, 1, h - coast, '#132d2d')
      rect(side ? w - x - 1 : x, coast, 1, 1 + int(3), '#42403b')
    }
  }
  const dark = '#102625'
  for (const [x, size] of [
    [0.007, 154],
    [0.063, 112],
    [0.105, 72],
    [0.139, 53],
    [0.87, 55],
    [0.923, 91],
    [0.97, 131],
    [0.998, 166],
  ]) {
    pine(w * x, water + 9, Math.round(size * edge), dark, '#25423a')
  }
  function cabin(x: number, y: number) {
    rect(x - 16, y - 13, 31, 15, '#351e26')
    for (let j = 0; j < 5; j++) rect(x - 15, y - 12 + j * 3, 28, 1, '#6e382b')
    rect(x + 6, y - 26, 4, 12, '#392731')
    for (let j = 0; j < 9; j++)
      rect(x + 7 + Math.floor(j / 2) + int(3), y - 28 - j * 2, 2 + int(4), 2, '#ffe1af80')
    for (let j = 0; j < 14; j++) {
      rect(x - 5 - j, y - 26 + j, 15 + j * 2, 1, '#2a202b')
      rect(x - 3 - j, y - 25 + j, j * 2, 1, '#74322a')
      rect(x - 5 - j, y - 26 + j, 2, 1, '#fb8d44')
      rect(x - 4 + j, y - 26 + j, 16, 1, j % 4 === 3 ? '#662d28' : '#42202c')
    }
    for (const off of [-12, 6]) {
      rect(x + off - 1, y - 11, 8, 8, '#311d25')
      rect(x + off, y - 10, 6, 6, '#ff992c')
      rect(x + off + 3, y - 10, 1, 6, '#763524')
      rect(x + off, y - 7, 6, 1, '#763524')
      rect(x + off, y - 10, 2, 2, '#ffeb6a')
    }
    rect(x - 5, y - 19, 3, 3, '#ffc248')
    rect(x - 5, y - 10, 6, 12, '#ffc14c')
    rect(x - 4, y - 9, 5, 11, '#7d3824')
    for (let j = 0; j < 9; j++) rect(x - 5 - j, y + 2 + j, 8 + int(5), 1, '#9f4d29')
  }
  cabin(Math.round(w * 0.858), water + 11)
  for (let i = 0; i < w * 2; i++) {
    const x = int(w),
      y = h - int(22)
    if (Math.abs(x - w / 2) / w > (h - y) * 0.017)
      rect(x, y, int(5) + 1, 1, random() > 0.45 ? '#294135' : '#091c20')
  }
  const fx = Math.round(w * 0.18),
    fy = h - 15
  for (let r = 28; r > 0; r -= 4) disc(fx, fy - 3, r, '#ff892211')
  for (let i = 0; i < 23; i++) rect(fx - 15 + int(30), fy + int(8), 2 + int(6), 1, '#ec7e2e77')
  rect(fx - 10, fy, 20, 3, '#351f1f')
  for (const i of [-9, -4, 1, 6]) rect(fx + i, fy, 4, 2, '#ad502a')
  for (const [r, color] of [
    [7, '#ff5114'],
    [5, '#ffb315'],
    [3, '#fff995'],
  ] as const) {
    for (let x = -r; x <= r; x++) {
      const ht = Math.round((r - Math.abs(x)) * 1.7) + int(r) + 1
      rect(fx + x, fy - ht, 1, ht, color)
    }
  }
  for (let j = 0; j < 16; j++) rect(fx + int(16) - 8, fy - 10 - int(18), 1, 1, '#ffc245')
  for (let i = 0; i < w; i++) {
    const y = h - 3 - int(4) - Math.round(Math.abs(i / w - 0.5) ** 4 * 124)
    rect(i, y, 1, h - y, dark)
    if (int(9) === 1) rect(i, y - int(5), 1, 6, dark)
  }
}
export function Campfire({ className }: { className?: string }) {
  const scene = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const el = scene.current!
    const draw = () => {
      if (el.clientHeight && el.clientWidth) landscape(el)
    }
    const observer = new ResizeObserver(draw)
    observer.observe(el)
    draw()
    return () => observer.disconnect()
  }, [])
  return (
    <canvas
      className={['l4c-campfire', className].filter(Boolean).join(' ')}
      ref={scene}
      aria-label="A sunset over a forest lake, a tiny log cabin and a campfire"
      role="img"
    />
  )
}
