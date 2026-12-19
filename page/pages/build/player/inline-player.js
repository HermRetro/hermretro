import { jsx, jsxs, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { PlayerRouteConfirmed, studioPlayerRequest } from '#core/backend.js'
import { useGameImage } from '#areas/games/index.js'
import { BUILD_PRESENTED, playableIdentity, PlayerAway, PlayerNotice, PlayerRequestsAllowed, PlayerStage, StudioPlayerTarget, usePlayerPrefs, usePlayerQuery, useTitleScreen } from '#areas/player/index.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'
import { CMD, SCREEN_H } from '#shared/player/protocol.js'
import { AnnotateBar, AnnotatePanel } from './annotate-panel.js'
import { sendMarks, useAnnotate } from './annotate.js'
import { ControlBar } from './control-bar.js'
import { playtestKey } from './use-playtest.js'
import { PlaytestPanel } from './playtest-panel.jsx'
import { PinEditor } from './pin-editor.jsx'
import { PcControls } from './pc-controls.jsx'
import { askAboutMoment } from './report-flow.js'
import { playerSize } from '#shared/player/scale.js'
import { PlanView } from '#pages/build/plan/plan-view.js'
import { watchSize } from '#shared/ui/watch-size.js'

const PANEL_WIDTH = 300
const ASIDE_WIDTH = 220
const MIN_SIDE = 168
const MAX_SIDE = 216
const STAGE_PAD = 16
const TRANSCRIPT_PADDING = 22 + 18 // .cs-b-col
const BAR_HEIGHT = 40
const HEIGHT_SHARE = 0.74

function useRoom(ref, testing, view) {
  const [room, setRoom] = useState({ width: 0, height: SCREEN_H, viewport: 0 })

  useLayoutEffect(() => {
    const element = ref.current
    const reply = element?.parentElement
    const transcript = element?.closest('.cs-b-tx')
    const body = element?.querySelector('.cs-ip-game')
    if (!reply || !transcript || !body) return undefined

    const measure = () => {
      let height = Math.round(window.innerHeight * (testing ? 0.38 : HEIGHT_SHARE))
      if (testing && view === 'screen') {
        // Leave the toolbar, replies and transcript margins visible. Keep the compact size
        // when a long feedback form would otherwise squeeze the game down to one step.
        const outside = element.offsetHeight - body.offsetHeight
        // The transcript follows the end of the reply, including any rows of suggestions.
        const below = Math.max(0, reply.getBoundingClientRect().bottom - element.getBoundingClientRect().bottom)
        const available = transcript.clientHeight - below - outside - 2 * STAGE_PAD - BAR_HEIGHT - TRANSCRIPT_PADDING
        const compact = Math.min(height, 2 * SCREEN_H)
        height = Math.max(compact, Math.min(available, 4 * SCREEN_H))
      }
      setRoom({ width: element.clientWidth, height, viewport: transcript.clientHeight })
    }
    const stop = watchSize(measure, element, body, reply, transcript)

    window.addEventListener('resize', measure)
    measure()

    return () => {
      stop?.()
      window.removeEventListener('resize', measure)
    }
  }, [testing, view])

  return room
}

function useFullScreen(ref) {
  const [full, setFull] = useState(false)

  useEffect(() => {
    const change = () => setFull(Boolean(ref.current) && document.fullscreenElement === ref.current)

    document.addEventListener('fullscreenchange', change)

    return () => document.removeEventListener('fullscreenchange', change)
  }, [])

  return full
}

export function InlinePlayer({ ctx, game, stored, note, report, build, delivery, onSend, onClose, onFrame }) {
  const surface = `build:${game.id}`
  const owner = useValue(LIVE_PLAYER)
  const live = owner === surface
  const canOpenPlayer = useContext(PlayerRouteConfirmed)

  // Opening it is the user's (or the agent's) explicit "play now": it takes the game from the Emulator
  // page, not from a tab beside the chat, which offers "Bring it here" instead.
  useEffect(() => {
    if (owner === null || owner === 'page') {
      claimLive(surface)
    }
  }, [owner, surface])

  useEffect(() => () => releaseLive(surface), [surface])

  const [reload, setReload] = useState(0)
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const routeConfirmed = canOpenPlayer()
  const requestsAllowed = useContext(PlayerRequestsAllowed) && routeConfirmed
  const { key: target, actionsReady, canUseBackend } = useContext(StudioPlayerTarget)
  const { player, opened } = usePlayerQuery({
    scope: 'build',
    id: game.id,
    reload,
    game,
    queryFn: studioPlayerRequest(game.id, canOpenPlayer),
    enabled: live,
    canRequest: routeConfirmed,
    followBuild: true,
    target
  })

  const rootRef = useRef(null)
  const frameRef = useRef(null)
  const setFrame = useCallback(frame => {
    frameRef.current = frame
    onFrame(frame)
  }, [onFrame])
  const screenRef = useRef(null)
  const frameKey = `${opened}:${player.data?.buildId ?? player.data?.romSha256}`
  // A new frame (rebuilt game, Refresh, or the game coming back from the tab beside the chat) starts over.
  const frameId = live && player.data?.url ? `${frameKey}:${player.data.url}` : null
  const pendingMarks = useRef([])
  useEffect(() => {
    const sameFrame = pendingMarks.current.filter(item => item.frame === frameRef.current)
    pendingMarks.current = requestsAllowed ? [] : sameFrame
    if (requestsAllowed) {
      for (const item of sameFrame) void item.submit()
    }
  }, [frameId, requestsAllowed])

  const [mark, setMark] = useState(null)
  const pin = mark && mark.frame === frameId && live ? mark : null
  const bridge = usePlayerBridge({ ctx, frameKey: frameId, frameRef, scopeRef: rootRef, visible: live && !pin })
  const annotate = useAnnotate(bridge)
  const { aside, guided } = useContext(PlanView)
  const hasChecks = Boolean(report?.checks?.length || report?.untested?.length || report?.tested?.length)
  const [panelOpen, setPanelOpen] = useState(() => !aside && prefs.panel && hasChecks)
  const [keysOpen, setKeysOpen] = useState(true)
  const [sending, setSending] = useState(false)
  const testing = Boolean(player.data?.url && live && panelOpen && !pin && !annotate.active)
  const room = useRoom(rootRef, testing, prefs.view)
  const full = useFullScreen(screenRef)
  const beside = Boolean(aside) && !annotate.active && !panelOpen
  // Reserve both rails before choosing a whole-number scale. Keep the same frame
  // mounted when the rails wrap below it or either one folds.
  const rail = Math.max(MIN_SIDE, Math.min(MAX_SIDE, Math.floor(room.width * 0.2)))
  const left = annotate.active ? 0 : beside ? ASIDE_WIDTH : keysOpen ? rail : 0
  const right = annotate.active ? PANEL_WIDTH : testing ? rail : 0
  const narrow = room.width < left + right + 320 + 2 * STAGE_PAD
  const sessionKey = playtestKey(target, game.id, stored, build?.n, player.data?.buildId ?? player.data?.romSha256)
  const chosenPanel = useRef(prefs.panel)

  useEffect(() => {
    if (chosenPanel.current !== prefs.panel) {
      chosenPanel.current = prefs.panel
      setPanelOpen(prefs.panel)
    }
  }, [prefs.panel])

  useEffect(() => setMark(null), [frameId, sessionKey])

  // While annotating, Esc on the page ends it too (inside the frame the engine handles it).
  useEffect(() => {
    if (!annotate.active) {
      return undefined
    }

    const escape = event => {
      if (event.key === 'Escape' && !event.target?.closest?.('textarea, input')) {
        annotate.cancel()
      }
    }

    window.addEventListener('keydown', escape)

    return () => window.removeEventListener('keydown', escape)
  }, [annotate.active])

  // Each frame loads in the view chosen when it loads; later changes go through commands, so the game
  // keeps running.
  const skins = player.data?.skins ?? []
  const shownFinish = useRef(null)
  const has = id => skins.some(skin => skin.id === id)
  const shown = shownFinish.current?.frame === frameId ? shownFinish.current.id : null
  const finish = has(prefs.finish) ? prefs.finish : (shown ?? player.data?.skin ?? '')
  if (has(finish)) {
    shownFinish.current = { frame: frameId, id: finish }
  }
  const query = useMemo(() => `view=${prefs.view}&color=${finish}`, [frameId])
  const ready = Boolean(player.data?.url) && bridge.frame.ready
  // Only an explicitly empty shelf slot needs a frame. A retained player may still be saving the previous build.
  const current = game.state === 'ready' && game.rom?.sha256 && game.rom.sha256 === player.data?.romSha256
    && playableIdentity(game) === (player.data.buildId ?? player.data.romSha256)
  const playing = live && ready && actionsReady && requestsAllowed && !bridge.frame.paused && !pin && !annotate.active
  // A status read can move the player to another turn. With progress off a newer presentation
  // can arrive from history before the shelf refreshes, without any corresponding tool step.
  const latest = useValue(BUILD_PRESENTED)[game.id]
  const delivered = delivery?.gameId === game.id && delivery.at === game.presentedAt && (!latest || latest.t === delivery.at)
  const candidate = delivered && current && game.imageVersion !== undefined ? game : null
  const image = useGameImage(candidate, playing)
  const onLoad = useTitleScreen({
    ctx, frameKey: frameId, frameRef, snap: bridge.snap, canUseBackend,
    gameId: image && !image.thumb ? candidate.id : null,
    playing
  })
  const sync = () => {
    bridge.send(CMD.VIEW, { view: prefs.view })
    bridge.send(CMD.FINISH, { id: finish })
  }

  useEffect(() => {
    if (ready) {
      sync()
    }
  }, [ready, prefs.view, finish])

  const side = narrow ? 0 : left + right
  const availableHeight = room.viewport - TRANSCRIPT_PADDING - 2 * STAGE_PAD - BAR_HEIGHT
  // Leave room for feedback and approval alongside the first playable review.
  const height = guided && !testing ? Math.min(room.height, availableHeight - 136) : room.height
  const box = full
    ? { width: screen.width, height: screen.height }
    : { width: Math.max(160, room.width - side - 2 * STAGE_PAD), height: Math.max(SCREEN_H, height) }
  const size = playerSize(prefs.view, prefs.scale, box)
  useEffect(() => {
    if (guided && !testing && ready) {
      const chat = rootRef.current?.closest('.cs-b-tx')
      if (chat) chat.scrollTop = chat.scrollHeight
    } else if (beside && !guided) {
      rootRef.current?.scrollIntoView?.({ block: 'end' })
    }
  }, [beside, guided, ready, testing, size.height])

  const actions = {
    onAsk: () => void askAboutMoment({ bridge, game, stored, canUseBackend }),
    onAnnotate: annotate.start,
    onShot: () => bridge.press('screenshot')
  }
  const done = async () => {
    const frame = frameRef.current
    if (!frame) return
    setSending(true)

    try {
      await sendMarks({
        bridge, build: build?.n ?? null, game, notes: annotate.notes, stored, canUseBackend,
        sameFrame: () => frameRef.current === frame,
        defer: submit => pendingMarks.current.push({ frame, submit })
      })
    } finally {
      setSending(false)
    }
  }

  const keys = keysOpen && !annotate.active ? jsx(PcControls, {
    controls: game.card?.controls, bindings: bridge.frame.buttons, frameRef,
    active: ready && !pin && !bridge.frame.paused, onHide: () => setKeysOpen(false)
  }, frameKey) : null
  const controls = beside ? jsxs('div', { className: 'cs-ip-aside', children: [keys, aside] }) : keys

  const feedback = player.data?.url && jsx(PlaytestPanel, {
    bridge, guided, build: build?.n, canUseBackend, ctx, enabled: requestsAllowed && ready, frameRef,
    game, note, onSend, open: panelOpen, ready, report, sessionKey, setOpen: setPanelOpen,
    onPin: capture => setMark({ ...capture, frame: frameId })
  }, sessionKey)

  const bar = annotate.active
    ? jsx(AnnotateBar, { busy: sending, count: annotate.marks.length, onCancel: annotate.cancel, onDone: () => void done(), title: game.title })
    : jsx(ControlBar, {
        ...actions,
        fits: size.fits,
        finish,
        frame: bridge.frame,
        onShowKeys: keysOpen ? null : () => setKeysOpen(true),
        onClose,
        onFull: () => void screenRef.current?.requestFullscreen?.()?.catch?.(() => {}),
        onMore: id => (id === 'restart' ? bridge.press('restart') : bridge.press('record-video')),
        prefs,
        ready,
        setPrefs,
        skins
      })

  const stage = live
    ? jsxs('div', {
        className: pin ? 'cs-ip-stage marking' : 'cs-ip-stage',
        children: [
          jsx(PlayerNotice, { game, onRefresh: () => setReload(value => value + 1), player, refreshing: player.isFetching }),
          // The screen element goes full screen; the game inside it keeps a whole-number size.
          jsx('div', {
            className: 'cs-ip-screen',
            'data-view': prefs.view,
            inert: pin ? true : undefined,
            ref: screenRef,
            children: jsx('div', {
              className: 'cs-ip-fit',
              style: { width: `${size.width}px`, height: `${size.height}px` },
              children: jsx(PlayerStage, { ctx, frameKey, frameRef: setFrame, game, onLoad, player, query, ready, visible: true })
            })
          }),
          pin ? jsx(PinEditor, { capture: pin, cancel: () => setMark(null) }) : null
        ]
      })
    : jsx(PlayerAway, { onBring: () => claimLive(surface), where: 'Playing beside the chat' })

  return jsxs('div', {
    'aria-label': `Play ${game.title}`,
    className: `cs-ip${guided ? ' cs-gd-player' : ''}${narrow ? ' narrow' : ''}${testing ? ' testing' : ''}`,
    ref: rootRef,
    children: [
      annotate.active ? bar : null,
      jsxs('div', {
        className: 'cs-ip-body',
        style: {
          '--cs-ip-rail': `${rail}px`,
          '--cs-ip-height': `${size.height}px`,
          '--cs-ip-below': `${Math.max(180, availableHeight - size.height)}px`
        },
        children: [
          controls,
          jsxs('div', { className: 'cs-ip-game', children: [stage, pin || annotate.active ? null : bar] }),
          annotate.active ? jsx(AnnotatePanel, { annotate, layout: narrow ? 'tabs' : 'side' }) : null,
          jsx('div', { className: 'cs-ip-feedback', hidden: Boolean(pin || annotate.active || !live || !feedback), children: feedback })
        ]
      })
    ]
  })
}
