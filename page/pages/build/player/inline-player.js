import { jsx, jsxs, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useValue } from '#sdk'
import { enterFullscreen } from '#shared/player/fullscreen.js'
import { callStudioOnly, PlayerRouteConfirmed, studioPlayerRequest } from '#core/backend.js'
import { RPC_PLAYER } from '#core/rpc.js'
import { useGameImage } from '#areas/games/index.js'
import { BUILD_PRESENTED, BUILD_PREVIEW, playableIdentity, PlayerAway, PlayerNotice, PlayerRequestsAllowed, PlayerStage, StudioPlayerTarget, usePlayerPrefs, usePlayerQuery, useTitleScreen } from '#areas/player/index.js'
import { usePlayerBridge } from '#shared/player/bridge.js'
import { claimLive, LIVE_PLAYER, releaseLive } from '#shared/player/live.js'
import { CMD, SCREEN_H } from '#shared/player/protocol.js'
import { AnnotateBar, AnnotatePanel } from './annotate-panel.js'
import { sendMarks, useAnnotate } from './annotate.js'
import { ControlBar } from './control-bar.js'
import { playtestRecord } from './playtest-records.js'
import { levelReport, playtestChecks, playtestKey } from './use-playtest.js'
import { PlaytestPanel } from './playtest-panel.jsx'
import { Pin, PinEditor } from './pin-editor.jsx'
import { PcControls } from './pc-controls.jsx'
import { askAboutMoment } from './report-flow.js'
import { playerSize } from '#shared/player/scale.js'
import { PlanView } from '#pages/build/plan/plan-view.js'

