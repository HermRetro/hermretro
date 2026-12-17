import { host, jsx, jsxs, useQuery } from '#sdk'
import { callStudio } from '#core/backend.js'
import { BackgroundPreview } from '#app/background-layer.js'
import { useGameImage } from '#areas/games/index.js'
import { ID } from '#core/ids.js'
import { LOOKS, useLook } from '#app/look.js'
import { usePlayerPrefs } from '#areas/player/index.js'
import { RPC_PLAYER, RPC_SKINS_FOLDER } from '#core/rpc.js'
import { deviceSoftware } from '#areas/setup/index.js'
import { scaleLabel, SCALES } from '#shared/player/scale.js'
import { LINKS, revealOrCopy } from '#shared/ui/links.js'
import { GAME_TAB } from './game.js'
import { EXTERNAL_TAB } from './external.jsx'
import { useHermesSetting } from './hermes-setting.js'
import { actionRow, choiceRow } from './rows.js'
import { STUDIO_TAB } from './studio.js'

const VIEWS = [{ id: 'screen', label: 'Screen' }, { id: 'device', label: 'Chromatic' }]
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
  const player = useQuery({
    queryKey: [ID, 'optionSkins', studio.scope],
    queryFn: query => studio.read(query, request => request(RPC_PLAYER, {})),
    enabled: studio.ready,
    staleTime: 0,
    retry: false
  })
  const image = useGameImage(studio.games.find(game => game.imageVersion) ?? null, studio.ready)
  const skins = (player.data?.skins ?? []).map(skin => ({ id: skin.id, label: skin.name }))
  const skin = skins.some(item => item.id === prefs.finish) ? prefs.finish : (player.data?.skin ?? '')

  return {
    rows: [
      choiceRow({ id: 'view', label: 'View', choices: VIEWS, current: prefs.view, choose: view => setPrefs({ view }) }),
      choiceRow({ id: 'skin', label: 'Skin', choices: skins, current: skin, choose: finish => setPrefs({ finish }) }),
      choiceRow({ id: 'scale', label: 'Scale', choices: SIZES, current: prefs.scale, choose: scale => setPrefs({ scale }) }),
      choiceRow({ id: 'panel', label: 'Playtest panel', choices: PANEL, current: prefs.panel, choose: panel => setPrefs({ panel }) }),
      actionRow({ id: 'skins', label: 'Your skins', value: 'Open folder', gap: true, run: () => void openSkinsFolder(ctx) })
    ],
    beside: jsx(SkinArt, { screen: image?.thumb ?? null, skin, url: player.data?.ok ? player.data.url : null })
  }
}

const PLAYER_TAB = { id: 'player', label: 'Player', useRows: usePlayerRows }

function useLookRows({ ctx }) {
  const [look, choose] = useLook(ctx)

  return {
    rows: [choiceRow({ id: 'background', label: 'Background', choices: LOOKS, current: look, choose })],
    below: look === 'blank'
      ? jsx('div', { className: 'cs-opt-preview blank' })
      : jsx('div', { className: 'cs-opt-preview', children: jsx(BackgroundPreview, { id: look }, look) })
  }
}

const LOOK_TAB = { id: 'look', label: 'Look', useRows: useLookRows }

function useChromaticRows({ ctx, studio }) {
  const setup = studio.deviceSetup
  const software = deviceSoftware(studio.status?.deps?.device_cli)

  return {
    rows: [
      useHermesSetting({ studio, setting: 'hardware_enabled', label: 'Hardware tools' }),
      actionRow({ id: 'software', label: 'Device software', ...software, run: software.missing && !setup.pending ? () => void setup.start() : null }),
      actionRow({ id: 'firmware', label: 'Firmware & activation', value: 'Open', run: () => void ctx.os.openExternal(LINKS.quickstart) })
    ],
    dialog: setup.dialog
  }
}

const CHROMATIC_TAB = { id: 'chromatic', label: 'Chromatic', useRows: useChromaticRows }

function useLabsRows({ studio }) {
  const forced = name => Boolean(studio.status?.env_flags?.includes(name))

  return {
    rows: [
      useHermesSetting({ studio, setting: 'flag_benchmark', label: 'Benchmark page', forcedOn: forced('benchmark') }),
      useHermesSetting({ studio, setting: 'flag_custom_games', label: 'Custom games', forcedOn: forced('custom_games') }),
      useHermesSetting({ studio, setting: 'flag_discover', label: 'Discover', forcedOn: forced('discover') })
    ]
  }
}

const LABS_TAB = { id: 'labs', label: 'Labs', useRows: useLabsRows }

export const OPTION_TABS = [GAME_TAB, PLAYER_TAB, LOOK_TAB, CHROMATIC_TAB, EXTERNAL_TAB, STUDIO_TAB, LABS_TAB]
