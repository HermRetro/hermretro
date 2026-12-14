import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, jsx, jsxs, useState } from '#sdk'
import { RPC_BENCHMARK_BATCH_DELETE } from '#core/rpc.js'
import { batchTitle } from '#pages/benchmark/numbers.js'
import { useStoreChange } from '#pages/benchmark/use-store-change.js'
import { BatchRow } from './batch-shelf.js'

// As many as the backend reads side by side (backend/benchmark/report.py).
const MOST = 8

export function useDeleteBatches({ target, store, reread, onDeleted }) {
  const change = useStoreChange({ call: target.call, store, reread })
  const [asking, setAsking] = useState(null)

  const remove = async () => {
    const { ids } = asking

    setAsking(null)

    const answer = await change.ask(RPC_BENCHMARK_BATCH_DELETE, { batches: ids })

    if (answer) {
      onDeleted(answer.deleted)
    }
  }

  const dialog = jsx(Dialog, {
    open: Boolean(asking),
    onOpenChange: open => {
      if (!open) {
        setAsking(null)
      }
    },
    children: asking
      ? jsxs(DialogContent, {
          children: [
            jsx(DialogHeader, { children: jsx(DialogTitle, { children: `Delete ${asking.title}?` }) }),
            jsx(DialogFooter, {
              children: [
                jsx(Button, { onClick: () => void remove(), size: 'sm', variant: 'destructive', children: 'Delete' }, 'delete'),
                jsx(Button, { onClick: () => setAsking(null), size: 'sm', variant: 'outline', children: 'Cancel' }, 'cancel')
              ]
            })
          ]
        })
      : null
  })

  return { ask: (ids, title) => setAsking({ ids, title }), dialog, busy: change.busy, problem: change.problem }
}

export function AllBatches({ target, store, reread, batches, onBack, onOpen, onCompare, onDeleted }) {
  const [ticked, setTicked] = useState(null)
  const chosen = (ticked ?? []).filter(id => batches.some(batch => batch.id === id && batch.state !== 'running'))
  const tick = id => setTicked(chosen.includes(id) ? chosen.filter(other => other !== id) : [...chosen, id])
  const deletion = useDeleteBatches({ target, store, reread, onDeleted: deleted => {
    setTicked(now => now?.filter(id => !deleted.includes(id)) ?? null)
    onDeleted(deleted)
  } })
  const askDelete = () => {
    const only = chosen.length === 1 ? batches.find(batch => batch.id === chosen[0]) : null

    deletion.ask(chosen, only ? batchTitle(only) : `${chosen.length} batches`)
  }
  const actions = ticked
    ? [
        jsx(Button, { disabled: deletion.busy || !chosen.length, onClick: askDelete, size: 'sm', variant: 'outline', children: chosen.length ? `Delete ${chosen.length}` : 'Delete' }, 'delete'),
        jsx(Button, { disabled: chosen.length < 2 || chosen.length > MOST, onClick: () => onCompare(chosen), size: 'sm', variant: 'outline', children: chosen.length > 1 ? `Compare ${chosen.length}` : 'Compare' }, 'compare'),
        jsx(Button, { onClick: () => setTicked(null), size: 'sm', variant: 'ghost', children: 'Done' }, 'done')
      ]
    : [jsx(Button, { onClick: () => setTicked([]), size: 'sm', variant: 'ghost', children: 'Select' }, 'select')]

  return jsxs('div', {
    className: 'cs-bm-all-batches',
    children: [
      jsxs('div', {
        className: 'cs-bm-top',
        children: [jsx(Button, { onClick: onBack, size: 'sm', variant: 'ghost', children: '‹ Benchmark' }, 'back'), jsx('span', { className: 'cs-bm-grow' }, 'grow'), ...actions]
      }),
      deletion.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: deletion.problem }) : null,
      jsx('ol', {
        className: 'cs-bm-rows',
        children: batches.map(batch =>
          jsx(BatchRow, { batch, onOpen: () => onOpen(batch.id), onTick: ticked ? () => tick(batch.id) : null, store, target, ticked: chosen.includes(batch.id) }, batch.id)
        )
      }),
      deletion.dialog
    ]
  })
}
