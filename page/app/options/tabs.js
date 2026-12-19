import { host, jsx, jsxs, useQuery } from '#sdk'
import { callStudio } from '#core/backend.js'
import { useGameImage } from '#areas/games/index.js'
import { ID } from '#core/ids.js'
import { usePlayerPrefs } from '#areas/player/index.js'
import { RPC_PLAYER, RPC_SKINS_FOLDER } from '#core/rpc.js'
import { deviceSoftware } from '#areas/setup/index.js'
import { scaleLabel, SCALES } from '#shared/player/scale.js'
import { LINKS, revealOrCopy } from '#shared/ui/links.js'
import { BUILD_TAB } from './build.js'
import { useRecorderRow } from './recorder.jsx'
import { useHermesSetting } from './hermes-setting.js'
import { actionRow, choiceRow } from './rows.js'
import { STUDIO_TAB } from './studio.js'

const VIEWS = [{ id: 'screen', label: 'Screen only' }, { id: 'device', label: 'Chromatic' }]
const PANEL = [{ id: true, label: 'Open' }, { id: false, label: 'Closed' }]
const SIZES = SCALES.map(scale => ({ id: scale, label: scaleLabel(scale) }))

async function openSkinsFolder(ctx) {
  const answer = await callStudio(RPC_SKINS_FOLDER).catch(error => ({ ok: false, error: error?.message }))

  if (!answer?.ok) {
    host.notify({ kind: 'error', message: answer?.error || 'The skins folder could not be made.' })
    return
  }

  await revealOrCopy(ctx, answer.path, 'The skins folder is on the computer running Hermes. Its path is copied.')
}

function SkinArt({ url, skin, screen }) {
  if (!url || !skin) {
    return null
  }

  return jsxs('div', {
    className: 'cs-opt-device',
    'data-skin': skin,
    children: [
      jsx('img', { alt: '', className: 'cs-opt-shell', src: new URL(`codex-annotations/chromatic-${skin}.webp`, url).href }),
      screen ? jsx('img', { alt: '', className: 'cs-opt-screen', src: screen }) : null
    ]
  })
}

function usePlayerRows({ ctx, studio }) {
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const device = prefs.view === 'device'
  const player = useQuery({
    queryKey: [ID, 'optionSkins', studio.scope],
    queryFn: query => studio.read(query, request => request(RPC_PLAYER, {})),
    enabled: studio.ready && device,
    staleTime: 0,
    retry: false
  })
  const image = useGameImage(studio.games.find(game => game.imageVersion) ?? null, studio.ready)
  const skins = (player.data?.skins ?? []).map(skin => ({ id: skin.id, label: skin.name }))
  const skin = skins.some(item => item.id === prefs.finish) ? prefs.finish : (player.data?.skin ?? '')

  return {
    rows: [
      choiceRow({ id: 'view', heading: 'Emulator', label: 'Player view', choices: VIEWS, current: prefs.view, choose: view => setPrefs({ view }) }),
      device && choiceRow({ id: 'skin', label: 'Device skin', choices: skins, current: skin, choose: finish => setPrefs({ finish }) }),
      device && actionRow({ id: 'skins', label: 'Open skins folder', run: () => void openSkinsFolder(ctx) }),
      !device && choiceRow({ id: 'scale', label: 'Screen scale', choices: SIZES, current: prefs.scale, choose: scale => setPrefs({ scale }) }),
      choiceRow({ id: 'panel', heading: 'When the player opens', label: 'Playtest panel', choices: PANEL, current: prefs.panel, choose: panel => setPrefs({ panel }) })
    ],
    beside: device
      ? jsx(SkinArt, { screen: image?.thumb ?? null, skin, url: player.data?.ok ? player.data.url : null })
      : image?.thumb && jsx('img', { alt: '', className: 'cs-opt-game', src: image.thumb, 'data-scale': prefs.scale })
  }
}

const PLAYER_TAB = { id: 'player', label: 'Player', useRows: usePlayerRows }

function useChromaticRows({ ctx, studio }) {
  const setup = studio.deviceSetup
  const software = deviceSoftware(studio.status?.deps?.device_cli)

  return {
    rows: [
      useHermesSetting({ studio, setting: 'hardware_enabled', heading: 'Device access', label: 'Allow hardware tools' }),
      actionRow({ id: 'software', label: 'Device software', ...software, run: software.missing && !setup.pending ? () => void setup.start() : null }),
      actionRow({ id: 'firmware', label: 'Firmware & activation', value: 'Open guide', run: () => void ctx.os.openExternal(LINKS.quickstart) }),
      useRecorderRow()
    ],
    dialog: setup.dialog
  }
}

const CHROMATIC_TAB = { id: 'chromatic', label: 'Chromatic', useRows: useChromaticRows }

const ENGINES = [
  { id: 'gbstudio', label: 'ModRetro' },
  { id: 'hermretro', label: 'HermRetro' },
  { id: 'gbdk', label: 'From Scratch' }
]

function useLabsRows({ studio }) {
  const forced = name => Boolean(studio.status?.env_flags?.includes(name))

  return {
    rows: [
      useHermesSetting({ studio, setting: 'new_game_engine', heading: 'New games', label: 'Engine', choices: ENGINES, forcedValue: forced('custom_games') ? 'gbdk' : undefined }),
      useHermesSetting({ studio, setting: 'flag_discover', heading: 'Experimental pages', label: 'Show Discover', forcedOn: forced('discover') }),
      useHermesSetting({ studio, setting: 'flag_benchmark', label: 'Show Benchmark', forcedOn: forced('benchmark') })
    ]
  }
}

const LABS_TAB = { id: 'labs', label: 'Labs', useRows: useLabsRows }

export const OPTION_TABS = [BUILD_TAB, PLAYER_TAB, CHROMATIC_TAB, STUDIO_TAB, LABS_TAB]
