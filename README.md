# Job Hunter

Job Hunter helps final-year students and recent graduates turn notes, documents, and projects into a profile backed by evidence. Users search for jobs in Vietnam, tailor a CV to the job description, and approve the final version before downloading it in Markdown or LaTeX and submitting it themselves.

Vietnamese is the default product language. Project documentation is written in English.

## Getting started

1. Use the [contribution guide](CONTRIBUTING.md) for assigning work in Trello, implementation, review, and release.
2. Read the [product specification](docs/PRODUCT.md) for scope, user flows, and acceptance criteria.
3. Open the repository root in Codex or Antigravity. Both use [AGENTS.md](AGENTS.md) and the [skill guide](docs/SKILLS.md).
4. Use the [frontend design standard](docs/BRAND.md) for the identity, theme tokens, layout, and interaction patterns.

## Tech Stack

See the [tech stack reference](docs/ARCHITECTURE.md#tech-stack).

## Workspace

| Directory                        | Purpose                                                                | Production host   |
| -------------------------------- | ---------------------------------------------------------------------- | ----------------- |
| [`apps/official`](apps/official) | Public website that introduces Job Hunter and links to the application | `example.com`     |
| [`apps/web`](apps/web)           | Next.js application and its server routes                              | `app.example.com` |
| [`assets/brand`](assets/brand)   | Shared theme and appearance defaults                                   | Both              |

## Run locally

Use Node.js 24 LTS and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
```

Run `pnpm dev` for the application at [localhost:3000](http://localhost:3000) and `pnpm dev:official` for the official website at [localhost:3001](http://localhost:3001). To use the **Mở ứng dụng** link locally, run both commands in separate terminals. The initial pages run without a database or API keys.

## Verify and build

```sh
pnpm lint
pnpm format:check
pnpm test
pnpm build
```

`pnpm build` builds both apps. Use `pnpm --filter @job-hunter/web build` or `pnpm --filter @job-hunter/official build` to build one app. Stop the development servers before using `pnpm start` and `pnpm start:official` to preview their production builds on the same ports. GitHub Actions runs the checks and smoke-tests both builds on pull requests and pushes to `main`.

Set the public origins at build time for production. `APP_ORIGIN` sets the link from the official website and the base URL for the app's metadata. `OFFICIAL_ORIGIN` sets the base URL for the official website's metadata. For local overrides, put the values in the `.env.local` file of the app that reads them.

```sh
APP_ORIGIN=https://app.example.com OFFICIAL_ORIGIN=https://example.com pnpm build
```
