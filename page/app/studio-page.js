import {
  jsx,
  jsxs,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useQueryClient,
  useRef,
  useState,
  useValue
} from '#sdk'
import { remember, stored } from '#shared/storage.js'
import { claimLive } from '#shared/player/live.js'
import { Footer } from '#shared/ui/page.js'
import { Working } from '#shared/ui/working.js'
import { usePageArtState } from '#core/art.js'
import { PlayerRouteConfirmed, useBackend } from '#core/backend.js'
import { BackgroundLayer } from './background-layer.js'
import { lendGo } from '#core/chat-insert.js'
import { FeatureFlags } from '#core/feature-flags.js'
import { flagsOn } from './flags.js'
import { ID, LEGACY_ROUTE, ROUTE } from '#core/ids.js'
import { StudioNav } from './nav.js'
import { NotRunning } from './not-running.js'
import { useDraftCatalogVisit } from '#areas/models/index.js'
import { OptionsMenu } from './options/menu/options-menu.js'
import { PageView } from './page-view.js'
import {
  createBuildPlayerVisit,
  PlayerAway,
  PlayerRequestsAllowed,
  PlayerStage,
  StudioPlayerTarget,
  usePlayerContinuity,
  useStudioEmulator
} from '#areas/player/index.js'
import { pageById, visiblePages } from './registry.js'
import { ResetRun } from './reset/reset-run.js'
import { useReset } from './reset/use-reset.js'
import { activeVisit, currentRouting, setAmbientStudio } from '#core/routing.js'
import {
  canDraft,
  computeSteps,
  FirstRunScreen,
  InstallStatus,
  RepairBanner,
  SetupDemo,
  useDeviceSetup,
  useFirstRun,
  useInstall,
  useInstallVerification
} from '#areas/setup/index.js'
import { refreshStudio } from './studio-refresh.js'
import { workspaceKey } from '#core/workspace.js'
import { hasDeferredStyles, PageStyle } from '#core/page-style.js'
import { UpdateDialog, usePluginUpdate } from '#areas/update/index.js'

function pageVisit(page, visit, workspace, selection = null) {
  const build = page === 'build'
  return {
    page, visit, workspace,
    buildSelection: build ? selection : null,
    buildPending: [],
    buildPlayer: build ? createBuildPlayerVisit() : null
  }
}

export function StudioPage({ ctx }) {
  // Once mounted, leave the reload-safe address in place, including for old links.
  useLayoutEffect(() => {
    if (window.location.hash === '#' + LEGACY_ROUTE) window.location.replace('#' + ROUTE)
  }, [])

  const [polling, setPolling] = useState({ fast: true, pollDoctor: false })
  const flow = useFirstRun(ctx)
  const workspace = flow.workspace
  const modelVisit = useDraftCatalogVisit(workspace, flow.awaiting)
  const buildCtx = useMemo(() => ({ ...ctx, workspace, modelVisit }), [ctx, workspace, modelVisit])
  const backendState = useBackend({ ...polling, returning: flow.returning, awaiting: flow.awaiting,
    enabled: (flow.state === 'ready' && !flow.awaiting) || !!flow.buildReady, checkTools: !flow.buildReady })

  return jsx(PlayerRequestsAllowed.Provider, {
    value: backendState.backend === 'ok',
    children: jsx(PlayerRouteConfirmed.Provider, { value: backendState.canOpenPlayer, children: jsx(StudioContents, { ctx, buildCtx, backendState, setPolling, flow }) })
  })
}

