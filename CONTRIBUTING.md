# Team workflow

**Backlog → Ready → In Progress → In Review → Done → CD**

Track work in Trello and record blockers and who can resolve them on each card. Use GitHub for code, pull requests, and CI results.

**Trello board** — [Job Hunter](https://trello.com/b/6b28cc7a55081c7df2222cb7/job-hunter)

## Roles

- **Manager** maintains the product scope, prioritizes and assigns Trello cards, and makes release decisions.
- **Card owner** implements, tests, opens the PR, and addresses feedback.
- **Reviewer** is another teammate who verifies the change. A maintainer merges it and a named release owner verifies deployment. The manager can fill either operational role.

## Workflow

| Step | What to do | Move forward when |
| --- | --- | --- |
| **1. Define the scope** | Use the [product specification](docs/PRODUCT.md) to identify user flows and acceptance criteria. Update the spec and affected cards when scope changes. | Each planned outcome has a criterion the team can verify. |
| **2. Split and assign** | Create one [Trello card](#trello-card) in **Backlog** per verifiable outcome. Assign an owner, name a reviewer, and choose one [difficulty label](#difficulty-labels-and-performance-points). | The card links the relevant criterion, includes a failure case, and the owner can start. Move it to **Ready**. |
| **3. Start a branch** | On `main`, run `git pull --ff-only`, then create a branch such as `feat/cv-approval` or `codex/cv-approval`. Give the agent the card and relevant spec section. If the card is inaccessible to the agent, provide its contents in the task brief. | Move the card to **In Progress**. |
| **4. Implement and test** | For a behavior change, reproduce the requirement or failure with a focused test before implementation. Exercise the normal flow, a relevant failure case, and affected existing behavior. Record commands and results. Use the [commit format](#commit-messages). | Each criterion has evidence or a stated gap. |
| **5. Open a PR and run CI** | Push the branch and open a PR to `main` with the Trello card URL, a summary, and test evidence. Attach the PR URL to the card. CI runs configured checks on PR updates. [Trello card attachments](https://support.atlassian.com/trello/docs/adding-attachments-to-cards/) | Request review and move the card to **In Review** when the PR is ready. |
| **6. Review and fix** | Use a fresh session for agent-assisted review. A teammate checks the diff against the card and reproduces important behavior. Fix blockers and failed checks on the same branch, then request another review. | Criteria are verified, a teammate approves, and required checks pass. |
| **7. Merge** | A maintainer merges into `main`. The card owner verifies that CI on `main` passes and the merged change meets the card's criteria. | The owner moves the task card to **Done**. |
| **8. Deploy and verify** | Use a release card in **CD** to link the included PRs and record the deployed commit or image. Deploy to staging and check that the app opens and the changed flow works. For a production release, get manager approval to promote the same version. If verification fails, stop promotion and restore the last working release if needed. | Record the verification result and mark the **CD** card complete once the release works in its target environment. |

`git pull` updates your local branch. `git push` publishes your changes. A **pull request (PR)** asks to review and merge them. **CI** runs checks. **CD** delivers a reviewed build and can deploy it automatically.

## Commit messages

Job Hunter adds one emoji and requires a scope in the `type(scope): message` structure. Use the exact emoji paired with the type below. [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)

```text
<emoji> <type>(<scope>): <message>
```

- Choose the type for the kind of change and the scope for the affected area. Use a lowercase scope such as `cv`, `profile`, `jobs`, `workflow`, or `ci`. Join multiword scopes with hyphens. Use `repo` for repository-wide changes.
- Write a short English message that starts with an action verb and describes the change. Use the same format for the final commit subject when squash merging.

| Emoji | Type | Use for |
| --- | --- | --- |
| ✨ | `feat` | Add a capability |
| 🐛 | `fix` | Correct a defect |
| 🔧 | `chore` | Maintain repository or development tooling |
| 📝 | `docs` | Update documentation |
| ♻️ | `refactor` | Restructure code while preserving behavior |
| 💄 | `style` | Adjust formatting or presentation while preserving behavior |
| ✅ | `test` | Add or update tests |
| ⚡️ | `perf` | Improve performance |
| 📦 | `build` | Change the build system, packaging, or dependencies |
| 👷 | `ci` | Change CI or deployment workflows |
| ⏪ | `revert` | Undo an earlier commit |

```text
✨ feat(ci): add a build report generator
🐛 fix(cv): block export after editing an approved revision
👷 ci(checks): run integration tests on pull requests
📝 docs(workflow): document commit message conventions
```

## Build and release checks

Document build and test commands and run them in CI. Require configured checks and a review before merging into `main`. Record manual verification in the PR. Document deployment steps and automate them once they are repeatable. [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## Trello card

- **Outcome and spec** — describe one change and link its product criterion.
- **Acceptance checklist** — state what should happen and how to verify it.
- **Owner and reviewer** — assign the card owner and name the teammate who reviews the PR.
- **Difficulty** — apply one of the [difficulty labels](#difficulty-labels-and-performance-points) before moving the card to **Ready**.
- **Dependencies and links** — record blockers and attach the PR URL when available.

**Example.** Require approval again after a CV edit ([P05](docs/PRODUCT.md#acceptance-criteria)). Edit a queued application and verify that dispatch and all three downloads are blocked. Reapprove the revision and check the PDF, Markdown, and LaTeX output against the edited content.

## Difficulty labels and performance points

The manager and card owner agree on one label based on the work and verification required. Revisit the label if the scope changes.

| Trello label | Difficulty | Points per completed task |
| --- | --- | ---: |
| `P0` | Low effort. A focused change with a straightforward check. | 1 |
| `P1` | Medium effort. A bounded change with several steps or cases to verify. | 2 |
| `P2` | High effort. Requires coordination across components or substantial verification. | 3 |

For each reporting period, report each person's completed task count and weighted total. Credit each accepted task once to its assigned owner, in the period when it was completed. For CD work, award points to deployment tasks with their own acceptance criteria after verification in the target environment.

**Weighted total** = `completed P0 tasks + 2 × completed P1 tasks + 3 × completed P2 tasks`.

Two `P0`, one `P1`, and one `P2` count as **4 tasks and 7 points**.

## Shared agent skills

Codex and Antigravity share [AGENTS.md](AGENTS.md) and `.agents/skills/`. Keep one writer per branch and use a fresh session for agent-assisted review. Invoke `$skill-name` in Codex or `/<skill-name>` in Antigravity where available. [Codex skills](https://learn.chatgpt.com/docs/build-skills), [Antigravity skills](https://antigravity.google/docs/skills/)

| Skill | When to use it | Output |
| --- | --- | --- |
| [job-hunter-implement](.agents/skills/job-hunter-implement/SKILL.md) | Implementing an assigned Trello card | Focused changes, verification against the criteria, and a PR-ready summary. |
| [job-hunter-review](.agents/skills/job-hunter-review/SKILL.md) | Reviewing a PR or diff | Prioritized findings with evidence and any checks the reviewer could not perform. |

For agent-assisted work, record the agent's task, specification revision, verification before and after the change, review findings, and human decisions in the PR. Link the CI run and identify simulated integrations. Use synthetic data and controlled recipients for application tests. See the [development workflow](docs/PRODUCT.md#agent-assisted-development-workflow).

Use the [skill guide](docs/SKILLS.md) to choose specialist skills for a card and the [PR template](.github/PULL_REQUEST_TEMPLATE.md) when opening a PR.
