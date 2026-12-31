import { atom, Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, host, useValue } from '#sdk'
import { bindingCurrent } from '#core/binding.js'
import { activeVisit, routeRevisions, routingVisit } from '#core/routing.js'
import { RPC_GAME_DELETE } from '#core/rpc.js'
import { Working } from '#shared/ui/working.js'
import { startJob } from '#pages/games/install/use-jobs.js'
import { Choices } from '#pages/games/share/share-views.jsx'
import { readDeletePlan, reviewBlocker } from './plan.js'
import { Removals } from './removals.jsx'

const DELETE = atom(null)
const PARTS = { game: 'ROM', source: 'Source', everything: 'Everything' }
const ACTIONS = { game: 'Delete ROM', source: 'Delete source', everything: 'Delete everything' }

export async function askDelete(game) {
  const state = { game, visit: routingVisit() }
  DELETE.set(state)
  const plan = await readDeletePlan(game.id, 'delete games')
  if (DELETE.get() !== state) return
  if (state.visit !== routingVisit()) {
    DELETE.set(null)
    return
  }
  if (plan?.ok !== true) {
    DELETE.set(null)
    host.notify({ kind: 'error', message: plan?.error || 'The game could not be read.' })
    return
  }

  DELETE.set({ ...state, plan, part: plan.choices[0].part })
}

export function DeleteDialog({ ctx }) {
  const state = useValue(DELETE)
  const visit = useValue(activeVisit)
  useValue(routeRevisions)
  if (!state || state.visit !== visit) return null
  const { game, plan, part } = state
  if (plan && !bindingCurrent(plan.target)) return null
  const multiple = plan?.choices.length > 1
  const why = plan && reviewBlocker(plan, part)

  const confirm = async () => {
    if (!plan || why || DELETE.get() !== state || !bindingCurrent(plan.target)) return
    DELETE.set(null)
    const started = await startJob(ctx, RPC_GAME_DELETE, { action: 'delete', id: game.id, part, revision: plan.revision })
    if (started.error) host.notify({ kind: 'error', message: started.error })
  }

  return <Dialog open onOpenChange={open => { if (!open) DELETE.set(null) }}>
    <DialogContent className="cs-delete">
      <DialogHeader><DialogTitle>Delete {game.displayTitle || game.title}?</DialogTitle></DialogHeader>
      {multiple && <Choices label="Delete from game" choices={plan.choices.map(choice => [choice.part, PARTS[choice.part]])}
        value={part} change={next => DELETE.set({ ...state, part: next })}/>}
      {plan ? <Removals plan={plan} part={part}/> : <Working quiet>Reading the game…</Working>}
      {why && <div className="cs-dl-blocker" role="status">{why}</div>}
      <DialogFooter style={{ marginTop: 0 }}>
        <Button autoFocus size="sm" variant="outline" onClick={() => DELETE.set(null)}>Cancel</Button>
        {plan?.busy && <Button size="sm" variant="outline" onClick={() => void askDelete(game)}>Check again</Button>}
        {plan && <Button disabled={Boolean(why)} title={why ?? undefined} onClick={() => void confirm()}
          size="sm" variant="destructive">{multiple ? ACTIONS[part] : 'Delete'}</Button>}
      </DialogFooter>
    </DialogContent>
  </Dialog>
}
