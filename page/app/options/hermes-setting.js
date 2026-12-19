import { host, useQueryClient } from '#sdk'
import { callStudioOnly, STATUS_QUERY, studioError } from '#core/backend.js'
import { RPC_PLUGIN_SETTING } from '#core/rpc.js'
import { choiceRow, infoRow, toggleRow } from './rows.js'

export function useHermesSetting({ studio, setting, label, heading, forcedOn = false, forcedValue, choices }) {
  const { status, statusKey } = studio
  const client = useQueryClient()
  const value = forcedValue ?? status?.[setting]

  const set = async next => {
    const saved = await callStudioOnly(RPC_PLUGIN_SETTING, { key: setting, value: next })
      .catch(error => ({ ok: false, error: studioError(error, 'change this setting') }))

    if (!saved?.ok) {
      host.notify({ kind: 'error', message: saved?.error || 'The setting could not be changed.' })
      return
    }

    client.setQueryData(statusKey, latest => latest && { ...latest, ...saved.settings })
    void client.invalidateQueries({ queryKey: STATUS_QUERY })
  }

  const common = { id: setting, label, heading, locked: forcedOn || forcedValue !== undefined }

  if (choices) {
    return choices.some(choice => choice.id === value)
      ? choiceRow({ ...common, choices, current: value, choose: set })
      : infoRow(common)
  }

  if (!forcedOn && typeof value !== 'boolean') {
    return infoRow(common)
  }

  const on = forcedOn || value

  return toggleRow({ ...common, on, set })
}
