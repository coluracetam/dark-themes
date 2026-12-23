import type { ThemeBackdrop } from 'claude-code'

const TILE = 256

type Star = readonly [x: number, y: number, radius: number]

const FAINT: readonly Star[] = [
  [14, 31, 0.6], [47, 92, 0.5], [71, 12, 0.6], [88, 171, 0.5], [109, 58, 0.6], [126, 222, 0.6],
  [143, 121, 0.5], [167, 19, 0.5], [181, 196, 0.6], [204, 83, 0.6], [219, 149, 0.5], [241, 44, 0.6],
  [29, 207, 0.6], [60, 139, 0.5], [233, 238, 0.5], [158, 249, 0.5],
]
const SOFT: readonly Star[] = [
  [36, 60, 0.8], [97, 118, 0.7], [152, 73, 0.8], [193, 134, 0.7], [70, 236, 0.8], [226, 192, 0.7],
]
const BRIGHT: readonly Star[] = [
  [120, 33, 1.1], [18, 158, 1], [210, 15, 1],
]

const dots = (stars: readonly Star[]): string =>
  stars.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`).join('')

/** The brightest star: dim enough that text stays readable where it crosses one. */
export const STAR = '#4a608f'

/** The page's own color with a few dim stars, tiled across any window. */
export const NIGHT_SKY: ThemeBackdrop = {
  vector: {
    viewBox: TILE,
    size: [TILE, TILE],
    repeat: true,
    paths: [
      { d: `M0 0H${TILE}V${TILE}H0Z`, color: 'surface-0' },
      { d: dots(FAINT), color: '#26345a' },
      { d: dots(SOFT), color: '#374a78' },
      { d: dots(BRIGHT), color: STAR },
    ],
  },
}
