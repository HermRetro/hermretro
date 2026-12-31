// The choice is sent with what it was asked about (`expect`), so the backend refuses it for a game that changed since.
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, jsx, jsxs, useEffect, useRef, useState } from '#sdk'
import { useFlag } from '#core/feature-flags.js'
import { RPC_GAME_GO_BACK } from '#core/rpc.js'
import { discoverSource, fromDiscover } from './use-updates.js'
import { forget, jobFor, running, startJob, useStarted } from './use-jobs.js'

const CHOICES = [
  ['keep_mine', 'Keep mine'],
  ['take_theirs', 'Take theirs'],
  ['keep_both', 'Keep both']
]

function changedSince(game, job, jobs) {
  const baseline = job.expect?.baseline ?? {}
  const now = game ? jobFor(jobs, game) : null

  return (
    !game ||
    (running(now) && now.id !== job.id) ||
    game.install?.commit !== baseline.commit ||
    game.install?.mode !== baseline.mode
  )
}

const SAVE_WARNINGS = {
  layout: 'The cartridge save layout may have changed. Saves may be incompatible.',
  compatibility: 'Your save may not work with this update.',
  restore: 'Go back and replace your current save with the previous save?',
  clear: 'Go back to the version without a save?'
}

function choices(expect) {
  if (!expect?.saveWarning) return CHOICES
  const confirm = expect.previous ? 'Go back' : 'Update anyway'
  return [
    ['keep_mine', 'Cancel'],
    ['take_theirs', expect.baseline.edited ? confirm + ' and replace edits' : confirm],
    ...(expect.baseline.edited ? [['keep_both', 'Keep both']] : [])
  ]
}

function choiceTitle(expect, game) {
  if (expect?.saveWarning && game) return `${game.displayTitle || game.title} — ${SAVE_WARNINGS[expect.saveWarning]}`
  if (expect?.removeSource) return 'Go back to Game only and remove source?'
  if (expect?.removeRom) return 'Go back to Source without a ROM?'
  return expect?.mode === 'game' ? 'Replace your source with Game only?' : 'You edited this game'
}

export function ChoiceDialog({ ctx, jobs, games, complete }) {
  const ours = useStarted(ctx)
  const pending = useRef(null)
  const [saving, setSaving] = useState(null)
  // A missing entry can only invalidate a choice after the entire shelf has loaded.
  const job = Object.values(jobs).find(record => record.state === 'needsChoice' && ours[record.id] &&
    (complete || games.some(item => item.id === record.game))) ?? null
  const game = job ? (games.find(item => item.id === job.game) ?? null) : null
  const discoverOn = useFlag('discover')
  // A shelf update and an install from Discover can both ask about saves. Go back is local.
  const asked = job && ours[job.id]
  const hidden = !discoverOn && asked && asked.method !== RPC_GAME_GO_BACK &&
    (fromDiscover(game?.install) || discoverSource(job.expect?.source?.url) || discoverSource(asked.params?.reviewedSource?.url))
  const stale = job ? hidden || changedSince(game, job, jobs) : false

  useEffect(() => {
    if (job && stale) {
      forget(ctx, job.id)
    }
  }, [job?.id, stale])

  const choose = async choice => {
    if (stale || !asked) return
    if (choice === 'keep_mine') return forget(ctx, job.id)
    if (pending.current === job) return

    pending.current = job
    setSaving(job)
    try {
      const params = { ...asked.params, choice, expect: job.expect }
      const started = await startJob(ctx, asked.method, params, undefined, job)
      if (started.error) host.notify({ kind: 'error', message: started.error })
    } finally {
      if (pending.current === job) {
        pending.current = null
        setSaving(null)
      }
    }
  }

  return jsx(Dialog, {
    open: Boolean(job && !stale),
    onOpenChange: open => {
      if (!open && job) {
        forget(ctx, job.id)
      }
    },
    children: jsxs(DialogContent, {
      className: 'cs-dl-choice',
      children: [
        jsx(DialogHeader, { children: jsx(DialogTitle, { children: choiceTitle(job?.expect, game) }) }),
        jsx(DialogFooter, {
          children: choices(job?.expect).map(([choice, label]) =>
            jsx(Button, {
              disabled: choice !== 'keep_mine' && saving === job,
              onClick: () => void choose(choice),
              size: 'sm',
              variant: choice === 'keep_mine' ? 'outline' : 'default',
              children: label
            }, choice)
          )
        })
      ]
    })
  })
}
