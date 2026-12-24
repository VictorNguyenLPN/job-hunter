# Agent skills

Start with [job-hunter-implement](../.agents/skills/job-hunter-implement/SKILL.md) for a Trello card and [job-hunter-review](../.agents/skills/job-hunter-review/SKILL.md) for a PR. Codex and Antigravity follow the same [repository instructions](../AGENTS.md). Add relevant skills according to the [tech stack](ARCHITECTURE.md#tech-stack) and the work on the card.

## Skills by task

| Task | Skill or reference |
| --- | --- |
| React, Next.js, and components | `vercel-react-best-practices` and `shadcn`. [Vercel React skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) · [shadcn skill](https://ui.shadcn.com/docs/skills) |
| Design or review an interface | `frontend-design` for new screens and `web-design-guidelines` for accessibility, forms, and reviews. [Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) · [Web Design Guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) |
| API, access control, and uploads | `api-design-principles` and the OWASP checklists for access to profiles, files, and CV exports. [API Design Principles](https://github.com/wshobson/agents/blob/main/plugins/backend-development/skills/api-design-principles/SKILL.md) · [Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [File Upload](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) |
| Schema, queries, and migrations | `supabase-postgres-best-practices` and the Drizzle documentation for the pinned version. [Postgres skill](https://github.com/supabase/agent-skills/blob/main/skills/supabase-postgres-best-practices/SKILL.md) · [Drizzle](https://orm.drizzle.team/docs/get-started-postgresql) |
| Gemini integration and prompt changes | `gemini-api-dev` for the SDK and response schemas. Use the product's labeled fixtures to check evidence, dates, roles, and figures after prompt or model changes. [Gemini API skill](https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md) · [Product evaluation](PRODUCT.md#product-evaluation) |
| Browser verification | `playwright-cli` for UI checks on the profile, bulk link import, batch approval, all three CV download formats, submission, and tracking. [Playwright CLI](https://github.com/microsoft/playwright-cli/blob/main/skills/playwright-cli/SKILL.md) |

## Concise code, responses, and docs

- **`ponytail`** for the smallest complete implementation. Reuse existing code and verify the affected behavior. [Ponytail](https://github.com/DietrichGebert/ponytail)
- **`caveman` in Lite mode** for short status and debug replies when requested. For regular replies, give the result, verification, and material gaps. [Caveman](https://github.com/JuliusBrussee/skills/blob/main/skills/caveman/SKILL.md)
- **`documentation-and-adrs`** for concise English documentation. Put the decision or action first and include enough context to use it. [Documentation and ADRs](https://github.com/addyosmani/agent-skills/blob/main/skills/documentation-and-adrs/SKILL.md)

Use the Trello card, relevant specification sections, affected modules, and focused test output as context. Load the skill needed for each stage of the task.
