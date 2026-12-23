import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import type { Depth } from '../types'
import { surfacesAt } from './depth'
import { NIGHT_SKY } from './stars'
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
      warning: one.warning,
      pro: one.pro,
    },
    dark: {
      ...(one.git === undefined ? {} : { git: one.git }),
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
    ...(one.code === undefined ? {} : { codeTheme: { dark: one.code } }),
  })

  const look: ThemeSetArgs = { colors: theme }

  if (one.stars) {
    look.backdrop = NIGHT_SKY
  }

  if (one.mono) {
    look.style = { Text: { fontFamily: ['mono'] }, Heading: { fontFamily: ['mono'] } }
  }

  return { look, problems }
}
