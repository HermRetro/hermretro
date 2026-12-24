import { Button } from '#sdk'
import { ExternalLink } from '#shared/ui/links.js'
import { SignIn } from './sign-in.jsx'

export function GithubSetup({ ctx, setup, install, refresh, ended = refresh }) {
  const command = setup.loginCommand || 'gh auth login --hostname github.com --web'
  return <div className="cs-share-setup">
    {!setup.git ? <>
      {setup.installer ? <Button onClick={() => void install('installGit')}>Install Git with system tools</Button> : null}
      <ExternalLink ctx={ctx} href="https://git-scm.com/downloads">Git installation guide</ExternalLink>
    </> : !setup.gh ? <>
      <Button onClick={() => void install('installCli')}>Install GitHub CLI for HermRetro</Button>
      <ExternalLink ctx={ctx} href={'https://github.com/cli/cli/releases/tag/v' + setup.version}>GitHub CLI v{setup.version}</ExternalLink>
    </> : <>
      <SignIn ctx={ctx} command={command} ended={ended} />
      {refresh && <Button onClick={refresh}>Check GitHub sign-in</Button>}
    </>}
  </div>
}
