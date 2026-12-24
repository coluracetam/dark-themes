import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { buildLook } from '../hooks/colors'
import { DEPTHS, surfacesAt } from '../hooks/depth'
import { ART_NAMES, drawGround } from '../hooks/grounds'
import { COLLECTIONS, findTheme, searchThemes, THEMES } from '../hooks/themes'

const START = { cwd: '/', surface: 'desktop', isInteractive: true } as const
const PANE = {
  plugin: 'dark-themes',
  component: 'Pane',
  requestId: 'dark-themes',
  surface: 'desktop',
  props: {
    title: 'Dark themes',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

const typed = (args: string) =>
  ({
    command: 'dark-theme',
    args,
    origin: { kind: 'composer' },
    presentation: { isFullscreen: false, columns: 80 },
  }) as const

const light = (hex: string): number => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map(at => parseInt(hex.slice(at, at + 2), 16) / 255)
    .map(part => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4))

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The WCAG contrast of two colors, from 1 to 21. */
const contrast = (one: string, other: string): number => {
  const [dim = 0, bright = 0] = [light(one), light(other)].sort((a, b) => a - b)

  return (bright + 0.05) / (dim + 0.05)
}

/** Stands for the engine; what was set, cleared and opened lands in the log. */
const engine = (on: On, stored: Record<string, unknown>): string[] => {
  const log: string[] = []
  mock.store(on, stored)
  on('command.register', () => ({ value: { command: 'dark-theme' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.open', () => {
    log.push('open')

    return { value: { isPlaced: true } }
  })
  on('theme.set', (_, e) => {
    log.push(e.colors?.label ?? 'none')

    return { value: { isDrawn: true, requestId: 'theme' } }
  })
  on('theme.clear', () => {
    log.push('clear')

    return { value: { isDrawn: false, reason: 'cleared' } }
  })

  return log
}

// One test to a collection, since building a look takes a while and a test has five seconds.
for (const group of COLLECTIONS) {
  test(`${group.label}: Desktop paints each theme at every depth, with the font, ground and bubble it names`, () => {
    for (const one of group.themes) {
      for (const depth of DEPTHS) {
        const { look, problems } = buildLook(one, depth.id)
        expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
        expect(look.style?.Text?.fontFamily?.[0]).toBe(one.font)
        expect(look.style?.Text?.color).toBe(one.words)
        expect(look.style?.Text?.fontWeight).toBe(one.weight)
        expect(look.style?.UserMessage !== undefined).toBe(one.bubble !== undefined)
        expect(look.backdrop !== undefined).toBe(one.ground !== undefined)
      }
      expect(surfacesAt(one, 'black')[0]).toBe('#000000')
    }
  })
}

test('there are 324 themes, and typing any name or label finds that very one', () => {
  expect(THEMES.length).toBe(324)
  expect(new Set(THEMES.map(one => one.id)).size).toBe(THEMES.length)
  expect(new Set(THEMES.map(one => one.label)).size).toBe(THEMES.length)
  for (const one of THEMES) {
    expect(findTheme(one.id)?.id).toBe(one.id)
    expect(findTheme(one.label)?.id).toBe(one.id)
    expect(['off', 'next', 'black', 'darker', 'original']).not.toContain(one.id)
  }
})

test('no two themes share a palette', () => {
  const looks = THEMES.map(one => [...surfacesAt(one, 'darker'), ...one.text, one.accent, one.pro].join())
  expect(new Set(looks).size).toBe(THEMES.length)
  expect(new Set(THEMES.map(one => one.accent)).size).toBeGreaterThan(300)
})

test('text stays readable on every surface, at every depth, and over every ground', () => {
  const hard: string[] = []
  for (const one of THEMES) {
    for (const { id } of DEPTHS) {
      for (const surface of surfacesAt(one, id)) {
        if (contrast(one.text[0], surface) < 7 || contrast(one.words ?? one.text[0], surface) < 5.5 || contrast(one.text[2], surface) < 4.5) {
          hard.push(`${one.id} at ${id} on ${surface}`)
        }
      }
    }
    for (const tone of one.ground?.tones ?? []) {
      if (contrast(one.text[0], tone) < 3.5) {
        hard.push(`${one.id} over ${tone}`)
      }
    }
  }
  expect(hard).toEqual([])
})

test('every ground is used, and draws whole paths or a gradient', () => {
  expect(ART_NAMES.filter(art => !THEMES.some(one => one.ground?.art === art))).toEqual([])
  for (const { ground } of THEMES) {
    const drawn = JSON.stringify(ground === undefined ? null : drawGround(ground))
    expect(drawn).not.toMatch(/NaN|undefined|Infinity/)
    expect(drawn.length).toBeLessThan(16_384)
  }
})

test('a theme is found by id, label or how it starts', () => {
  expect(findTheme('Rosé Pine')?.id).toBe('rose-pine')
  expect(findTheme('tokyo')?.id).toBe('tokyo-night')
  expect(findTheme('lull')?.id).toBe('lull')
  expect(findTheme('lull green')?.id).toBe('lull-green')
  expect(findTheme('terminal')?.id).toBe('terminal')
  expect(findTheme('green')?.id).toBe('terminal')
  expect(findTheme('blue')?.id).toBe('blue-terminal')
  expect(findTheme('night')?.id).toBe('night-sky')
  expect(findTheme('nope')).toBe(undefined)
})

test('the first run shows a theme and the picker', async ($, on) => {
  const log = engine(on, {})
  await $.session.start(START)
  expect(log).toEqual(['Tokyo Night', 'open'])
})

test('a later session brings the saved theme back, and off stays off', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  await $.session.start(START)
  expect(log).toEqual(['Nord'])
  await $.command.run(typed('off'))
  await $.session.start(START)
  expect(log).toEqual(['Nord', 'clear'])
})

test('the command sets by name, steps on, and names the themes for a wrong one', async ($, on) => {
  const log = engine(on, { theme: THEMES.at(-1)?.id })
  await $.command.run(typed('next'))
  await $.command.run(typed('Dracula'))
  await $.command.run(typed('witchs brew'))
  const wrong = await $.command.run(typed('zzz'))
  expect(log).toEqual(['Lull', 'Dracula', "Witch's Brew"])
  expect(wrong.text).toMatch(/No theme is called "zzz"/)
  expect((await $.command.run(typed('lantern'))).text).toMatch(/Lantern Festival is on/)
  expect((await $.command.run(typed('phosphor'))).text).toMatch(/Close ones: .*amber-monitor/)
})

test('a press in the pane sets the theme and marks it on', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  const ui = await $.ui.mount(PANE)
  await ui.input({ key: 'search', text: 'ember' })
  await ui.press({ key: 'ember' })
  expect(log).toEqual(['Ember'])
  expect((await ui.find({ key: 'ember' }))?.text).toMatch(/On/)
  await ui.press({ key: 'off' })
  expect(log).toEqual(['Ember', 'clear'])
  await ui.unmount()
})

test('depth redraws the theme showing, stays for later, and leaves off alone', async ($, on) => {
  const log = engine(on, { theme: 'nord' })
  const ui = await $.ui.mount(PANE)
  await ui.press({ key: 'depth-black' })
  expect(log).toEqual(['Nord'])
  expect((await $.command.run(typed('ember'))).text).toBe('Ember is on (black).')
  await $.command.run(typed('off'))
  await $.command.run(typed('darker'))
  expect(log).toEqual(['Nord', 'Ember', 'clear'])
  await ui.unmount()
})

test('the picker draws one page at a time, and narrows by collection and words', async ($, on) => {
  engine(on, { theme: 'nord' })
  const ui = await $.ui.mount(PANE)
  const shown = async () => {
    const buttons = await ui.findAll({ type: 'Button' })

    return buttons.filter(one => /^(Use|On)$/.test(one.text)).length
  }
  expect(await shown()).toBe(15)
  expect(await ui.find({ key: 'lull' })).toBeDefined()
  await ui.press({ key: 'more' })
  expect(await ui.find({ key: 'lull' })).toBe(undefined)
  await ui.press({ key: 'previous' })
  await ui.press({ key: 'previous' })
  expect(await ui.find({ key: THEMES.at(-1)?.id ?? '' })).toBeDefined()
  await ui.select({ key: 'collection', value: 'ocean' })
  expect(await shown()).toBe(15)
  expect(await ui.find({ key: 'more' })).toBe(undefined)
  await ui.input({ key: 'search', text: 'coral', kind: 'change' })
  expect(await shown()).toBe(1)
  expect(await ui.find({ key: 'coral-reef' })).toBeDefined()
  await ui.input({ key: 'search', text: 'zzz' })
  expect(await ui.find({ type: 'Text', text: /No theme matches/ })).toBeDefined()
  await ui.unmount()
})

test('a search needs every word, in the name, the description or the collection', () => {
  expect(searchThemes('').length).toBe(THEMES.length)
  expect(searchThemes('ROSÉ pine').map(one => one.id)).toEqual(['rose-pine'])
  expect(searchThemes('ocean', 'space')).toEqual([])
  expect(COLLECTIONS.every(group => searchThemes('', group.id).length === group.themes.length)).toBe(true)
})
