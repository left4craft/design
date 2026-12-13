import { useEffect, useRef } from 'react'
import earth from './art/eartharoid-skin.png'
import myles from './art/cpt_myles-skin.png'
import twigo from './art/twigo-skin.png'

type Point = [number, number, number]
type Portrait = { x: number; y: number; scale: number; yaw: number; lean: number; arms: [number, number] }
const cast: Portrait[] = [
  { x: 176, y: 144, scale: 15, yaw: 0.45, lean: -0.18, arms: [2.88, -0.2] },
  { x: 501, y: 140, scale: 15, yaw: -0.43, lean: 0.22, arms: [0.15, -2.88] },
  { x: 343, y: 185, scale: 21, yaw: -0.24, lean: -0.06, arms: [0.32, -0.62] },
]
const resolution = 2

// Project the top, side and front of each box from the original 64 × 64 player texture.
// Keep each portrait on a separate layer to give it a cut-paper outline.
function portrait(skin: HTMLImageElement, { x, y, scale, yaw, lean, arms }: Portrait) {
  const layer = document.createElement('canvas')
  layer.width = 680 * resolution
  layer.height = 490 * resolution
  const ctx = layer.getContext('2d')!
  ctx.imageSmoothingEnabled = false
  ctx.scale(resolution, resolution)
  ctx.translate(x, y)
  ctx.rotate(lean)
  ctx.scale(scale, scale)
  const pitch = 0.19
  function box(
    center: Point,
    dimensions: Point,
    uv: [number, number],
    overlay: [number, number],
    turn: number,
    tilt = 0,
  ) {
    const [w, h, d] = dimensions
    function point(i: number, j: number, k: number): Point {
      const px = i * w,
        py = j * h + (tilt ? 4 : 0),
        pz = k * d
      const a = px * Math.cos(tilt) - py * Math.sin(tilt) + center[0]
      const b = px * Math.sin(tilt) + py * Math.cos(tilt) + center[1]
      const c = pz + center[2]
      const z = c * Math.cos(turn) - a * Math.sin(turn)
      return [
        a * Math.cos(turn) + c * Math.sin(turn),
        b * Math.cos(pitch) + z * Math.sin(pitch),
        z * Math.cos(pitch) - b * Math.sin(pitch),
      ]
    }
    function plane(
      o: Point,
      r: Point,
      b: Point,
      u: number,
      v: number,
      width: number,
      height: number,
      shadow: number,
    ) {
      ctx.save()
      ctx.transform(r[0] - o[0], r[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1])
      for (const [tx, ty] of [uv, overlay]) {
        ctx.drawImage(skin, tx + u, ty + v, width, height, -0.004, -0.004, 1.008, 1.008)
      }
      ctx.fillStyle = 'rgba(32,20,64,' + shadow + ')'
      ctx.fillRect(0, 0, 1, 1)
      ctx.restore()
    }
    const a = point(-0.5, -0.5, 0.5),
      b = point(0.5, -0.5, 0.5),
      c = point(-0.5, 0.5, 0.5),
      e = point(-0.5, -0.5, -0.5),
      f = point(0.5, -0.5, -0.5)
    const top = e[2] < c[2] && Math.cos(tilt) > 0
    if (top) plane(e, f, a, d, 0, w, d, 0)
    else plane(point(-0.5, 0.5, -0.5), point(0.5, 0.5, -0.5), c, d + w, 0, w, d, 0.2)
    if (e[2] > f[2]) plane(e, a, point(-0.5, 0.5, -0.5), 0, d, d, h, 0.14)
    else plane(b, f, point(0.5, 0.5, 0.5), d + w, d, d, h, 0.32)
    plane(a, b, c, d, d, w, h, 0.015)
  }
  function arm(side: number) {
    const left = side < 0
    box(
      [side * 6, 10, 0],
      [4, 12, 4],
      left ? [40, 16] : [32, 48],
      left ? [40, 32] : [48, 48],
      yaw,
      arms[left ? 0 : 1],
    )
  }
  const near = yaw > 0 ? -1 : 1
  arm(-near)
  box([0, 14, 0], [8, 12, 4], [16, 16], [16, 32], yaw)
  for (const s of [-1, 1])
    box([s * 2, 26, 0], [4, 12, 4], s === -1 ? [0, 16] : [16, 48], s === -1 ? [0, 32] : [0, 48], yaw)
  arm(near)
  box([0, 4, 0], [8, 8, 8], [0, 0], [32, 0], yaw)
  return layer
}
async function render(el: HTMLCanvasElement) {
  const images = await Promise.all(
    [myles, twigo, earth].map(async (src) => {
      const image = new Image()
      image.src = src
      await image.decode()
      return image
    }),
  )
  const ctx = el.getContext('2d')!
  ctx.clearRect(0, 0, el.width, el.height)
  images.forEach((img, i) => {
    const layer = portrait(img, cast[i])
    const border = document.createElement('canvas')
    border.width = el.width
    border.height = el.height
    const b = border.getContext('2d')!
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 12)
      b.drawImage(layer, Math.cos(a) * resolution * 7, Math.sin(a) * resolution * 7)
    b.globalCompositeOperation = 'source-in'
    b.fillStyle = '#fffdf1'
    b.fillRect(0, 0, el.width, el.height)
    ctx.drawImage(border, 0, 0)
    ctx.drawImage(layer, 0, 0)
  })
}

export function Crew() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    void render(canvas.current!)
  }, [])
  return (
    <div className="crewArt">
      <svg aria-hidden="true" viewBox="0 0 680 490">
        <g fill="#ff793a">
          <path d="M78 490L17 287L138 319L64 112L226 202L261 25L340 151L437 0L460 172L656 100L571 290L680 237L647 490Z" />
        </g>
        <g fill="#fffcea" stroke="#151834" strokeWidth="5">
          <path d="M300 32h84v61h-26l-18 16V93h-40Z" />
          <path d="M307 39h70v47h-70Z" stroke="none" />
        </g>
        <path
          fill="#ff3938"
          transform="translate(319 47) scale(3.5)"
          d="M1 0h4v1h2V0h4v1h1v4h-1v1h-1v1H9v1H8v1H7v1H5V9H4V8H3V7H2V6H1V5H0V1h1Z"
        />
        <path d="M325 54h7" stroke="white" strokeWidth="4" />
        <path
          stroke="#181834"
          strokeWidth="7"
          d="M60 136l-29-16m42-1L53 87m45 22L94 81m525 64 37-11m-43-5 28-32m-52 19 10-27"
        />
        <g fill="#1b2c72">
          <path d="M220 25l6 21 21 7-21 6-6 22-7-22-21-6 21-7Z" />
          <path d="M507 22l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" />
        </g>
      </svg>
      <canvas
        ref={canvas}
        width={680 * resolution}
        height={490 * resolution}
        role="img"
        aria-label="Cpt_Myles, Eartharoid and Twigo waving together"
      />
    </div>
  )
}
