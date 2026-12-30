// Some Desktop bridges do not settle their promise when the gateway disappears.
// Only bound reads here. A timeout says nothing about the outcome of a write.
export async function readWithin(request, milliseconds, message, signal) {
  let timer, cancel
  try {
    const expired = new Promise((_, reject) => {
      cancel = () => reject(new Error(message))
      if (signal?.aborted) return cancel()
      signal?.addEventListener('abort', cancel)
      timer = setTimeout(cancel, milliseconds)
    })
    return await Promise.race([request, expired])
  } finally {
    signal?.removeEventListener('abort', cancel)
    clearTimeout(timer)
  }
}
