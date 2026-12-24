import { Button, CopyButton } from '#sdk'
import { ExternalLink } from '#shared/ui/links.js'

export function GithubSetup({ ctx, setup, install, refresh }) {
  const command = setup.loginCommand || 'gh auth login --hostname github.com --web'
  return <div className="cs-share-setup">
    {!setup.git ? <>
      {setup.installer ? <Button onClick={() => void install('installGit')}>Install Git with system tools</Button> : null}
      <ExternalLink ctx={ctx} href="https://git-scm.com/downloads">Git installation guide</ExternalLink>
    </> : !setup.gh ? <>
      <Button onClick={() => void install('installCli')}>Install GitHub CLI for HermRetro</Button>
      <ExternalLink ctx={ctx} href={'https://github.com/cli/cli/releases/tag/v' + setup.version}>GitHub CLI v{setup.version}</ExternalLink>
    </> : <>
      <code>{command}</code>
      <CopyButton label="Copy sign-in command" text={command} />
      {refresh && <Button onClick={refresh}>Check GitHub sign-in</Button>}
    </>}
  </div>
}
