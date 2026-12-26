export async function base64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  if (typeof bytes.toBase64 === 'function') return bytes.toBase64()

  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(binary)
}
