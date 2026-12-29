// Keep the RAM and its download inside this frame. No save bytes or loopback URL leave through postMessage.
function download(bytes) {
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }))

  const title = document.title.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 80)
  link.download = `${title || 'hermretro'}.sav`
  link.href = url
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function button(label, click) {
  const node = document.createElement('button')
  node.type = 'button'
  node.textContent = label
  node.addEventListener('click', click)
  return node
}

export function saveRecovery({ retry, read, confirming, discard }) {
  const bar = document.createElement('div')
  const status = document.createElement('strong')
  const again = button('Retry save', retry)
  const exportSave = button('Download save', () => {
    try {
      download(read())
      status.textContent = warning()
    } catch {
      status.textContent = 'Save download failed'
    }
  })
  const back = () => {
    show()
    ask.focus()
  }
  const cancel = button('Cancel', back)
  const confirm = button('Discard & reload', discard)
  confirm.dataset.destructive = 'true'
  const ask = button('Discard…', () => {
    confirming(true)
    status.textContent = 'Discard unsaved progress?'
    bar.replaceChildren(status, cancel, confirm)
    cancel.focus()
  })
  let conflict

  const warning = () => conflict ? 'Save conflict' : 'Progress unsaved'
  const show = () => {
    if (bar.contains(cancel)) confirming(false)
    status.textContent = warning()
    again.hidden = conflict
    bar.replaceChildren(status, again, exportSave, ask)
  }

  bar.className = 'hr-save'
  status.setAttribute('role', 'alert')
  bar.addEventListener('keydown', event => {
    event.stopPropagation()
    if (event.key === 'Escape' && bar.contains(cancel)) {
      event.preventDefault()
      back()
    }
  })
  document.body.append(bar)

  return {
    failed(refused) {
      if (conflict !== refused) {
        conflict = refused
        show()
      }
    },
    busy(saving) {
      again.disabled = ask.disabled = confirm.disabled = saving
    },
    remove() {
      if (bar.contains(cancel)) confirming(false)
      bar.remove()
    }
  }
}