function usePopupSize(view, scale, panel, full) {
  const measure = () => ({ width: window.innerWidth - 40, height: window.innerHeight - 40 })
  const [room, setRoom] = useState(measure)
  useLayoutEffect(() => {
    const resize = () => setRoom(measure())
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Leave room for the toolbar, key strip and stage margins. Fit the screen
  // independently of the length of the current question or list of checks.
  const rail = panel ? Math.min(400, Math.max(300, Math.round(room.width * 0.32))) : 0
  const narrow = panel && room.width < rail + 380
  const width = room.width - (narrow ? 0 : rail)
  const box = full ? { width: screen.width, height: screen.height } : {
    width: Math.max(160, width - 28),
    height: Math.max(narrow ? SCREEN_H * 2 : SCREEN_H, room.height - 168 - (narrow ? 240 : 0))
  }
  const size = playerSize(view, scale, box)
  const stage = Math.min(width, Math.max(560, size.width + 64))
  return { size, narrow, rail, width: stage + (narrow ? 0 : rail) }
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

  // Opening it is the user's explicit "play now": it takes the game from the Emulator
  // page, not from a tab beside the chat, which offers "Bring it here" instead.
  useEffect(() => {
    if (owner === null || owner === 'page') {
      claimLive(surface)
    }
  }, [owner, surface])

  useEffect(() => () => releaseLive(surface), [surface])

  // Pin each attempt to its opening. New notices can update the next retry without replacing a live frame.
  const [{ reload, previewAt }, setAttempt] = useState(() => ({ reload: 0, previewAt: game.previewAt }))
  const refresh = () => setAttempt({ reload: reload + 1, previewAt: game.previewAt })
  const [prefs, setPrefs] = usePlayerPrefs(ctx)
  const routeConfirmed = canOpenPlayer()
  const requestsAllowed = useContext(PlayerRequestsAllowed) && routeConfirmed
  const { key: target, actionsReady, canUseBackend } = useContext(StudioPlayerTarget)
  const explicit = useMemo(() => previewAt ? { previewAt, sessionId: stored } : null, [previewAt, stored])
  const { player, opened, retryFrame } = usePlayerQuery({
    scope: 'build',
    id: game.id,
    reload,
    game,
    queryFn: studioPlayerRequest(game.id, canOpenPlayer, explicit),
    preview: explicit,
    enabled: live,
    canRequest: routeConfirmed,
    followBuild: !explicit,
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

  const [pinned, setPinned] = useState(null)
  const [mark, setMark] = useState(null)
  const pin = mark && mark.frame === frameId && live ? mark : null
  const bridge = usePlayerBridge({ ctx, gameId: game?.id, frameKey: frameId, frameRef, scopeRef: rootRef, visible: live && !pin && !pinned })
  const annotate = useAnnotate(bridge)
  const { aside, guided, session } = useContext(PlanView)
  if (guided) {
    report = levelReport(session.cards.level) ?? report
    if (build?.n) note = 'Build ' + String(build.n).padStart(2, '0')
  }
  const record = playtestRecord(ctx, game, build, stored, player.data)
  const { items, pending } = playtestChecks(ctx, record, report)
  const hasChecks = pending.length > 0
  const [panelOpen, setPanelOpen] = useState(() => !aside && prefs.panel && hasChecks)
  const [sending, setSending] = useState(false)
  const testing = Boolean(player.data?.url && live && panelOpen && !pin && !annotate.active)
  const full = useFullScreen(screenRef)
  const beside = Boolean(aside) && !annotate.active && !panelOpen
  const portable = Boolean(player.data?.player)
  const { size, narrow, rail, width } = usePopupSize(portable ? 'screen' : prefs.view, prefs.scale, testing || beside || annotate.active, full)
  const sessionKey = playtestKey(target, game.id, stored, build?.n, record.identity)
  const chosenPanel = useRef(prefs.panel)

  useEffect(() => {
    if (chosenPanel.current !== prefs.panel) {
      chosenPanel.current = prefs.panel
      setPanelOpen(hasChecks && prefs.panel)
    }
  }, [hasChecks, prefs.panel])

  useEffect(() => setMark(null), [frameId, sessionKey])

  // The native top layer escapes the scrolling, masked conversation and keeps
  // keyboard focus inside the player. Cancel must wait for the battery save.
  useLayoutEffect(() => {
    const dialog = rootRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    rootRef.current?.querySelector('.cs-ip-game')?.focus({ preventScroll: true })
  }, [frameId])

  const cancel = event => {
    event.preventDefault()
    if (screenRef.current && document.fullscreenElement === screenRef.current) {
      void document.exitFullscreen().catch(() => {})
      return
    }
    if (sending || full) return
    if (pin) setMark(null)
    else if (annotate.active) annotate.cancel()
    else onClose()
  }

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
  const current = !explicit && game.state === 'ready' && game.rom?.sha256 && game.rom.sha256 === player.data?.romSha256
    && playableIdentity(game) === (player.data.buildId ?? player.data.romSha256)
  const playing = live && ready && actionsReady && requestsAllowed && !bridge.frame.paused && !pin && !annotate.active
  // A status read can move the player to another turn. With progress off a newer presentation
  // can arrive from history before the shelf refreshes, without any corresponding tool step.
  const latest = useValue(BUILD_PRESENTED)[game.id]
  const preview = useValue(BUILD_PREVIEW)[game.id]
  // A new preview can attach to a matching running game. Only the frame it opened may recover a saved moment.
  const attached = useRef(null)
  const previewPin = player.data?.previewPin
  const eligible = player.data?.previewEligible
  useEffect(() => {
    if ((!preview && (!eligible || explicit)) || !ready || !live || !requestsAllowed || !canUseBackend()) return
    const frame = frameRef.current
    let active = true
    const params = { id: game.id, desktopPreview: true }
    if (explicit) Object.assign(params, { ...explicit, previewAt: preview.openedAt, previewPin })
    void callStudioOnly(RPC_PLAYER, params, 5000).then(answer => {
      if (active && frame === frameRef.current && answer?.ok && answer.desktopPreview && canUseBackend()) {
        const recover = explicit && explicit.previewAt === preview.openedAt && attached.current !== frame
        attached.current = frame
        bridge.send(CMD.PREVIEW, { binding: recover ? { ...answer.desktopPreview, recover: true } : answer.desktopPreview })
      }
    }).catch(() => {}) // The preview may have closed. Keep the live game and its save intact.
    return () => { active = false }
  }, [game.id, frameId, preview, explicit, previewPin, eligible, ready, live, requestsAllowed, canUseBackend, bridge.send])
  const delivered = delivery?.gameId === game.id && delivery.at === game.presentedAt && (!latest || latest.t === delivery.at)
  const candidate = delivered && current && game.imageVersion !== undefined ? game : null
  const image = useGameImage(game, playing)
  const onLoad = useTitleScreen({
    ctx, frameKey: frameId, frameRef, snap: bridge.snap, canUseBackend,
    gameId: candidate && image && !image.thumb ? candidate.id : null,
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

  const handoff = async action => {
    const frame = frameRef.current
    if (!frame || sending) return
    setSending(true)
    try {
      await action({
        bridge, game, stored: stored ?? '', canUseBackend,
        sameFrame: () => frameRef.current === frame,
        defer: submit => pendingMarks.current.push({ frame, submit })
      })
    } finally {
      setSending(false)
    }
  }
  const actions = {
    onAsk: () => void handoff(askAboutMoment),
    onAnnotate: annotate.start,
    onShot: () => bridge.press('screenshot')
  }
  const done = () => handoff(options => sendMarks({ ...options, build: build?.n ?? null, notes: annotate.notes }))

  const controls = game.card?.controls ?? (guided ? Object.fromEntries((session.cards.brief?.controls ?? []).map(c => [c.button, c.action])) : null)
  const keys = !annotate.active ? jsx(PcControls, {
    controls, bindings: bridge.frame.buttons, frameRef,
    active: ready && !pin && !pinned && !bridge.frame.paused
  }, frameKey) : null

  const feedback = player.data?.url && jsx(PlaytestPanel, {
    bridge, guided, onPinned: setPinned, build: build?.n, canUseBackend, ctx, enabled: requestsAllowed && ready, frameRef,
    game, onSend, open: panelOpen, ready, record, items, pending, sessionKey, setOpen: setPanelOpen,
    onPin: capture => setMark({ ...capture, frame: frameId })
  }, sessionKey)

  const bar = annotate.active
    ? jsx(AnnotateBar, { busy: sending, count: annotate.marks.length, onCancel: annotate.cancel, onDone: () => void done(), title: game.title })
    : jsx(ControlBar, {
        ...actions,
        portable,
        sending,
        game,
        image,
        note,
        guided,
        modes: live && hasChecks && !pin,
        panelOpen,
        setPanelOpen,
        hasList: items.length > 0,
        fits: size.fits,
        finish,
        frame: bridge.frame,
        onClose,
        onFull: () => void enterFullscreen(screenRef.current),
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
          jsx(PlayerNotice, { game, onRefresh: refresh, player, refreshing: player.isFetching }),
          // The screen element goes full screen; the game inside it keeps a whole-number size.
          jsx('div', {
            className: 'cs-ip-screen',
            'data-view': prefs.view,
            inert: pin ? true : undefined,
            ref: screenRef,
            tabIndex: -1,
            children: jsx('div', {
              className: 'cs-ip-fit',
              style: { width: `${size.width}px`, height: `${size.height}px` },
              children: [
                jsx(PlayerStage, { ctx, frameKey: frameId, frameRef: setFrame, game, onLoad, player, query, ready, retryFrame, visible: true }, 'game'),
                guided && pinned && testing ? jsxs('div', {
                  className: 'cs-pt-frozen',
                  children: [jsx('img', { src: pinned.image, alt: 'Pinned frame' }), jsx(Pin, { point: pinned.pin })]
                }, 'pinned') : null
              ]
            })
          }),
          pin ? jsx(PinEditor, { capture: pin, cancel: () => setMark(null) }) : null
        ]
      })
    : jsx(PlayerAway, { onBring: () => claimLive(surface), where: 'Playing beside the chat' })

  return jsxs('dialog', {
    onCancel: cancel,
    // Desktop can consume Escape before the browser dispatches a dialog cancel.
    onKeyDown: event => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.nativeEvent.isComposing) return
      event.stopPropagation()
      cancel(event)
    },
    style: { width: `${width}px`, '--cs-ip-rail': `${rail}px` },
    'aria-label': `Play ${game.title}`,
    className: `cs-ip${narrow ? ' narrow' : ''}${testing ? ' testing' : ''}`,
    ref: rootRef,
    children: [
      pin ? null : bar,
      jsxs('div', {
        className: 'cs-ip-body',
        children: [
          jsxs('div', { className: 'cs-ip-game', tabIndex: -1, children: [stage, keys] }),
          beside ? jsx('div', { className: 'cs-ip-aside', children: aside }) : null,
          annotate.active ? jsx(AnnotatePanel, { annotate, layout: narrow ? 'tabs' : 'side' }) : null,
          jsx('div', { className: 'cs-ip-feedback', hidden: Boolean(pin || annotate.active || !live), children: feedback })
        ]
      })
    ]
  })
}
