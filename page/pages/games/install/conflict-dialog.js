// Overwrite's choice carries the Delete plan's revision, so a game that changed since is refused.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, Input, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { on } from '#core/events.js'
import { bindingCurrent } from '#core/binding.js'
import { readDeletePlan, reviewBlocker } from '#pages/games/delete/plan.js'
import { Removals } from '#pages/games/delete/removals.jsx'
import { Working } from '#shared/ui/working.js'

const TITLE_LIMIT = 60 // a game card's title (game_card.LIMITS)

// Letter case aside, as the backend compares (install_conflict.fold: `ß` and `ẞ` are `ss`, `ı` is `i`).
const fold = text => text.toLowerCase().toUpperCase().toLowerCase()

/** Counted in code points, as the backend counts. */
function titleBlocker(title, titles) {
  if ([...title].length > TITLE_LIMIT) {
    return 'Too long'
  }

  return titles.some(other => fold(other) === fold(title)) ? 'Taken' : null
}

export function ConflictDialog({ conflict, mode, onChoose, onClose, onChanged }) {
  // null: Overwrite, Rename or Skip; { plan: null }: Overwrite's plan being read; { plan }: Overwrite's confirmation;
  // { title }: Rename's title being typed.
  const [step, setStep] = useState(null)
  const reading = useRef(null)
  const { holder, rename } = conflict
  const changes = mode ? conflict.changes?.[mode] : null
  const plan = step?.plan
  // The library ids of the games that left the library since this Read (games.removed's `left`): their titles are
  // free again. A new Read starts again from its own `taken`.
  const [gone, setGone] = useState(() => new Set())

  useEffect(() => setGone(new Set()), [conflict])
  useEffect(() => () => { reading.current = null }, [conflict, mode])
  useEffect(
    () =>
      on('games.removed', removed => {
        if (removed?.left) {
          setGone(current => new Set(current).add(removed.id))
        }
      }),
    []
  )

  const close = () => {
    reading.current = null
    setStep(null)
    onClose()
  }

  const choose = choice => {
    if (choice.choice === 'overwrite' && (!plan || !bindingCurrent(plan.target))) {
      close()
      onChanged()
      return
    }
    setStep(null)
    onChoose(choice)
  }

  const overwrite = async () => {
    const state = { plan: null }
    reading.current = state
    setStep(state)

    const read = await readDeletePlan(holder.id, 'overwrite games')
    if (reading.current !== state) return
    reading.current = null

    if (read?.ok !== true) {
      close()
      host.notify({ kind: 'error', message: read?.error || 'The game could not be read.' })
      return
    }

    if (read.filesRevision && read.filesRevision !== holder.filesRevision) {
      close()
      onChanged()
      return
    }
    setStep({ plan: read })
  }

  const asking = () => [
    jsx(DialogHeader, { children: jsx(DialogTitle, { children: `You already have ${holder.title}` }) }, 'head'),
    jsx(
      DialogFooter,
      {
        children: [
          jsx(Button, { onClick: () => void overwrite(), size: 'sm', variant: 'destructive', children: 'Overwrite' }, 'overwrite'),
          jsx(Button, { autoFocus: true, onClick: () => setStep({ title: rename.title }), size: 'sm', variant: 'default', children: 'Rename' }, 'rename'),
          jsx(Button, { onClick: close, size: 'sm', variant: 'outline', children: 'Skip' }, 'skip')
        ]
      },
      'foot'
    )
  ]

  const confirmation = () => {
    const why = plan && reviewBlocker(plan, 'everything')

    return [
      jsx(DialogHeader, { children: jsx(DialogTitle, { children: `Overwrite ${holder.title}?` }) }, 'head'),
      plan ? jsx(Removals, { changes, plan }, 'changes') : jsx(Working, { quiet: true, children: 'Reading the game…' }, 'reading'),
      why ? jsx('div', { role: 'status', className: 'cs-dl-blocker', children: why }, 'why') : null,
      jsx(
        DialogFooter,
        {
          style: { marginTop: 0 },
          children: [
            jsx(Button, { autoFocus: true, onClick: close, size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel'),
            plan?.busy ? jsx(Button, { onClick: () => void overwrite(), size: 'sm', variant: 'outline', children: 'Check again' }, 'retry') : null,
            jsx(
              Button,
              {
                disabled: !plan || Boolean(why),
                onClick: () => choose({ choice: 'overwrite', holder: holder.id, revision: plan.revision }),
                size: 'sm',
                title: why ?? undefined,
                variant: 'destructive',
                children: 'Overwrite'
              },
              'overwrite'
            )
          ]
        },
        'foot'
      )
    ]
  }

  const renaming = () => {
    const title = step.title.trim()
    const why = titleBlocker(title, rename.taken.filter(game => !gone.has(game.id)).map(game => game.title))
    const ready = Boolean(title) && !why
    const submit = () => {
      if (ready) {
        choose({ choice: 'rename', holder: holder.id, title })
      }
    }

    return [
      jsx(DialogHeader, { children: jsx(DialogTitle, { children: 'Rename' }) }, 'head'),
      jsx(
        Input,
        {
          'aria-label': 'Title',
          autoFocus: true,
          onChange: event => setStep({ title: event.target.value }),
          onFocus: event => event.target.select(),
          onKeyDown: event => {
            if (event.key === 'Enter' && !event.nativeEvent?.isComposing) {
              event.preventDefault()
              submit()
            }
          },
          value: step.title
        },
        'title'
      ),
      jsx(
        DialogFooter,
        {
          style: { marginTop: 0 },
          children: [
            jsx(
              Button,
              {
                disabled: !ready,
                onClick: submit,
                size: 'sm',
                title: why ?? undefined,
                variant: 'default',
                children: why ? jsxs('span', { children: ['Rename', jsx('em', { className: 'cs-why', children: why })] }) : 'Rename'
              },
              'rename'
            ),
            jsx(Button, { onClick: close, size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')
          ]
        },
        'foot'
      )
    ]
  }

  const shown = () => (step === null ? asking() : 'title' in step ? renaming() : confirmation())

  return jsx(Dialog, {
    open: Boolean(mode && changes),
    onOpenChange: open => {
      if (!open) {
        close()
      }
    },
    children: mode && changes ? jsx(DialogContent, { className: 'cs-dl-conflict', children: shown() }) : null
  })
}
