import {
  Button,
  Codicon,
  jsx,
  jsxs,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from '#sdk'
import { applyBuildPick, cancelBuildPick, hasFastMode, modelChoice, pickBuildModel } from '#pages/build/chat/model-pick.js'
import { AGENT } from '#core/ids.js'
import {
  connectProvider,
  effortLabel,
  effortReady,
  ModelBrowser,
  modelName,
  providerMark,
  ProviderMark,
  providerMarks,
  sessionProvider,
  signedInProviders,
  useModelBrowse,
  useModelOptions,
  useModelStars
} from '#areas/models/index.js'
import { useDismiss } from '#shared/ui/pop.js'
import { watchSize } from '#shared/ui/watch-size.js'
import { EffortColumn, SpeedBar } from './model-settings.js'
import { later } from './later.js'

// The panel's width, the width under which it narrows its Effort column and shortens its words, and the one under
// which three columns no longer fit, so Effort moves under the models.
const PANEL = 560
const NARROW = 500
const TINY = 440

function panelArea(node) {
  let start = 0
  let end = window.innerWidth || 1200
  let clip = null

  for (let parent = node.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
    const rect = parent.getBoundingClientRect()

    if (rect.width > 0 && getComputedStyle(parent).overflowX !== 'visible') {
      start = Math.max(start, rect.left)
      end = Math.min(end, rect.right)
      clip = parent

      break
    }
  }

  return { start, end, clip }
}

/** `pending` is a change not yet confirmed by Hermes (held for the turn's end, or on its way): the panel shows it, so
 *  every next choice (Fast, an arrow key) is judged against the model and effort it will run on. `waiting` says it is
 *  held until the turn ends. */
function ModelPicker({ ctx, value, pending = null, waiting = false, confirm = null, options, onPick, onEffort, onFast, onConfirm, onCancelConfirm, disabled = false, effortLocked = false, up = true, draft = false, manage, allowDefault }) {
  const [open, setOpen] = useState(false)
  const [stars, toggleStar] = useModelStars(ctx)
  const box = useRef(null)
  const chip = useRef(null)
  const search = useRef(null)
  const data = options?.data
  const providers = useMemo(() => signedInProviders(data), [data])
  const fallback = draft ? null : data // The draft value is also used to create the session.
  const shown = { model: pending?.model ?? value?.model ?? fallback?.model ?? null, provider: pending?.provider ?? value?.provider ?? fallback?.provider ?? null, effort: pending?.effort ?? value?.effort ?? '', fast: pending?.fast ?? value?.fast ?? false }
  const marks = useMemo(() => providerMarks(providers), [providers])
  const current = sessionProvider(providers, shown.provider)
  const slug = current?.slug ?? shown.provider
  const listed = shown.provider && Array.isArray(data?.providers) ? sessionProvider(data.providers, shown.provider) : null
  const warning = !shown.provider || !Array.isArray(data?.providers) ? null
    : listed?.authenticated === false ? shown.provider + ' is signed out'
    : !listed ? 'Provider unavailable'
    : !current || (shown.model && !current.models.includes(shown.model) && !current.partial) ? 'Model unavailable' : null
  const unavailable = draft && !options?.isError && !options?.isPending && !shown.model && providers.length > 0
  const caps = current?.capabilities?.[shown.model] ?? null
  const browse = useModelBrowse(providers, stars, current?.slug)
  // Standard / Fast only on the tab of the model in use (not another provider's, Starred or a search), and only when
  // that model has fast mode: browsing away keeps the conversation's speed, shown by the bolt on the button.
  const speed = !browse.needle && browse.activeTab === slug && hasFastMode(slug, caps)
  const name = shown.model ? modelName(shown.model).name : 'Default model'
  // The panel opens from the button and stays inside the window and the box that scrolls it: where there is too
  // little room it moves left and narrows.
  const [place, setPlace] = useState(null)
  const narrow = Boolean(place && place.width < NARROW)
  const tiny = Boolean(place && place.width < TINY)

  // Placed when it opens, and again whenever the window or the box that clips it changes size while it is open.
  useLayoutEffect(() => {
    if (!open || !box.current?.getBoundingClientRect) {
      setPlace(null)

      return undefined
    }

    const measure = () => {
      if (!box.current) {
        return null
      }

      const anchor = box.current.getBoundingClientRect()
      const left = anchor.left
      const { start, end, clip } = panelArea(box.current)
      const width = Math.min(PANEL, end - start - 24)
      const shift = Math.max(start + 12 - left, Math.min(0, end - 12 - left - width))

      // During setup the composer sits in the middle of the studio. Fit the menu
      // between the sticky navigation and the bottom of the host panel.
      let above = up === true, maxHeight
      if (up === 'auto') {
        const viewport = box.current.closest('.cs-studio-scroll')
        const top = viewport?.querySelector('.cs-top')?.getBoundingClientRect().bottom ?? 0
        const bottom = viewport?.getBoundingClientRect().bottom ?? window.innerHeight
        const before = anchor.top - top
        const after = bottom - anchor.bottom
        above = before > after
        maxHeight = Math.max(120, Math.floor(Math.max(before, after)) - 20)
      }
      setPlace(last => last && last.left === shift && last.width === width && last.above === above && last.maxHeight === maxHeight
        ? last : { left: shift, width, above, maxHeight })

      return clip
    }
    const clip = measure()
    const stop = clip ? watchSize(measure, clip) : null

    window.addEventListener('resize', measure)

    return () => {
      stop?.()
      window.removeEventListener('resize', measure)
    }
  }, [open, up])

  const close = () => {
    setOpen(false)
    chip.current?.focus({ preventScroll: true })
  }
  useDismiss(open, box, () => setOpen(false), { capture: false, stopEscape: true, preventEscape: true, onEscape: close })

  useEffect(() => {
    if (!open) {
      return undefined
    }

    browse.openTab(null)

    later(() => search.current?.focus?.())

    return undefined
  }, [open])

  useEffect(() => {
    if (confirm) {
      setOpen(true)
    }
  }, [confirm?.message])

  const choose = row => {
    close()

    if (!disabled && (draft || row.model !== shown.model || row.provider !== slug)) {
      // Leaving fast mode on would carry Hermes's priority tier to a model without the switch (Anthropic and
      // xAI read it as their own fast mode), so a model without it goes back to standard. That covers a Fast
      // still on its way (`shown` includes `pending`), which the model pick would otherwise inherit.
      onPick(modelChoice(shown.fast, row), row)
    }
  }
  const connect = manage ? () => { close(); manage() } : connectProvider(close)
  return jsxs('div', {
    className: unavailable ? 'cs-b-mp recover' : 'cs-b-mp',
    ref: box,
    onBlur: event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    },
    children: [
      unavailable && jsxs('span', {
        className: 'cs-b-model-warning',
        children: [jsx(Codicon, { name: 'warning', size: 14 }), 'Model unavailable']
      }),
      jsxs('button', {
        'aria-expanded': open,
        'aria-haspopup': 'dialog',
        ref: chip,
        className: `cs-b-mp-chip${open ? ' open' : ''}${warning ? ' warn' : ''}`,
        disabled,
        onClick: () => {
          if (!open && (options?.data || options?.isError) && !options.isFetching) void options.refetch?.({ cancelRefetch: false })
          setOpen(!open)
        },
        title: shown.model ? `${shown.model} · ${current?.name ?? shown.provider ?? ''}` : 'Model and effort',
        type: 'button',
        children: unavailable ? ['Choose model'] : [
          warning ? jsx(Codicon, { name: 'warning', size: 12 }) : jsx(ProviderMark, { className: 'cs-b-mp-mark', letters: marks.get(current?.slug) ?? providerMark(slug), slug }),
          jsx('span', { className: 'cs-b-mp-name', children: warning ?? name }),
          !warning ? jsx('span', { className: 'cs-b-mp-dot', children: '\u00b7' }) : null,
          !warning ? jsx('span', { className: 'cs-b-mp-effortname', children: effortLabel(shown.effort) }) : null,
          !warning && shown.fast ? jsx('span', { 'aria-label': 'Fast mode', className: 'cs-b-mp-bolt', role: 'img', title: 'Fast mode', children: jsx(Codicon, { name: 'zap', size: 11 }) }) : null,
          waiting ? jsx('span', { className: 'cs-b-mp-next', title: `Switches when ${AGENT} finishes this turn`, children: 'next message' }) : null,
          jsx(Codicon, { name: 'chevron-down', size: 11 })
        ]
      }),
      open
        ? jsxs('div', {
            'aria-label': 'Model and effort',
            className: `cs-b-mp-pop${(place?.above ?? up === true) ? ' up' : ''}${narrow ? ' narrow' : ''}${tiny ? ' tiny' : ''}`,
            role: 'dialog',
            style: place ? { left: place.left, width: place.width, maxHeight: place.maxHeight } : undefined,
            children: [
              confirm
                ? jsxs('div', {
                    className: 'cs-b-mp-confirm',
                    children: [
                      jsx('span', { className: 'cs-grow', children: confirm.message }),
                      jsx(Button, { onClick: onConfirm, size: 'sm', children: 'Use it' }),
                      jsx(Button, { onClick: onCancelConfirm, size: 'sm', variant: 'ghost', children: 'Cancel' })
                    ]
                  })
                : null,
              jsxs('div', {
                className: 'cs-b-mp-body',
                children: [
                  jsx(ModelBrowser, {
                    browse,
                    failed: options?.isError,
                    known: Boolean(data),
                    connected: data?.providers?.some(item => item?.authenticated),
                    marks,
                    narrow,
                    onChoose: choose,
                    onConnect: connect,
                    onStar: toggleStar,
                    picked: row => row.model === shown.model && row.provider === slug,
                    providers,
                    search,
                    stars,
                    starredEmpty: 'Star a model with its \u2606 to keep it here.',
                    starredNote: 'from every provider'
                  }),
                  jsx(EffortColumn, { caps, allowDefault, disabled: disabled || effortLocked, narrow, onEffort, shown })
                ]
              }),
              jsx(SpeedBar, { disabled: disabled || Boolean(confirm), fast: shown.fast, held: waiting, narrow, onFast: on => onFast(on, { model: shown.model, provider: shown.provider }), onManage: connect, speed })
            ]
          })
        : null
    ]
  })
}

