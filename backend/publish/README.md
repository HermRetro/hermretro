# backend/publish

Publishing a game: the Share buttons, `chromatic_game_publish` and the reviewed copy both export from. All of it needs
Hermes and sits in `gateway/` but GitHub's side, which the broker loads through `game`'s release records:
`publish_github.py` (`gh`: the signed-in account and its requests), `github_repository.py` (a repository's state) and
`github_setup.py` (installing `gh` and Git).

## What it adds

- RPCs (`gateway/share_rpcs.py`, the studio profile only): `game_share`, `game_share_setup`.
- Tools (`gateway/tools.py`): `chromatic_game_publish` (`gateway/publish_tools.py`: check and push a publish to
  GitHub, below).
- Hooks (`gateway/hooks.py`): `pre_tool_call` — asks before every push or export of `chromatic_game_publish`; on studio
  start, prunes expired share reviews.
- Events emitted: none. Listens to: none.

## Front door

`backend.publish` exports `publish_github`, with its own `__all__`. `backend.publish.gateway` exports the modules install and contributions build on,
each with its own `__all__`: `publish_copy`, `publish_git`, `publish_scan`, `reviews`.

## Tests

`tests/backend/publish/`.

## Export and GitHub sharing

The Games and Build Share buttons use `game_share` and `game_share_setup`. The main conversation of a
registered game can use `chromatic_game_publish`. Local preview/export needs no Git installation, network,
account or agent. Check/push uses Git and the official GitHub CLI. A signed-in account is verified with GitHub.
The setup RPC offers a pinned, digest-checked CLI in the local tools cache and the OS installer for Git.
`gateway/sign_in.py` runs the CLI's own `gh auth login --web` for the studio, one per gateway and in memory:
`signIn` stops a waiting one, starts nothing when an account is active and returns a random handle. Only its
holder reads the one-time code (`signInStatus`: `waiting`, `done`, `failed`, or `gone` for another handle) or ends it
(`cancelSignIn`). It is not a job, so the code reaches no job record, event or log. The child's output is drained
and never passed on, and a timer ends it after 16 minutes. The CLI stores the login. Only its active account in each configuration is available, including the
older studio CLI configuration. Activate an inactive account with the CLI before selecting it. HermRetro
never changes the active login. Creation explicitly targets the reviewed owner's GitHub node ID. Git uses
the CLI helper for github.com with the reviewed username, which answers only while that login is active. An
operation reads the account once: a repository read names the signed-in account in the same GraphQL answer, and a
REST write first rechecks the public account ID. Independent CLI processes cannot lock out a concurrent
account switch. Avoid switching during a request. A mismatch stops further work and requires a new review.

- Under the game identity lock, `publish_copy.snapshot` reads the entire native project under its folder lock.
  `package.prepare` verifies the original ROM against the cartridge, card checksum and last build's source digest
  before filtering. Source without a current ROM omits the ROM, path, checksum and build provenance.
  Game only requires a current ROM and omits the project. The public card records availability on the copy.
  The final manifest drives file checks, scans, ZIP, folder and Git output. No private records are promoted.
  A playable public release must also pass the existing installation checks. A source-only project cannot be installed.
- A local export can lack finished presentation metadata. It stages under the destination and promotes without
  replacement. A GitHub release requires the public card, cover, license and a README of its own.
  Review pins options, destination, account, repository ID and head, last publication, warnings and file hashes.
  Reviews expire in 15 minutes and are consumed once. Studio startup and new reviews prune expired
  receipts in the library's private `share-reviews/` folder. Games reset clears that folder.
  A job retry with the same request ID returns the job. A concurrent Share job for the same game is refused
  before consuming its review. ZIP and folder writes stream into staging, check each SHA-256 and accept cancellation
  while packing. A failed write returns `IO_ERROR` with a recovery action and no exception path. Only a
  missing default Downloads folder can be created. Destination and name validation precede packaging. Scans check for cancellation every 256
  lines or binary strings without materializing a list of every line. Progress events are limited to four per second. A name conflict may suggest `availableName`.
  Local mode `web` packages only `index.html` from the checked ROM and the bundled player with the verified runtime
  and licences. The offline player uses the keyboard mapping, colour correction and background from a direct player
  receipt only when the source revision and ROM digest match. Otherwise it uses the bundled defaults.
  The review pins the resulting file including the runtime. For more than
  20 files the agent preview groups every path by folder and reports total bytes. The studio keeps the full manifest.
  Cancellation stops at repository creation, publication or local promotion. Chat asks for approval per call.
- A confirmed push creates a missing personal repository with the reviewed visibility and the card's tagline as its
  description, verifies its ID and emptiness, or updates only the recorded repository on its default branch, found by
  ID. Git pushes the verified tree and version tag atomically with exact leases. Commits made on GitHub since the last upload become the parent of the next one: the review lists the
  files they changed (`repo.replaced`) and counts those only GitHub has as removed. A renamed default branch is followed.
  Rewritten history, or another branch made the default beside the recorded one, stops publication.
  Older commits remain in the history.
- GitHub's git servers can answer "Repository not found" for a repository the API just made. That answer alone is tried
  again for 30 seconds, only on a repository this upload created.
- An upload may take 30 minutes while its bytes keep moving, and ends once none have moved for 5.
- Before Git push, a pending record holds the expected refs, metadata, mode, baseline and payload digest.
  The next check resolves an interrupted push before staging another. Never treat an unknown outcome as failure.
  A successful push records its commit and a bounded version history. If the live project no longer matches the
  original snapshot, its edits stay: the changelog entry, `gameVersion` and the layout's upkeep (`layout.ensure`) are
  written. Compare local changes to the local baseline independently of the public card and any omitted ROM.

Studio reviews pin the repository visibility. A new repository defaults to public. Only the studio
can request a private upload. A review for an existing game can ask for the current visibility.
The chat tool retains its public-only contract. It shortens a check for the model (`_for_chat`); the page
reads `publish_game.check` in full. The separate `changeVisibility` action verifies the recorded release, account, repository identity and current visibility before requesting a change.
`saveCard` validates local edits under the game and folder locks and checks the previous card revision.
A review answers `unlink` when GitHub has just shown the account that uploaded that the repository is deleted, replaced,
transferred or no longer holds the last upload. A sign-in without the `repo` scope cannot tell a private repository from
a deleted one, so it is offered nothing. The confirmed `unlink` action verifies all this again before it sets the records
aside (`gateway/publish_unlink.py`). Nothing else removes a publication record. An account the repository was transferred
to owns it now and updates it.

## Discover submissions

Discover is available only in development workspaces. The gateway checks
the effective flag before local checks, status, submission, withdrawal and listing reviews.
Confirming an older review also checks the stored listing before admitting a job. Turning
the flag off leaves admitted jobs and recovery available and ordinary GitHub sharing intact.

Publish pins the previous public GitHub upload by commit and includes a listing in a new review. Older studios can still submit as part of the first public upload. The optional
`discover` field supplies title, genre, description, one to three 160×144 PNG screenshots and
`rights: true`. The release notes supply the changelog. Selected images are decoded and encoded
again. The reviewed manifest includes only those images and the generated listing alongside
the normal public payload. A current playable ROM is required even for a source release.

Hosting is off by default. The gateway requires `discover_hosting` in the private development settings to
review or confirm a new hosting grant. The Worker independently controls file hosting.
An existing listing stays readable with either flag off. Only `mirror: true` adds a
`discover-delivery-v1` grant to the reviewed `discover/listing.json` in the creator’s
repository. It identifies the repository, version and hashes of the ROM, cover, selected
screenshots and original LICENSE. Discover may temporarily store those files only to deliver
that listing, never for training or other reuse. Legacy listings, rights confirmation and
retries grant no new permission. Publish and submit an update to change the choice.
Use Report to request removal of a live listing. Unlisting stops delivery and triggers
deletion of hosted files. It cannot recall downloads or remove the creator's GitHub files.

The studio confirms Upload & submit with `submit: true` and the review key. The job
requires a reviewed listing with rights confirmed, then submits the exact commit using
the publishing account. Its result keeps the publication and the separate `submission`
outcome even when the creator leaves Games. Ordinary Share confirmations only publish.

Discover re-encodes the staged cover and screenshots as opaque RGB, dropping PNG metadata.
The confirmation shows those exact still images. The reviewed card and manifest use the staged
cover digest. The local cover is unchanged. Game + Source also publishes original project
files under `art/`, including any metadata embedded in those files.

The same studio-only `game_share` RPC handles the following actions.

- `discoverCheck` reads a registered game, checks the current build, mapper and cartridge,
  then runs a bounded sample of the bundled emulator with generic inputs. A second Start press gives
  slow introductions time to finish. Fewer than two picture changes trigger a warning.
  An unavailable local emulator warns without caching a result. Repeated invalid instructions block. A fresh process has no saved data, network dependencies or hardware access.
  The result includes checks, the ROM digest and candidate screenshots: the newest nine 160×144 screenshots
  saved with the game, then the sampled frames. No game-specific recordings or test plans are required.
- `discoverGallery` restores the ordered screenshots when editing a previously published
  listing. The game record supplies the paths and hashes. The creator's account must own
  the repository and the supplied commit must still be current. After an upload without a
  listing it reads the newest listed release, which the record keeps as `listed`. A failed read
  requires a retry or an explicit new selection.
- `discoverSubmit` requires explicit rights confirmation. The studio supplies the published
  commit. The creator's GitHub CLI account verifies the owned repository, reads back the pinned
  listing and proposes one JSON file on a dedicated fork branch. A retry reconciles the open
  contribution. A failed submission leaves the game published.
- `discoverStatus` returns the state and public moderator feedback. `discoverWithdraw` names
  the open PR number, checks its ownership and closes only that contribution. Both need the publication record:
  unlinking leaves an open contribution as it is, and its author closes it on GitHub.
  A trusted comment review starting with `Changes requested: ` or `Rejected: ` is a moderator
  decision for the commit it reviews.
  `awaitingApproval` means GitHub has held the current fork workflow for a maintainer.
  An unavailable runner or transient service error keeps the PR open. Retry checks with the same
  published release. Only a successful pinned workflow can proceed to approval.
  Missing runs stay in `checking`. The studio checks the repository, workflow, branch,
  commit and PR creation time. Failure annotations come from the matching run attempt, without
  the exit code GitHub reports for every failed step.
  The gateway remembers pending fork requests for up to two minutes per
  account and catalogue. Retries check GitHub for the fork before making a new request.
  Submissions for different games on one account serialize fork lookup and creation.
  A failed lookup alone never marks creation as pending. An accepted or uncertain write
  remains pending.

The public listing is keyed by the repository's numeric ID. The studio's local library ID is
independent. An approved game is visible only after publication in the filtered catalogue.
The private moderation service, CI and public catalogue are maintained separately.
