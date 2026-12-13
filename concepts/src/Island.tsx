// An original isometric scene built from small, individually shaded blocks.
import { memo } from 'react'

type Block = { x: number; z: number; y: number; color: string }
const noise = (x: number, z: number, y: number) => {
  const v = Math.sin(x * 147 + z * 13 + y * 57) * 4983
  return v - Math.floor(v)
}
function shade(color: string, brightness: number) {
  const n = parseInt(color, 16)
  const rgb = [16, 8, 0].map((shift) => Math.min(255, Math.round(((n >> shift) & 255) * brightness)))
  return 'rgb(' + rgb.join(',') + ')'
}

export const Island = memo(function Island() {
  const world = new Map<string, Block>()
  function put(x: number, z: number, y: number, color: string) {
    world.set([x, z, y].join(), { x, z, y, color })
  }
  for (let x = 0; x < 19; x++)
    for (let z = 0; z < 17; z++) {
      const r = ((x - 9) / 10) ** 2 + ((z - 8) / 9) ** 2
      if (r > 1.04 + noise(x, z, 1) * 0.14) continue
      const stream = x >= 13 && x <= 15 && z >= 7
      const trail = z >= 9 && Math.abs(x - 7 - (z > 12 ? 1 : 0)) < 1.4
      put(x, z, 0, stream ? '45d4ff' : trail ? 'f6cd7e' : noise(x, z, 2) > 0.5 ? '91d542' : '7eca3c')
      for (let y = -1; y > -(6 - r * 3 + noise(x, z, 3) * 2); y--) {
        put(x, z, y, y < -2 ? '8b8290' : y === -1 ? 'ad643d' : '985033')
      }
      if (stream && z >= 13) for (let y = -1; y >= -7 + Math.abs(14 - x) * 2; y--) put(x, z, y, '36bafa')
    }
  // Timber cottage with a copper roof, lit windows and chimney.
  for (let x = 4; x <= 10; x++)
    for (let z = 3; z <= 9; z++) {
      for (let y = 1; y <= 5; y++) {
        const corner = (x === 4 || x === 10) && (z === 3 || z === 9)
        const window = (z === 9 && (x === 5 || x === 9)) || (x === 10 && (z === 5 || z === 7))
        put(
          x,
          z,
          y,
          corner
            ? '693622'
            : window && (y === 2 || y === 3)
              ? 'fff690'
              : z === 9 && x === 7 && y < 4
                ? '793a22'
                : y === 1
                  ? 'b6a29a'
                  : y === 5
                    ? '874225'
                    : 'ffc867',
        )
      }
      for (let y = 6; y < 10 - Math.abs(x - 7); y++) put(x, z, y, 'f8b665')
    }
  for (let x = 3; x <= 11; x++)
    for (let z = 2; z <= 10; z++) {
      const y = 10 - Math.abs(x - 7)
      put(x, z, y, x === 7 ? 'ff9942' : 'd74923')
      put(x, z, y - 1, '903820')
    }
  for (let y = 8; y < 13; y++) put(8, 4, y, y === 12 ? '99513f' : 'b46b51')
  put(7, 9, 7, 'ffe071')
  function tree(x: number, z: number, h: number) {
    for (let y = 1; y <= h; y++) put(x, z, y, '894628')
    for (let y = h - 2; y < h + 3; y++)
      for (let i = -2; i <= 2; i++)
        for (let j = -2; j <= 2; j++) {
          if (i * i + j * j + (y - h) ** 2 + noise(x + i, z + j, y) * 2 < 8)
            put(x + i, z + j, y, y > h ? '8ed835' : y === h ? '58ae35' : '338839')
        }
  }
  tree(14, 4, 8)
  tree(2, 10, 6)
  tree(17, 9, 5)
  tree(4, 14, 3)
  for (const x of [9, 10, 11, 12]) {
    put(x, 14, 1, 'ae6130')
    if (x === 9 || x === 12) put(x, 14, 2, 'd89543')
  }
  for (const [x, z] of [
    [6, 13],
    [11, 11],
    [2, 13],
    [5, 12],
    [16, 11],
    [10, 15],
    [12, 9],
  ]) {
    put(x, z, 1, x % 2 ? 'ff6056' : 'fff2b0')
  }
  const blocks = [...world.values()].sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z))
  return (
    <svg
      className="island"
      role="img"
      aria-label="A floating island with a timber cottage, oak trees and a waterfall"
      viewBox="-164 -105 350 365"
    >
      {[
        [-20, -90, 7],
        [-12, -102, 9],
        [1, -114, 12],
        [17, -126, 15],
      ].map(([x, y, s]) => (
        <rect key={x} x={x + 36} y={y + 22} width={s} height={s} fill="white" opacity=".8" />
      ))}
      {blocks.map(({ x, z, y, color }) => {
        const top = !world.has([x, z, y + 1].join()),
          left = !world.has([x, z + 1, y].join()),
          right = !world.has([x + 1, z, y].join())
        if (!top && !left && !right) return null
        const light = 0.92 + noise(x, z, y) * 0.16
        return (
          <g
            key={[x, z, y].join()}
            transform={'translate(' + (x - z) * 11 + ' ' + ((x + z) * 5 - y * 12) + ')'}
            strokeWidth=".6"
            strokeLinejoin="round"
          >
            {left && (
              <path
                d="M-11 0 0 5V17L-11 12Z"
                fill={shade(color, light * 0.84)}
                stroke={shade(color, light * 0.84)}
              />
            )}
            {right && (
              <path
                d="M11 0 0 5V17L11 12Z"
                fill={shade(color, light * 0.62)}
                stroke={shade(color, light * 0.62)}
              />
            )}
            {top && (
              <path
                d="M0 -5 11 0 0 5 -11 0Z"
                fill={shade(color, light * 1.1)}
                stroke={shade(color, light * 1.1)}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
})