export function ChatModelPicker({ ctx, stored, chat, disabled }) {
  const options = useModelOptions(chat?.runtime ?? null, Boolean(chat?.runtime))

  return jsx(ModelPicker, {
    ctx,
    confirm: chat?.pickConfirm ?? null,
    disabled,
    // A model that asks first is not on its way until Use it: until then the panel keeps the model in use.
    pending: chat?.pickConfirm ? null : (chat?.heldPick ?? null),
    waiting: Boolean(chat?.busy && chat?.heldPick),
    onCancelConfirm: () => cancelBuildPick(stored, chat.pickConfirm),
    onConfirm: () => void applyBuildPick(stored, chat.pickConfirm),
    onEffort: effort => void pickBuildModel(stored, { effort }),
    onFast: fast => void pickBuildModel(stored, { fast }),
    // A model pick says whether that model has fast mode, so a Fast picked before it is applied is checked against it.
    onPick: (pick, row) => void pickBuildModel(stored, { ...pick, fastOk: hasFastMode(row.provider, row.caps) }),
    options,
    value: chat?.info ?? null
  })
}

/** The pick is used when the conversation is made, and remembered for the next one. */
export function DraftModelPicker({ ctx, pick, onPick, options, up = true, disabled = false, manage, allowDefault }) {
  return jsx(ModelPicker, {
    ctx,
    draft: true,
    manage,
    allowDefault,
    disabled,
    effortLocked: !effortReady(pick, options),
    up,
    onEffort: effort => onPick({ ...pick, effort }),
    onFast: fast => onPick({ ...pick, fast }),
    onPick: choice => onPick({ ...pick, ...choice }),
    options,
    value: pick
  })
}
