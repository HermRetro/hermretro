// Back, collapse and replay share the same pixels until the decision leaves the chat.
const sheets = new WeakMap()

async function decode({ image, width, height, frames }, Image) {
  const sheet = new Image()
  sheet.src = image
  await sheet.decode()
  if (sheet.naturalWidth !== width || sheet.naturalHeight !== frames * height) throw new Error('Changed preview')
  return sheet
}

export async function loadClip(canvas, option, Image) {
  const { width, height, frames, fps } = option
  if (!sheets.has(option)) sheets.set(option, decode(option, Image))
  const sheet = await sheets.get(option)
  const context = canvas.getContext('2d')
  const labels = option.labels?.length ? canvas.parentElement.querySelectorAll('[data-frame]') : []
  let last = -1
  return elapsed => {
    const frame = Math.min(frames - 1, Math.floor(elapsed * fps / 1000))
    if (last !== frame) {
      last = frame
      context.clearRect(0, 0, width, height)
      context.drawImage(sheet, 0, frame * height, width, height, 0, 0, width, height)
      for (const label of labels) label.hidden = Number(label.dataset.frame) !== frame
    }
    return frame < frames - 1
  }
}

export function replay(clock, clips, done) {
  let start, tick
  function animate(now) {
    start ??= now
    let more = false
    for (const paint of clips) if (paint(now - start)) more = true
    if (more) tick = clock.requestAnimationFrame(animate)
    else done()
  }
  tick = clock.requestAnimationFrame(animate)
  return () => clock.cancelAnimationFrame(tick)
}
