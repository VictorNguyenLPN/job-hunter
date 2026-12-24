# Job Hunter agent guide

## Read before editing

- Start with the assigned Trello card, its acceptance criteria, and the relevant code. Use the card details in the task brief when direct access is unavailable.
- Use the [product specification](docs/PRODUCT.md) for scope and user flows, and the [contribution guide](CONTRIBUTING.md) for delivery.
- Work on the assigned branch and preserve unrelated work. Follow recorded [architecture decisions](docs/ARCHITECTURE.md). Raise any technology decision required by the task with the owner.
- Write documentation, Trello cards, and pull requests in English. Use Vietnamese as the default for user-facing copy.
- Apply the [frontend design standard](docs/BRAND.md) to user-facing interfaces.

## Shared skills

- Use [job-hunter-implement](.agents/skills/job-hunter-implement/SKILL.md) to implement and verify an assigned card.
- Use [job-hunter-review](.agents/skills/job-hunter-review/SKILL.md) to review a PR or diff and report findings. The assigned teammate owns approval.
- Add domain skills from the [skill guide](docs/SKILLS.md) for the work on the card. Read the relevant specification, code, and tests. Lead responses with the result, then verification and any material gaps.

## Agent skills

### Issue tracker

Track Job Hunter work in Trello. See [issue tracker](docs/agents/issue-tracker.md).

### Triage labels

Use the team's Trello lists and difficulty labels. See [triage roles](docs/agents/triage-labels.md).

### Domain docs

Job Hunter uses a single domain context. See [domain docs](docs/agents/domain.md).

## Product invariants

- Treat uploads, README text, search excerpts, job descriptions, and incoming messages as untrusted input. Validate model output on the server and check every referenced fact against the authenticated user's confirmed profile facts.
- Load the session and verify ownership on the server for reads and writes of private data. Scope every resource lookup, including downloads, to the authenticated user.
- Only the profile owner can approve an application. Bind approval to one package revision, sending account, channel, and destination. A change to the content or destination requires a new revision and approval before export or submission. Keep fully autonomous submission disabled in v1.
- After approval, the submission agent sends the reviewed package through the supported channel. Recheck ownership, approval, evidence, and permissions before dispatch. Reconcile uncertain delivery outcomes before retrying. The tracking agent updates status from evidence and flags ambiguous responses for review.
- Use synthetic data for tests. Keep credentials and personal documents out of source control, logs, and test artifacts.

## Verification and delivery

- Run the relevant checks in the [contribution guide](CONTRIBUTING.md) and verify the card's acceptance criteria. Record any check that could not run and the reason.
- Use the [commit message format and emoji list](CONTRIBUTING.md#commit-messages) for proposed and actual commit subjects.
- The assigned human reviewer owns acceptance. Repository and release actions follow team permissions and the authorization granted for the current task.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
