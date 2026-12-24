import type { ThemeColor, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import type { Depth } from '../types'
import { surfacesAt } from './depth'
import { drawGround } from './grounds'
import type { Bubble, DarkTheme } from './themes'

const BUBBLES: Record<Bubble, ThemeMessageRule> = {
  square: { backgroundColor: 'surface-2', radius: 2 },
  round: { backgroundColor: 'surface-2', radius: 24, paddingX: 20 },
  tab: { backgroundColor: 'surface-2', radius: [16, 16, 3, 16] },
  outline: { backgroundColor: 'surface-0', borderColor: 'border-accent', borderWidth: 1, radius: 8 },
}

/** Colors for changed lines and pull requests, from a theme's own or its roles. */
const gitOf = (one: DarkTheme): Exclude<DarkTheme['git'], 'roles'> =>
  one.git === 'roles'
    ? {
        added: one.success,
        removed: one.danger,
        modified: one.warning,
        merged: one.pro,
        closed: one.danger,
        conflicting: one.warning,
        draft: one.text[2],
      }
    : one.git

/** The whole look for one theme, and what the design system says of its contrast. */
export const buildLook = (one: DarkTheme, depth: Depth): { look: ThemeSetArgs; problems: string[] } => {
  const surfaces = surfacesAt(one, depth)
  const git = gitOf(one)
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
      ...(git === undefined ? {} : { git }),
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

  if (one.ground !== undefined) {
    look.backdrop = drawGround(one.ground)
  }

  const type = {
    ...(one.font === undefined ? {} : { fontFamily: [one.font] as const }),
    ...(one.words === undefined ? {} : { color: one.words as ThemeColor }),
  }

  const hasType = one.font !== undefined || one.words !== undefined || one.weight !== undefined

  if (hasType || one.bubble !== undefined) {
    look.style = {
      ...(hasType
        ? { Text: { ...type, ...(one.weight === undefined ? {} : { fontWeight: one.weight }) }, Heading: type }
        : {}),
      ...(one.bubble === undefined ? {} : { UserMessage: BUBBLES[one.bubble] }),
    }
  }

  return { look, problems }
}
