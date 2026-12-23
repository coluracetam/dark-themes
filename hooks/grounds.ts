import type { ThemeBackdrop, ThemeColor } from 'claude-code'

type Hex = `#${string}`

/** Three colors for a ground, faintest first. All stay dim enough to read text over. */
export type Tones = readonly [faint: Hex, soft: Hex, bright: Hex]

type Dot = readonly [x: number, y: number, radius: number]
type Path = { d: string; color: ThemeColor; strokeWidth?: number }

const PAGE = 'surface-0'

const round = (value: number): number => Math.round(value * 100) / 100

const dots = (all: readonly Dot[]): string =>
  all.map(([x, y, r]) => `M${round(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`).join('')

/** Paths on the page's own color, tiled across any window. */
const tile = (width: number, height: number, paths: readonly Path[]): ThemeBackdrop => ({
  vector: {
    viewBox: [width, height],
    size: [width, height],
    repeat: true,
    paths: [{ d: `M0 0H${width}V${height}H0Z`, color: PAGE }, ...paths],
  },
})

const line = (d: string, color: ThemeColor, strokeWidth = 1): Path => ({ d, color, strokeWidth })

/** A pointed leaf or petal from a tip, along an angle in degrees. */
const blade = (x: number, y: number, length: number, width: number, angle: number): string => {
  const turn = (angle * Math.PI) / 180
  const at = (along: number, across: number): string =>
    `${round(x + along * Math.cos(turn) - across * Math.sin(turn))} ${round(y + along * Math.sin(turn) + across * Math.cos(turn))}`

  return `M${x} ${y}Q${at(length / 2, width)} ${at(length, 0)}Q${at(length / 2, -width)} ${x} ${y}Z`
}

/** Uneven closed rings around a point, as on a map of hills. */
const hill = (x: number, y: number, radii: readonly number[], phase: number): string =>
  radii
    .map(radius => {
      const points = Array.from({ length: 36 }, (_, step) => {
        const turn = (step * Math.PI) / 18
        const reach = radius * (1 + 0.14 * Math.sin(2 * turn + phase) + 0.08 * Math.sin(3 * turn - phase))

        return `${round(x + reach * Math.cos(turn))} ${round(y + reach * Math.sin(turn))}`
      })

      return `M${points.join('L')}Z`
    })
    .join('')

/** A straight run of stitches. */
const stitches = (x: number, y: number, dx: number, dy: number, count: number): string =>
  Array.from({ length: count }, (_, step) => {
    const from = (step + 0.2) / count
    const to = (step + 0.75) / count

    return `M${round(x + dx * from)} ${round(y + dy * from)}L${round(x + dx * to)} ${round(y + dy * to)}`
  }).join('')

const FAINT_STARS: readonly Dot[] = [
  [14, 31, 0.6], [47, 92, 0.5], [71, 12, 0.6], [88, 171, 0.5], [109, 58, 0.6], [126, 222, 0.6],
  [143, 121, 0.5], [167, 19, 0.5], [181, 196, 0.6], [204, 83, 0.6], [219, 149, 0.5], [241, 44, 0.6],
  [29, 207, 0.6], [60, 139, 0.5], [233, 238, 0.5], [158, 249, 0.5],
]
const SOFT_STARS: readonly Dot[] = [
  [36, 60, 0.8], [97, 118, 0.7], [152, 73, 0.8], [193, 134, 0.7], [70, 236, 0.8], [226, 192, 0.7],
]
const BRIGHT_STARS: readonly Dot[] = [
  [120, 33, 1.1], [18, 158, 1], [210, 15, 1],
]

