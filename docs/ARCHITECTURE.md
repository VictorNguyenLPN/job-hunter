# Architecture

Job Hunter uses a single pnpm workspace with two independently built Next.js apps. `apps/official` serves the public website on the main domain. `apps/web` serves the authenticated product and its API routes on `app.<domain>`. The application and background worker use PostgreSQL for persistent application data.

Caddy routes each hostname to its own build. The public website links to the application origin. The application serves its API and keeps session cookies scoped to its own host.

## Tech Stack

| Area | Technology |
| --- | --- |
| Runtime and tooling | Node.js 24 LTS, pnpm, TypeScript, Oxlint, and Prettier. |
| Frontend | Next.js App Router, React, Tailwind CSS, and shadcn/ui. The interface defaults to Vietnamese. [Next.js](https://nextjs.org/docs/app/getting-started/deploying) · [shadcn/ui](https://ui.shadcn.com/docs/installation/next) |
| Backend and auth | Next.js Route Handlers with Zod validation. Better Auth stores accounts and sessions in PostgreSQL. Resend delivers account verification and password reset emails. [Better Auth](https://better-auth.com/docs/integrations/next) · [Resend](https://resend.com/docs/send-with-nodejs) |
| Database and files | PostgreSQL 17, Drizzle ORM, Drizzle Kit, and `pg`. Keep uploaded file bytes in `bytea`, extracted text in relational records, and structured CV revision content in `jsonb`. [Drizzle PostgreSQL](https://orm.drizzle.team/docs/get-started-postgresql) · [PostgreSQL `bytea`](https://www.postgresql.org/docs/17/datatype-binary.html) |
| AI | Google Gemini API through `@google/genai`. Use Gemini 3.1 Flash-Lite (`gemini-3.1-flash-lite`) with structured JSON output. Validate responses with Zod. [Gemini model](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite) · [Structured output](https://ai.google.dev/gemini-api/docs/structured-output) |
| Document input and CV export | `pdfjs-dist` extracts text from PDFs. Accept TXT, Markdown, pasted notes, accessible GitHub repositories, and article URLs. Render each approved CV as PDF, Markdown (`.md`), and LaTeX (`.tex`) from the same structured content. [PDF.js](https://github.com/mozilla/pdf.js) · [GitHub repository contents](https://docs.github.com/en/rest/repos/contents) |
| Job search and background work | Brave Search API for primary discovery and Tavily Search as a configurable fallback. `pg-boss` runs document processing, scheduled discovery, CV preparation, submission, and tracking with PostgreSQL. [Brave Web Search](https://api-dashboard.search.brave.com/documentation/services/web-search) · [Tavily Search](https://docs.tavily.com/documentation/api-reference/endpoint/search) · [pg-boss](https://github.com/timgit/pg-boss) |
| Application channels | Use Gmail for the first end-to-end integration. Check sending and tracking permissions independently. Support other channels according to their authorized capabilities. [Gmail scopes](https://developers.google.com/workspace/gmail/api/auth/scopes) · [Mailbox updates](https://developers.google.com/workspace/gmail/api/guides/push) |
| Testing and evaluation | Vitest, an isolated PostgreSQL test database, Playwright, and labeled Gemini evaluation fixtures. Use fixed model and search responses in automated application tests. |
| CI/CD and hosting | GitHub Actions builds and tests, and GHCR stores images tagged by commit. Deploy with Docker Compose and Caddy. Use Pino for structured logs and `pg_dump` for PostgreSQL backups. [Caddy HTTPS](https://caddyserver.com/docs/automatic-https) |

## Vietnam job search

1. Build server-side queries from the selected role, location, and skills. Target employer career pages, Threads, TopCV (`topcv.vn`), VietnamWorks (`vietnamworks.com`), public Facebook posts (`facebook.com`), LinkedIn Jobs (`linkedin.com`), and Indeed Vietnam (`vn.indeed.com`). Keep profile documents and account identifiers out of search queries.
2. Query Brave Web Search with site filters. If enabled, use Tavily with domain filters when the primary search fails or returns no eligible results. Keep the source domain and result URL with each posting.
3. Scan connected sources in pages and save checkpoints per source. Show incomplete scans and continue with other sources. Access social feeds only through authorized integrations. [Facebook Page feed](https://developers.facebook.com/docs/graph-api/reference/page/feed/) · [Threads keyword search](https://developers.facebook.com/documentation/threads/keyword-search) · [LinkedIn automation policy](https://www.linkedin.com/help/linkedin/answer/a1341543)
4. Accept additional job links separated by semicolons or line breaks. Validate each link and redirect on the server. Restrict requests to public HTTP and HTTPS destinations. Offer manual entry when the posting is inaccessible or incomplete.
5. Normalize posting URLs and deduplicate by canonical URL or a stable source posting ID. Merge confirmed cross-postings into one opening per applicant. Preserve existing drafts, decisions, and submission history. Store provider results only when the provider permits retention. [Brave Search API help](https://api-dashboard.search.brave.com/documentation/resources/help-feedback)

## CV revisions and export

- Keep one structured CV per application package revision, with links to confirmed facts. Gemini extracts facts, matches requirements, and proposes text. Validate the referenced facts and their ownership on the server.
- Bind approval to the package revision, channel, sending account, and exact destination. Check the current approval before each download or dispatch. Changes to the approved package require a new revision and approval.
- Render PDF, Markdown, and LaTeX from the same approved CV. Preserve Vietnamese characters and escape user input for each format. Check PDF text selection, pagination, and the destination's file size limit.

## Submission and tracking

The [v1 workflow](PRODUCT.md#application-workflow) and [proposed PostgreSQL model](PRODUCT.md#proposed-postgresql-data-model) define the target behavior. The [current workspace](../README.md#product-frontend) uses sample CVs and browser state.

1. Save the owner's approval and enqueue its job together. Before dispatch, recheck ownership, the current revision, evidence, channel permissions, and prior attempts. Reserve one attempt atomically for the application.
2. Send the approved package through the selected channel. Record the provider reference. If the result is uncertain, reconcile it before retrying. Keep fully autonomous submission disabled on the server.
3. Keep delivery status independent of recruitment progress. Match responses using the connected account and provider references. Preserve the last confirmed status when a response is ambiguous.
4. Route unsupported operations to **Needs action**. Google Forms REST cannot submit responses. Greenhouse requires a job board API key for submission. Zalo OA OpenAPI supports business accounts. [Google Forms](https://developers.google.com/workspace/forms/api/guides/compare-rest-apps-script) · [Greenhouse](https://docs.greenhouse.io/job-board.html#authentication) · [Zalo OA](https://oa.zalo.me/home/function/extension)

## Architecture decisions

For each decision, record the problem, constraints, alternatives, selected option, owner, and verification steps. Link the decision from the Trello cards it affects.

### Public website and application hosting

The two hosts need independent builds so the team can work on the public website and the authenticated product in parallel. The project owner chose two apps in the existing repository to retain shared brand and tooling. The alternatives were hostname-based routing in a single app and separate repositories.

Verify that each build starts independently, the public website links to the application origin, and each deployment serves its assigned hostname.

### Application revisions and delivery

The proposed v1 model keeps immutable approved packages and a separate submission history. A mutable CV alone would lose the exact content and destination the applicant authorized. A single status would also obscure the difference between a successful send and a recruiter response.

The project owner reviews the [proposed data model](PRODUCT.md#proposed-postgresql-data-model) before schema implementation. Verify the design with P05, P11–P17, including a lost provider response and an evidence change while a send is queued. Select the PDF renderer and channel integrations during implementation.
