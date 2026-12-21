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

## Run locally

Use Node.js 24 LTS and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The initial page runs without a database or API keys.

```sh
pnpm lint
pnpm format:check
pnpm test
pnpm build
pnpm start
```

Stop the development server before starting the production build on the same port. Set `APP_ORIGIN` to the public origin at build time for a deployed site's link previews. GitHub Actions runs the checks and starts the production build on PRs and pushes to `main`.
