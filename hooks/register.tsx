import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeResult, ThemeSetArgs } from 'claude-code'

import type { Depth } from '../types'
import { buildLook } from './colors'
import { DEFAULT_DEPTH, DEPTHS, surfacesAt, toDepth } from './depth'
import { DEFAULT_ID, findTheme, THEMES } from './themes'

const COMMAND = 'dark-theme'
const PANE = 'dark-themes'
const TITLE = 'Dark themes'
const OFF = 'off'
const SAVED = 'theme'
const SAVED_DEPTH = 'depth'

const current = atom({ plugin: 'dark-themes', key: 'current' } as const, OFF)
const depth = atom({ plugin: 'dark-themes', key: 'depth' } as const, DEFAULT_DEPTH)

/** Sets a look, without its font where this build takes none. */
const draw = async ($: EngineInterface, look: ThemeSetArgs): Promise<ThemeResult> => {
  try {
    return await $.theme.set(look)
  } catch (error) {
    const { style, ...plain } = look

    if (style === undefined) {
      throw error
    }
    $.ui.log(String(error))

    return $.theme.set(plain)
  }
}

/** Draws a theme, or the app's own look for `off`, and remembers it. */
const choose = async ($: EngineInterface, id: string): Promise<string> => {
  const one = THEMES.find(theme => theme.id === id)
  const deep = toDepth(await $.store.get(SAVED_DEPTH)) ?? DEFAULT_DEPTH
  const set = one === undefined ? await $.theme.clear() : await draw($, buildLook(one, deep).look)
  await $.store.set(SAVED, one?.id ?? OFF)
  await update($, current, () => one?.id ?? OFF)
  await update($, depth, () => deep)

  if (one === undefined) {
    return "Dark themes are off. The app's own look is back."
  }

  return set.isDrawn ? `${one.label} is on (${deep}).` : `${one.label} is saved, but not drawn here: ${set.reason}`
}

/** Changes how dark every theme is, and redraws the one showing. */
const deepen = async ($: EngineInterface, deep: Depth): Promise<string> => {
  await $.store.set(SAVED_DEPTH, deep)
  await update($, depth, () => deep)
  const id = await $.store.get(SAVED)

  return id === OFF ? `Depth is ${deep}, for when a dark theme is on.` : choose($, String(id ?? DEFAULT_ID))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: COMMAND,
      description: 'Pick a dark theme for the Code tab',
      argumentHint: '[name | next | black | darker | original | off]',
      immediate: true,
    })
    const saved = await $.store.get(SAVED)

    if (saved === undefined) {
      // The first run: show a theme and where to change it.
      await choose($, DEFAULT_ID)
      void $.ui.open({ id: PANE, title: TITLE })
    } else if (saved !== OFF) {
      await choose($, findTheme(String(saved))?.id ?? DEFAULT_ID)
    }

    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const typed = e.args.trim().toLowerCase()

    if (typed === '') {
      await $.ui.open({ id: PANE, title: TITLE })

      return { text: `Pick one in the pane, or type /${COMMAND} <name>: ${THEMES.map(one => one.id).join(', ')}.` }
    }

    if (typed === OFF) {
      return { text: await choose($, OFF) }
    }

    const deep = toDepth(typed)

    if (deep !== undefined) {
      return { text: await deepen($, deep) }
    }

    if (typed === 'next') {
      const was = await $.store.get(SAVED)
      const at = THEMES.findIndex(one => one.id === was)

      return { text: await choose($, THEMES[(at + 1) % THEMES.length]?.id ?? DEFAULT_ID) }
    }
    const one = findTheme(typed)

    if (one === undefined) {
      return { text: `No theme is called "${e.args.trim()}". Try: ${THEMES.map(theme => theme.id).join(', ')}.` }
    }

    return { text: await choose($, one.id) }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)
    const now = await read($, current)
    const deep = await read($, depth)

    return (
      <Box flexDirection="column" gap="sm">
        <Box alignItems="center" justifyContent="space-between" gap="sm">
          <Text bold>Depth</Text>
          <Box gap="sm">
            {DEPTHS.map(one => (
              <Button
                key={`depth-${one.id}`}
                label={one.label}
                variant={one.id === deep ? 'primary' : 'secondary'}
                onPress={async () => {
                  await deepen($, one.id)
                }}
              />
            ))}
          </Box>
        </Box>
        {THEMES.map(one => (
          <Box alignItems="center" justifyContent="space-between" gap="sm">
            <Box alignItems="center" gap="sm">
              <Box backgroundColor={surfacesAt(one, deep)[0]} borderStyle="round" borderColor={one.surfaces[3]} paddingX={1}>
                {[one.accent, one.pro, one.success, one.warning, one.danger].map(color => (
                  <Text color={color}>●</Text>
                ))}
              </Box>
              <Box flexDirection="column">
                <Text bold={one.id === now}>{one.label}</Text>
                <Text dimColor>{one.note}</Text>
              </Box>
            </Box>
            <Button
              key={one.id}
              label={one.id === now ? 'On' : 'Use'}
              variant={one.id === now ? 'primary' : 'secondary'}
              onPress={async () => {
                await choose($, one.id)
              }}
            />
          </Box>
        ))}
        <Box justifyContent="flex-end">
          <Button
            key="off"
            label="Turn off"
            onPress={async () => {
              await choose($, OFF)
            }}
          />
        </Box>
      </Box>
    )
  })
}
