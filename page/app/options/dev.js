import { useEffect, useState } from '#sdk'
import { studioConnection } from '#core/routing.js'
import { choiceRow, itemRow, toggleRow } from './rows.js'

// The companion owns the branch snapshot and its save operation. Keep a draft
// for this opening of Settings, including when the user visits another tab.
export function useDevTab(onClose) {
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let active = true
    const provide = options => {
      if (active) setDraft({ ...options, active: () => active })
    }
    window.dispatchEvent(new window.CustomEvent('hermretro:dev-settings', {
      detail: { connectionId: studioConnection(), provide }
    }))
    return () => { active = false }
  }, [])

  if (!draft) return null

  const { branch, fields, selection, save } = draft
  const submit = async () => {
    setSaving(true)
    const saved = await save(selection)
    if (!draft.active()) return
    if (saved) onClose()
    else setSaving(false)
  }

  function useRows() {
    const rows = Object.entries(fields).map(([key, field], index) => {
      const common = { id: key, label: field.label, heading: index === 0 ? branch : null, locked: saving }
      const choose = value => setDraft(previous => ({ ...previous, selection: { ...previous.selection, [key]: value } }))

      if (field.type === 'toggle') return toggleRow({ ...common, on: selection[key], set: choose })

      const choices = Object.entries(field.options).map(([id, label]) => ({ id, label }))
      return choiceRow({ ...common, choices, current: selection[key], choose })
    })

    rows.push(itemRow({ id: 'dev-save', label: 'Save', gap: true, verb: 'Save', choose: saving ? null : submit }))
    return { rows }
  }

  return { id: 'dev', label: 'Dev', useRows }
}
