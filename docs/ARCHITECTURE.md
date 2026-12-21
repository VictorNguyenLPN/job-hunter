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
| Document input and CV export | `pdfjs-dist` extracts text from PDFs. Accept TXT and Markdown input. Render CV revisions as Markdown (`.md`) or LaTeX (`.tex`) from server-side templates. [PDF.js](https://github.com/mozilla/pdf.js) |
| Job search and background work | Brave Search API for primary discovery and Tavily Search as a configurable fallback. `pg-boss` runs document processing and scheduled search refreshes with PostgreSQL. [Brave Web Search](https://api-dashboard.search.brave.com/documentation/services/web-search) · [Tavily Search](https://docs.tavily.com/documentation/api-reference/endpoint/search) · [pg-boss](https://github.com/timgit/pg-boss) |
| Testing and evaluation | Vitest, an isolated PostgreSQL test database, Playwright, and labeled Gemini evaluation fixtures. Use fixed model and search responses in automated application tests. |
| CI/CD and hosting | GitHub Actions builds and tests, and GHCR stores images tagged by commit. Deploy with Docker Compose and Caddy. Use Pino for structured logs and `pg_dump` for PostgreSQL backups. [Caddy HTTPS](https://caddyserver.com/docs/automatic-https) |

## Vietnam job search

1. Build server-side queries from the selected role, location, and skills. Target TopCV (`topcv.vn`), VietnamWorks (`vietnamworks.com`), public Facebook posts (`facebook.com`), LinkedIn Jobs (`linkedin.com`), and Indeed Vietnam (`vn.indeed.com`). Keep profile documents and account identifiers out of search queries.
2. Query Brave Web Search with site filters. If enabled, use Tavily with domain filters when the primary search fails or returns no eligible results. Keep the source domain and result URL with each posting.
3. Normalize posting URLs, remove tracking parameters, and deduplicate by canonical URL or a stable source posting ID. Display eligible public results with source links. Let users paste the job description when a result lacks enough detail. Store user-entered job descriptions and application records in PostgreSQL. Persist provider result data only when the provider plan permits retention. [Brave Search API help](https://api-dashboard.search.brave.com/documentation/resources/help-feedback)

## CV revisions and export

- Keep a single structured CV revision with links to confirmed profile facts. Gemini extracts facts from sources, matches facts to job requirements, and proposes text from confirmed facts. The server validates the referenced fact IDs.
- Check ownership and approval for the current revision and destination before either download. Render both formats from that revision. Escape user-provided content for each format and preserve Vietnamese characters in UTF-8. The LaTeX option downloads a `.tex` source file.

## Architecture decisions

For each decision, record the problem, constraints, alternatives, selected option, owner, and verification steps. Link the decision from the Trello cards it affects.

### Public website and application hosting

The two hosts need independent builds so the team can work on the public website and the authenticated product in parallel. The project owner chose two apps in the existing repository to retain shared brand and tooling. The alternatives were hostname-based routing in a single app and separate repositories.

Verify that each build starts independently, the public website links to the application origin, and each deployment serves its assigned hostname.
