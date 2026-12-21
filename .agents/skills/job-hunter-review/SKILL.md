---
name: job-hunter-review
description: Review a Job Hunter pull request or diff against its Trello card acceptance criteria. Report reproducible findings and verification gaps for the assigned teammate.
---

Read [AGENTS.md](../../../AGENTS.md), the linked card or its details in the task brief, and the review step in the [team workflow](../../../CONTRIBUTING.md#workflow). Inspect the actual diff and affected callers. Check the required behavior and relevant failure cases, and reproduce important claims when practical.

When commit subjects are available, check the [commit message format and emoji list](../../../CONTRIBUTING.md#commit-messages) and flag mismatches. Return a review report ordered by severity. Include file and line, user impact, and evidence for each code finding. State which checks ran and which gaps remain. The card owner applies fixes and the assigned teammate decides whether to approve.
