import type { ThemeColor, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import type { Depth } from '../types'
import { surfacesAt } from './depth'
import type { DarkTheme } from './themes'

/** The whole look for one theme, and what the design system says of its contrast. */
export const buildLook = (one: DarkTheme, depth: Depth): { look: ThemeSetArgs; problems: string[] } => {
  const surfaces = surfacesAt(one, depth)
  const { theme, problems } = makeColors({
    label: one.label,
    only: 'dark',
    roles: {
      accent: one.accent,
      danger: one.danger,
      success: one.success,
      warning: one.isHighlightDeep ? { seed: one.warning, fillShade: 450 } : one.warning,
      pro: one.pro,
    },
    dark: {
      git: one.git,
      gray: {
        anchors: {
          'surface-0': surfaces[0],
          'surface-1': surfaces[1],
          'surface-2': surfaces[2],
          'surface-3': surfaces[3],
          'text-primary': one.text[0],
          'text-secondary': one.text[1],
          'text-muted': one.text[2],
        },
      },
    },
  })

  const look: ThemeSetArgs = { colors: theme }
  const type = {
    ...(one.font === undefined ? {} : { fontFamily: [one.font] as const }),
    ...(one.words === undefined ? {} : { color: one.words as ThemeColor }),
  }

  if (one.font !== undefined || one.words !== undefined || one.weight !== undefined) {
    look.style = {
      Text: { ...type, ...(one.weight === undefined ? {} : { fontWeight: one.weight }) },
      Heading: type,
    }
  }

  return { look, problems }
}
