import type { Depth } from '../types'
import type { DarkTheme } from './themes'

type Surfaces = DarkTheme['surfaces']

/** How much of each surface's own light is kept, from the page up to menus. */
const KEPT: Record<Depth, readonly [number, number, number, number]> = {
  black: [0, 0.25, 0.36, 0.46],
  darker: [0.3, 0.4, 0.48, 0.56],
  original: [1, 1, 1, 1],
}

export const DEPTHS: readonly { id: Depth; label: string }[] = [
  { id: 'black', label: 'Black' },
  { id: 'darker', label: 'Darker' },
  { id: 'original', label: 'Original' },
]

export const DEFAULT_DEPTH: Depth = 'darker'

export const toDepth = (value: unknown): Depth | undefined => DEPTHS.find(one => one.id === value)?.id

const dim = (hex: string, kept: number): string =>
  `#${[1, 3, 5]
    .map(at => Math.round(parseInt(hex.slice(at, at + 2), 16) * kept).toString(16).padStart(2, '0'))
    .join('')}`

/** A theme's surfaces at a depth: the same hue, nearer to black. */
export const surfacesAt = (one: DarkTheme, depth: Depth): Surfaces => {
  if (depth === 'darker' && one.darker !== undefined) {
    return one.darker
  }
  const [page, card, panel, menu] = one.surfaces
  const kept = KEPT[depth]

  return [dim(page, kept[0]), dim(card, kept[1]), dim(panel, kept[2]), dim(menu, kept[3])]
}