function StudioContents({ ctx, buildCtx, backendState, setPolling, flow }) {
  const queryClient = useQueryClient()
  // Build's selection and player survive a backend outage that unmounts the page.
  const [navigation, setNavigation] = useState(() => {
    const page = stored(ctx, 'page', 'build')

    return pageVisit(pageById(page) ? page : 'build', 0, buildCtx.workspace)
  })
  const requestedPage = navigation.page
  const { backend, canOpenPlayer, doctor, gateway, isCurrentGateway, status, statusKey } = backendState
  const refreshing = status.isFetching || doctor.isFetching

  const running = backend === 'ok'
  const steps = computeSteps({ backend, doctor, status })
  const routing = currentRouting()
  const viaProfile = running ? (status.data.via_profile ?? null) : null
  const isAmbientStudio = running ? (!viaProfile && Boolean(status.data.profile?.is_studio)) : null
  // The app itself is on the hermretro profile: Build chats and prompts use its own connection.
  // Only an answer changes it: one failed poll must not swap a running Build chat for the repair panel.
  useLayoutEffect(() => {
    if (isAmbientStudio !== null) {
      setAmbientStudio(routing, isAmbientStudio)
    }
  }, [routing, isAmbientStudio])
  // The flags come from the last answer fetched: one replayed from another chat's cache while it refetches may be old.
  const fetchedFlags = useRef(null)
  if (fetchedFlags.current === null || (status.data && !status.isFetching)) {
    fetchedFlags.current = flagsOn(status.data)
  }
  const pages = visiblePages(fetchedFlags.current)
  const currentPage = pages.find(item => item.id === requestedPage) ?? pages[0]
  const page = currentPage.id
  // A flag can hide the remembered page on startup, or the current one while it is open.
  // Give Build its player and selection together, including on the very first fallback render.
  const active = useMemo(() => page === requestedPage && navigation.workspace === buildCtx.workspace
    ? navigation : pageVisit(page, navigation.visit + 1, buildCtx.workspace), [page, requestedPage, navigation, buildCtx.workspace])
  useLayoutEffect(() => {
    if (running && active !== navigation) {
      setNavigation(current => current === navigation ? active : current)
    }
  }, [running, active, navigation])
  const { buildSelection, buildPending, buildPlayer, visit } = active
  // Late asynchronous actions from a previous visit must not change the new selection.
  const changeBuildVisit = useCallback(change => {
    setNavigation(current => (current.page === 'build' && current.visit === visit ? change(current) : current))
  }, [visit])
  const selectBuild = useCallback(selection => {
    changeBuildVisit(current => (current.buildSelection === selection ? current : { ...current, buildSelection: selection }))
  }, [changeBuildVisit])
  const changeBuildPending = useCallback(change => {
    changeBuildVisit(current => ({ ...current, buildPending: change(current.buildPending) }))
  }, [changeBuildVisit])
  const hardwareOn = Boolean(status.data?.hardware_enabled)

  // Initial answers have arrived; only changes after this are worth announcing.
  const settled = running && (Boolean(doctor.data || doctor.verified) || doctor.isError)
  const [demoSession, setDemoSession] = useState(null)
  const draftFocus = useRef(null)
  const demo = !!demoSession && demoSession.session === flow.data?.session && demoSession.installation === flow.data.installation &&
    demoSession.owner === flow.binding?.owner && demoSession.revision === flow.binding.revision
  const picking = flow.state === 'installing' && flow.data?.provider_decision === 'pending'
  const canPlay = !!flow.binding && !!flow.data.session && (picking || (flow.state === 'profile' && flow.data.prepare_tools))
  const openDemo = () => setDemoSession({
    session: flow.data.session, installation: flow.data.installation,
    owner: flow.binding.owner, revision: flow.binding.revision
  })
  // Keep the demo running through both verification steps until the user leaves it.
  const preparing = (demo && canPlay) || (canDraft(flow.data) && (!flow.buildReady || demo)) || (demo && flow.data.state === 'ready' && flow.data.studio_route) ||
    (flow.arrived && backend === 'checking')
  useEffect(() => {
    if (demoSession && (!demo || !preparing)) setDemoSession(null)
  }, [demoSession, demo, preparing])
  const gated = preparing || (flow.state !== 'ready' && !flow.buildReady && !flow.reconciling)
  const earlyPage = demo ? 'emulator' : 'build'

  const toolchainStep = steps.find(step => step.id === 'toolchain')
  const wantInstall = running && toolchainStep?.state === 'todo'
  const studioActive = flow.state === 'ready' && running
  const install = useInstall({ ctx, enabled: studioActive, polling: studioActive && wantInstall })
  const pluginUpdate = usePluginUpdate({
    ctx,
    installing: install.starting || install.busy,
    installError: install.updateBlock,
    confirmInstallIdle: install.confirmIdle,
    running: studioActive,
    status
  })
  const { art, pending: artPending, settled: artDone } = usePageArtState(running || canPlay || Boolean(canDraft(flow.data)))
  const artSettled = useRef(false)
  if (artDone) artSettled.current = true
  useInstallVerification({ doctor, install, setPolling, studioActive, toolchainStep })

  const goRef = useRef(null)
  goRef.current = (id, selection = null) => {
    if (!pages.some(item => item.id === id)) {
      return // hidden by its flag: stay where we are
    }

    const visitPage = () => {
      setNavigation(current => (id === current.page && selection === null
        ? current
        : pageVisit(id, current.visit + 1, buildCtx.workspace, selection)))

      remember(ctx, 'page', id)
    }

    // A new visit removes the Build player: after its save.
    if (buildPlayer && (id !== requestedPage || selection !== null)) {
      buildPlayer.leave(visitPage)
    } else {
      visitPage()
    }
  }
  const go = useCallback((id, selection = null) => goRef.current(id, selection), [])
  useEffect(() => lendGo(go), [go])

  // Both verification steps can land on Build. Respect later game selections across visits.
  const landed = useRef(null)
  useLayoutEffect(() => {
    if (!flow.arrived) return
    const key = 'buildHandoff:' + flow.data.installation
    const session = flow.data.session
    if (landed.current === key + session || stored(ctx, key) === session) return
    landed.current = key + session
    remember(ctx, workspaceKey(buildCtx, 'buildSelected'), 'new')
    remember(ctx, key, session)
    goRef.current('build', 'new')
  }, [ctx, flow.arrived, flow.data?.installation, flow.data?.session])

  const refresh = () => refreshStudio(queryClient, status, isCurrentGateway)
  const gamesChanged = useCallback(() => void queryClient.invalidateQueries({ queryKey: [ID, 'games'] }), [queryClient])

  const continuity = usePlayerContinuity({ backend, canOpenPlayer, status, statusKey, page, buildPlayer })
  const { pageLive, frameRef, readMetadata, retainingBuild, actionsReady, canUseBackend, canHandoff, canMovePlayer } = continuity
  const [optionsOpen, setOptionsOpen] = useState(false)
  const leaveOptions = useCallback(id => {
    setOptionsOpen(false)
    go(id)
  }, [go])
  const optionsFor = String(useValue(activeVisit).id)
  const showingOptions = !gated && optionsOpen
  const reset = useReset(ctx)
  const deviceSetup = useDeviceSetup(ctx, { options: true, softwareOnly: true, visible: showingOptions })
  const emulator = useStudioEmulator({
    ...continuity,
    returning: flow.returning,
    canOpenPlayer,
    ctx,
    gated,
    go: leaveOptions,
    isCurrentGateway,
    optionsOpen,
    page,
    running
  })
  const retainingPage = retainingBuild || (!running && emulator.playerVisible)

  const shell = {
    ambientStudio: Boolean(isAmbientStudio),
    draftFocus,
    preparing: preparing ? flow.data : null,
    setupModel: flow.setupModel,
    ctx: preparing || page === 'build' || page === 'games' ? buildCtx : ctx,
    page,
    optionsOpen: showingOptions,
    go,
    refresh,
    refreshing,
    backend,
    doctor,
    gateway,
    status,
    viaProfile,
    install,
    pluginUpdate,
    hardwareOn,
    buildSelection,
    buildPending,
    buildPlayer,
    retainingBuild,
    changeBuildPending,
    selectBuild,
    games: emulator.shelf,
    gameList: emulator.gameList,
    libraryError: emulator.libraryError,
    gamesChanged,
    play: emulator.play,
    // the one player, kept by the shell so it survives page switches (the Emulator page shows it)
    player: {
      game: emulator.game,
      gameError: emulator.gameError,
      query: emulator.player,
      focused: emulator.bridge.focused,
      rebuilt: emulator.rebuilt,
      capturesOpen: emulator.capturesOpen,
      ask: emulator.ask,
      fullScreen: () => void emulator.stageRef.current?.requestFullscreen?.()?.catch?.(() => {}),
      later: () => emulator.setDismissed(emulator.currentBuild),
      reload: () => emulator.setEmu(current => ({ id: emulator.game.id, reload: current.reload + 1 })),
      refresh: () => {
        refresh()
        emulator.setEmu(current => ({ id: current.id, reload: current.reload + 1 }))
      },
      toggleCaptures: () => emulator.setCapturesOpen(open => !open)
    }
  }

  const showPage = !gated && (running || retainingPage)
  const playerTargetValue = useMemo(() => ({ key: continuity.playerTarget, actionsReady, canUseBackend }), [continuity.playerTarget, actionsReady, canUseBackend])
  const statusPanel = running ? null : jsx(NotRunning, { backend, gateway, onRefresh: refresh, refreshing, status }, 'off')
  const waitingArt = !hasDeferredStyles() && !artSettled.current && artPending && (showPage || preparing)
  const body = waitingArt
    ? jsx(Working, { quiet: true }, 'art-wait')
    : showPage
      ? jsx(StudioPlayerTarget.Provider, {
          value: playerTargetValue,
          children: jsx(PageView, { page: currentPage, shell }, page === 'build' ? page + buildCtx.workspace : page)
        }, 'page')
      : preparing ? demo
        ? jsx(SetupDemo, { flow, ctx }, flow.data.session)
        : jsx(PageView, { page: pageById('build'), shell }, 'draft')
      : gated ? null : statusPanel

  const pad = preparing ? (demo ? 'flush' : 'build') : gated ? 'cs-fr-pad' : showPage ? (currentPage.pad ?? null) : null
  // After onboarding a broken game step is a banner, not the onboarding again.
  const broken = studioActive && settled && !gated ? steps.find(step => !step.complete) : null
  // The player stays mounted (hidden and paused) while another page is shown, so the game is not reloaded.
  // Beside the chat instead: the Emulator page says so; other pages drop the hidden frame.
  const playerOver = showPage && currentPage.OverPlayer ? jsx(currentPage.OverPlayer, { shell }, 'over') : null
  const stage =
    emulator.showPlayerStage || emulator.frameKey
      ? pageLive
        ? jsx(PlayerStage, { ctx, frameKey: emulator.frameKey, frameRef, game: emulator.game, gameError: emulator.gameError, onLoad: emulator.onFrameLoad, player: emulator.player, ready: emulator.bridge.frame.ready, stageRef: emulator.stageRef, visible: emulator.playerVisible, over: playerOver }, 'player')
        : emulator.onEmulator
          ? jsx(PlayerAway, { onBring: () => claimLive('page'), over: playerOver, stageRef: emulator.stageRef, where: 'Playing beside the chat' }, 'player')
          : null
      : null

  const contents = jsx('div', {
    className: `h-full cs-studio-scroll${showingOptions ? ' cs-opt-lock' : ''}`,
    style: { height: '100%', containerType: 'size' },
    children: jsxs('div', {
      className: 'cs-page',
      'data-page': preparing ? earlyPage : page,
      inert: flow.reconciling || flow.awaiting || undefined,
      style: {
        visibility: flow.reconciling ? 'hidden' : undefined,
        '--cs-hermes': art?.hermes ? `url("${art.hermes}")` : undefined,
        '--cs-hermes-bg': art?.hermes ? 'var(--ui-accent)' : undefined,
        '--cs-cart': art ? `url("${art.cart}")` : undefined
      },
      children: [
        jsx(PageStyle, {}, 'style'),
        !gated && jsx(UpdateDialog, { update: pluginUpdate }, 'update-dialog'),
        jsx(ResetRun, { reset }, 'reset-run'),
        preparing ? jsx(StudioNav, {
          pages: pages.filter(item => ['build', 'games', 'emulator'].includes(item.id)).map(item =>
            item.id === 'emulator' ? { ...item, label: 'Play demo' } :
            canPlay && item.id === 'build' ? { ...item, label: 'Back to setup' } : item),
          nav: { page: earlyPage },
          progress: jsx(InstallStatus, { flow, onBuild: demo ? () => setDemoSession(null) : null }, flow.data.operation),
          onGo: id => id === 'emulator' ? openDemo() : setDemoSession(null)
        }, 'early-nav') : gated ? null : jsx(
              StudioNav,
              {
                nav: { page, playing: Boolean(stage && emulator.game && emulator.player.data?.url) },
                onGo: leaveOptions,
                onRefresh: refresh,
                progress: flow.buildReady ? jsx(InstallStatus, { flow }, flow.data.operation) : null,
                options: {
                  toggle: () => {
                    if (!optionsOpen && doctor.verified) void doctor.refetch()
                    setOptionsOpen(open => !open)
                  },
                  menu: optionsOpen ? jsx(OptionsMenu, { ctx: buildCtx, onClose: () => setOptionsOpen(false), studio: { games: emulator.gameList, read: readMetadata, ready: actionsReady, scope: continuity.metadataScope, status: status.data, statusKey, reset, deviceSetup } }, optionsFor) : null
                },
                pages,
                update: pluginUpdate,
                viaProfile
              },
              'nav'
            ),
        jsxs(
          'div',
          {
            className: pad ? `cs-pad ${pad}` : 'cs-pad',
            inert: showingOptions || undefined,
            children: [
              jsx(BackgroundLayer, { ctx }, 'background'),
              broken ? jsx(RepairBanner, { step: broken }, 'repair') : null,
              gated && (!preparing || canPlay) && jsx(FirstRunScreen, {
                flow, ctx: buildCtx, onDemo: canPlay ? openDemo : null, hidden: demo
              }, 'first-run'),
              body,
              gated || waitingArt ? null : stage,
              !(gated || waitingArt) && pad && canHandoff && emulator.selected && currentPage.BelowPlayer ? jsx(currentPage.BelowPlayer, { shell, canMovePlayer }, 'side') : null,
              !gated && retainingPage ? statusPanel : null,
              pad || waitingArt ? null : jsx(Footer, { ctx }, 'foot')
            ]
          },
          'pad'
        )
      ]
    })
  })
  // Setup can render a draft before the normal status query runs.
  return jsx(FeatureFlags.Provider, { value: gated ? flagsOn(flow.data) : fetchedFlags.current, children: contents })
}
