import { Button, CopyButton, host, useEffect, useState } from '#sdk'
import { callStudioOnly, studioError } from '#core/backend.js'
import { RPC_GAME_SHARE_SETUP } from '#core/rpc.js'
import { workspaceKey } from '#core/workspace.js'
import { remember, stored } from '#shared/storage.js'

const CODE_MS = 300
const POLL_MS = 2_000

function useSignIn(ctx, ended) {
  const key = workspaceKey(ctx, 'githubSignIn')
  const [handle, setHandle] = useState(() => stored(ctx, key))
  const [prompt, setPrompt] = useState(null)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const [error, setError] = useState('')

  function end(state) {
    // Another window may have started its own since.
    if (state !== 'refused' && stored(ctx, key) === handle) remember(ctx, key, null)
    setHandle(null)
    setPrompt(null)
    setFailed(state === 'failed' || state === 'refused')
    ended(state === 'done')
  }

  useEffect(() => {
    if (!handle || busy) return
    let live = true
    let timer
    let reading = false
    let failures = 0
    function visibility() {
      clearTimeout(timer)
      if (document.visibilityState !== 'hidden') void read()
    }
    async function read() {
      if (reading || !live || document.visibilityState === 'hidden') return
      reading = true
      const answer = await callStudioOnly(RPC_GAME_SHARE_SETUP, { action: 'signInStatus', signIn: handle }).catch(() => null)
      reading = false
      if (!live) return
      if (answer && !answer.ok) {
        setError(answer.error)
        end('refused')
        return
      }
      if (answer && answer.state !== 'waiting') {
        if (answer.state === 'failed') setError('Sign-in failed.')
        if (answer.plainText) host.notify({ kind: 'warning', message: 'GitHub CLI saved your login in plain text.' })
        end(answer.state)
        return
      }
      if (answer?.code) setPrompt(answer)
      failures = answer ? 0 : Math.min(4, failures + 1)
      const delay = failures ? POLL_MS * 2 ** (failures - 1) : answer.code ? POLL_MS : CODE_MS
      if (document.visibilityState !== 'hidden') timer = setTimeout(read, delay)
    }
    document.addEventListener('visibilitychange', visibility)
    void read()
    return () => {
      live = false
      document.removeEventListener('visibilitychange', visibility)
      clearTimeout(timer)
    }
  }, [handle, busy])

  async function ask(params) {
    setBusy(true)
    setError('')
    try {
      const answer = await callStudioOnly(RPC_GAME_SHARE_SETUP, params)
      if (!answer?.ok) throw new Error(answer?.error || 'Try again.')
      return answer
    } catch (reason) {
      setError(studioError(reason, 'sign in to GitHub'))
      return null
    } finally {
      setBusy(false)
    }
  }

  async function start() {
    const answer = await ask({ action: 'signIn' })
    if (answer?.signedIn) end('done')
    else if (answer) {
      remember(ctx, key, answer.signIn)
      setFailed(false)
      setHandle(answer.signIn)
    } else setFailed(true)
  }

  async function cancel() {
    if (await ask({ action: 'cancelSignIn', signIn: handle })) end('cancelled')
  }

  return { waiting: !!handle, prompt, busy, failed, error, start, cancel }
}

export function SignIn({ ctx, command, ended }) {
  const { waiting, prompt, busy, failed, error, start, cancel } = useSignIn(ctx, ended)

  async function openGitHub() {
    await ctx.os.writeClipboard(prompt.code)
    if (!await ctx.os.openExternal(prompt.url)) host.notify({ kind: 'info', message: prompt.url })
  }

  return <>
    {waiting ? <>
      {prompt && <code>{prompt.code}</code>}
      <Button disabled={!prompt} onClick={() => void openGitHub()}>Copy code and open GitHub</Button>
      <Button variant="outline" disabled={busy} onClick={() => void cancel()}>Cancel sign-in</Button>
    </> : <Button disabled={busy} onClick={() => void start()}>Sign in</Button>}
    {failed && <>
      <code>{command}</code>
      <CopyButton label="Copy sign-in command" text={command} />
    </>}
    {error && <div role="alert">{error}</div>}
  </>
}