/** Every ground a theme can name. Each one is still, and is drawn only when its theme is on. */
const ARTS = {
  // Soft washes of color.
  dawn: ([, soft]) => ({ gradient: { stops: [{ at: 0, color: soft }, { at: 0.5, color: PAGE }, { at: 1, color: PAGE }] } }),
  dusk: ([, soft]) => ({ gradient: { stops: [{ at: 0, color: PAGE }, { at: 0.45, color: PAGE }, { at: 1, color: soft }] } }),
  slant: ([faint, soft]) => ({ gradient: { angle: 135, stops: [{ at: 0, color: soft }, { at: 0.45, color: PAGE }, { at: 0.7, color: PAGE }, { at: 1, color: faint }] } }),
  halo: ([faint, soft]) => ({ gradient: { shape: 'radial', stops: [{ at: 0, color: soft }, { at: 0.45, color: faint }, { at: 1, color: PAGE }] } }),

  // Scattered marks.
  stars: ([faint, soft, bright]) =>
    tile(256, 256, [{ d: dots(FAINT_STARS), color: faint }, { d: dots(SOFT_STARS), color: soft }, { d: dots(BRIGHT_STARS), color: bright }]),
  constellation: ([faint, soft, bright]) =>
    tile(256, 256, [
      line('M36 60L97 118L143 121L152 73L204 83M70 236L126 222L181 196L226 192', faint),
      { d: dots(FAINT_STARS), color: soft },
      { d: dots([[36, 60, 1.6], [97, 118, 1.4], [143, 121, 1.2], [152, 73, 1.6], [204, 83, 1.4], [70, 236, 1.4], [126, 222, 1.2], [181, 196, 1.6], [226, 192, 1.4]]), color: bright },
    ]),
  drift: ([faint, soft, bright]) =>
    tile(192, 192, [
      { d: dots([[12, 20, 1.2], [58, 9, 0.9], [101, 34, 1.3], [150, 14, 1], [178, 58, 1.2], [31, 74, 1], [83, 88, 1.3], [132, 80, 0.9], [15, 128, 1.3], [66, 142, 1], [118, 133, 1.2], [165, 118, 1], [40, 178, 1.2], [97, 181, 0.9], [146, 168, 1.3]]), color: faint },
      { d: dots([[38, 44, 1.7], [124, 57, 1.6], [172, 92, 1.5], [52, 110, 1.6], [94, 158, 1.7], [182, 152, 1.5]]), color: soft },
      { d: dots([[78, 52, 2.1], [142, 108, 2], [20, 160, 2]]), color: bright },
    ]),
  confetti: ([faint, soft, bright]) =>
    tile(160, 160, [
      { d: 'M14 18l7 3l-2 4l-7 -3ZM92 40l6 -4l3 4l-6 4ZM40 96l3 7l-4 2l-3 -7ZM128 118l7 2l-1 4l-7 -2ZM70 140l5 -5l3 3l-5 5Z', color: faint },
      { d: `${dots([[52, 22, 2], [138, 66, 2.2], [18, 66, 1.8], [98, 100, 2], [22, 138, 2.1]])}M112 12l6 1l-4 5ZM76 70l6 2l-5 4Z`, color: soft },
      { d: `M60 52l5 5l-3 3l-5 -5ZM120 86l2 7l-4 1l-2 -7ZM142 24l7 -1l1 4l-7 1Z${dots([[48, 126, 1.8], [108, 144, 1.8]])}`, color: bright },
    ]),
  petals: ([faint, soft, bright]) =>
    tile(160, 160, [
      { d: [blade(16, 22, 15, 7, 30), blade(96, 14, 13, 6, 110), blade(52, 78, 15, 7, 70), blade(128, 92, 14, 7, 10), blade(24, 124, 13, 6, 150)].join(''), color: faint },
      { d: [blade(66, 34, 13, 6, 160), blade(136, 40, 12, 6, 60), blade(92, 118, 14, 6, 40)].join(''), color: soft },
      { d: [blade(32, 58, 9, 4, 20), blade(112, 66, 9, 4, 130), blade(66, 142, 9, 4, 5)].join(''), color: bright },
    ]),
  leaves: ([faint, soft]) =>
    tile(144, 144, [
      { d: [blade(18, 40, 34, 13, -35), blade(88, 26, 30, 11, 40), blade(40, 96, 32, 12, 15), blade(104, 128, 34, 13, -60)].join(''), color: faint },
      line('M18 40L46 20.5M88 26L111 45.3M40 96L70.9 104.3M104 128L121 98.6', soft),
    ]),
  bubbles: ([faint, soft, bright]) =>
    tile(192, 192, [
      line(dots([[24, 30, 11], [104, 22, 7], [160, 62, 14], [62, 84, 8], [112, 112, 12], [30, 146, 14], [164, 158, 9]]), faint),
      line(dots([[66, 34, 5], [130, 78, 4], [84, 152, 6], [178, 112, 5], [18, 92, 4]]), soft),
      { d: dots([[46, 62, 1.6], [142, 28, 1.6], [90, 68, 1.4], [138, 142, 1.6], [62, 124, 1.4]]), color: bright },
    ]),
  rain: ([faint, soft]) =>
    tile(96, 96, [
      line('M14 6L9 22M46 18L42 31M80 4L75 20M28 44L23 60M62 40L57 57M90 50L86 63M12 72L8 86M44 70L39 87M74 74L70 88', faint),
      line('M30 10L27 20M66 14L63 25M8 40L5 49M78 34L75 44M46 52L43 62M26 76L23 86M60 74L57 84M92 80L89 90', soft),
    ]),

  // Repeating lines and shapes.
  grid: ([faint, soft]) =>
    tile(128, 128, [line('M32.5 0V128M64.5 0V128M96.5 0V128M0 32.5H128M0 64.5H128M0 96.5H128', faint), line('M.5 0V128M0 .5H128', soft)]),
  dots: ([, soft]) => tile(20, 20, [{ d: dots([[10, 10, 1]]), color: soft }]),
  pinstripe: ([faint, soft]) => tile(36, 36, [line('M6.5 0V36M18.5 0V36', faint), line('M30.5 0V36', soft)]),
  scanlines: ([faint]) => tile(16, 4, [line('M0 3.5H16', faint)]),
  waves: ([faint, soft]) => tile(48, 32, [line('M0 8Q12 -2 24 8T48 8', faint), line('M0 24Q12 34 24 24T48 24', soft)]),
  scales: ([faint, soft]) =>
    tile(
      48,
      24,
      [0, 12, 24, 36, 48].flatMap((y, row) => {
        const middles = row % 2 === 0 ? [24] : [0, 48]
        const rings = (radii: readonly number[]): string => dots(middles.flatMap(x => radii.map((r): Dot => [x, y, r])))

        return [{ d: rings([24]), color: PAGE }, line(rings([23.5]), soft), line(rings([8, 16]), faint)]
      }),
    ),
  hex: ([faint]) => tile(28, 48, [line('M14 0V8L0 16V32L14 40V48M14 8L28 16V32L14 40', faint)]),
  contour: ([faint, soft]) =>
    tile(256, 256, [line(hill(74, 78, [14, 28, 42, 56], 0.4) + hill(190, 176, [12, 24, 36, 48], 2.2), faint), line(hill(196, 58, [10, 22, 34], 4) + hill(62, 204, [10, 22, 34], 1.3), soft)]),
  weave: ([faint, soft]) => tile(24, 24, [line('M1 2.5H11M1 6.5H11M1 10.5H11M13 14.5H23M13 18.5H23M13 22.5H23', faint), line('M14.5 1V11M18.5 1V11M22.5 1V11M2.5 13V23M6.5 13V23M10.5 13V23', soft)]),
  plaid: ([faint, soft, bright]) =>
    tile(96, 96, [
      { d: 'M12 0H44V96H12ZM0 12H12V44H0ZM44 12H96V44H44Z', color: faint },
      { d: 'M12 12H44V44H12Z', color: soft },
      line('M70.5 0V96M0 70.5H96', bright),
    ]),
  chevron: ([faint, soft]) => tile(28, 28, [line('M0 10L14 3L28 10', faint), line('M0 24L14 17L28 24', soft)]),
  diamonds: ([faint, soft]) => tile(48, 48, [line('M24 0L48 24L24 48L0 24Z', faint), { d: 'M24 21L27 24L24 27L21 24ZM0 -3L3 0L0 3ZM48 -3V3L45 0ZM0 45L3 48H0ZM48 45V48H45Z', color: soft }]),
  bricks: ([faint]) => tile(56, 28, [line('M0 .5H56M0 14.5H56M14.5 0V14M42.5 14V28', faint)]),
  triangles: ([faint, soft]) => tile(48, 84, [{ d: 'M0 0H48L24 42ZM0 42V84H0L24 42ZM48 42V84L24 42Z', color: faint }, line('M0 .5H48M0 42.5H48M0 0L24 42L48 0M0 84L24 42L48 84', soft)]),
  crosses: ([faint, soft]) => tile(40, 40, [line('M10 6V14M6 10H14', faint), line('M30 26V34M26 30H34', soft)]),
  circuit: ([faint, soft]) =>
    tile(128, 128, [
      line('M0 24H40L52 36V76M128 24H96L84 36V60M0 100H28L40 88H72L84 100H128M64 0V12M64 128V112', faint, 1.5),
      { d: dots([[52, 78, 2.5], [84, 62, 2.5], [64, 14, 2.5], [64, 110, 2.5], [20, 62, 2], [108, 72, 2]]), color: soft },
    ]),
  planks: ([faint, soft]) =>
    tile(240, 96, [
      line('M20 11H92M112 21H214M30 42H124M150 53H226M12 74H98M126 85H206', faint),
      line('M0 .5H240M0 32.5H240M0 64.5H240M160.5 0V32M60.5 32V64M190.5 64V96', soft),
    ]),
  stitch: ([, soft]) => tile(56, 56, [line(stitches(28, 0, 28, 28, 5) + stitches(56, 28, -28, 28, 5) + stitches(28, 56, -28, -28, 5) + stitches(0, 28, 28, -28, 5), soft)]),
} satisfies Record<string, (tones: Tones) => ThemeBackdrop>

export type Art = keyof typeof ARTS

export type Ground = { art: Art; tones: Tones }

export const ART_NAMES = Object.keys(ARTS) as Art[]

/** What is drawn behind the conversation. */
export const drawGround = ({ art, tones }: Ground): ThemeBackdrop => ARTS[art](tones)
