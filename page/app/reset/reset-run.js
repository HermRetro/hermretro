import { jsx } from '#sdk'
import { ResetDialog } from './reset-dialog.js'

const RUN_PHASES = ['failed', 'running', 'done']

export function ResetRun({ reset }) {
  return RUN_PHASES.includes(reset.phase) && jsx(ResetDialog, { reset }, 'dialog')
}
