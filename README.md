# Job Hunter

Job Hunter helps applicants turn notes, documents, and projects into a profile backed by evidence. The v1 workflow discovers openings in Vietnam, prepares a tailored CV for each job, submits approved applications through supported channels, and tracks responses. See [the current workspace](#product-frontend) for the features available locally.

Vietnamese is the default product language. Project documentation is written in English.

## Getting started

1. Use the [contribution guide](CONTRIBUTING.md) for assigning work in Trello, implementation, review, and release.
2. Read the [v1 product specification](docs/PRODUCT.md) for scope, agent roles, and acceptance criteria. See the [system diagrams](docs/PRODUCT.md#system-design-and-diagrams) and [proposed data model](docs/PRODUCT.md#proposed-postgresql-data-model) for the design.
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

Run `pnpm dev` for the application at [localhost:3000](http://localhost:3000) and `pnpm dev:official` for the official website at [localhost:3001](http://localhost:3001). To use the **Mở ứng dụng** link locally, run both commands in separate terminals.

### Local accounts

Copy `apps/web/.env.example` to `apps/web/.env.local`. Set `DATABASE_URL` to your PostgreSQL database, generate a unique `BETTER_AUTH_SECRET` with `openssl rand -hex 32`, and set `APP_ORIGIN` to the exact web application origin. Apply the schema migration before signing in.

```sh
pnpm --filter @job-hunter/web db:migrate
```

Users create an email and password account at `/sign-up`, then sign in at `/sign-in`. Passwords must be at least 15 characters. The current flow uses email as the sign-in identifier and leaves email verification disabled.

At `/settings/account`, open **Chỉnh sửa tài khoản** to edit the display name and preview an avatar. Select the avatar to choose a JPEG, PNG, or WebP image up to 2 MB and 16 megapixels. Select **Lưu** to apply changes or **Hủy** to discard them. The server stores a square WebP thumbnail in the account's image field. Removing the image restores the default avatar. Under **Cài đặt tài khoản**, expand **Đổi mật khẩu** and enter the current password to set a new one. Changing the password signs out other sessions.

An operator with database access can also create an account. Run the following in Bash and enter the password at the prompt.

```bash
IFS= read -r -s -p 'Password: ' account_password
printf '\n'
printf '%s' "$account_password" | pnpm --filter @job-hunter/web auth:create-account user@example.com "Example User"
unset account_password
```

Use the same database URL, secret, and application origin in the production web app's environment. Point the application at a migrated database before starting it.

### Product frontend

Sign in at `/sign-in` to open the workspace at `/`. At `/profile`, upload PDF, PNG, DOCX, UTF-8 TXT, or Markdown sources up to 5 MB each. The first upload creates a profile with the account name and an empty summary if the applicant has no saved profile. You can download the profile as JSON, rename or download source files, and delete them. Deleting a profile also deletes its source documents. The current job search, fact review, and CV screens use sample data. CV approval and download controls demonstrate the workflow in browser state.

Select a source to open `/profile/<filename>`. Files with the same name use an `id` query parameter to distinguish them. Edit Markdown, TXT, and DOCX in the browser and save with the **Lưu** button or Ctrl+S (Cmd+S on macOS). PDF and PNG are read-only. The server checks the session, ownership, and file version before saving edits.

Add workspace screens under `apps/web/app/(workspace)/` and account screens under `apps/web/app/(auth)/`. Use `@/components/ui` for shared controls, `PageHeading` for screen titles, and the existing semantic brand tokens. The shadcn/ui configuration is in `apps/web/components.json`.

Call `requireUser()` from `apps/web/lib/auth.ts` in each workspace page. Next.js can reuse the workspace layout during navigation. Profile and document queries use the authenticated account ID as the owner and apply it to every lookup and mutation.

Open Settings from the account menu or visit `/settings`. The sidebar groups Account, Usage, Billing, and Trash under the account heading, and Automation, Appearance, Developer, and Help under the application heading. Appearance and agent preferences are stored in the browser. Usage and billing show synthetic subscription data.

Open Help from the account menu or Settings at `/settings/help`. It links to the user guide at `/settings/help/guide` and the demo policy at `/settings/help/policy`. The contact form opens a draft in the user's email app. Set `NEXT_PUBLIC_SUPPORT_EMAIL` at build time to prefill the support address. Otherwise the user can enter a recipient in the form.

## Verify and build

```sh
pnpm lint
pnpm format:check
pnpm test
pnpm build
```

`pnpm build` builds both apps. Use `pnpm --filter @job-hunter/web build` or `pnpm --filter @job-hunter/official build` to build one app. Stop the development servers before using `pnpm start` and `pnpm start:official` to preview their production builds on the same ports. GitHub Actions runs the checks and smoke-tests both builds on pull requests and pushes to `main`.

To run the two-account ownership test locally, start the web app with an isolated, migrated PostgreSQL database. Export the same `DATABASE_URL` and `BETTER_AUTH_SECRET` for the test process, then run `PROFILE_TEST_ORIGIN=http://localhost:3000 pnpm test tests/profile-ownership.test.ts`. This test provisions synthetic accounts and is also run in CI.

Set the public origins at build time for production. `APP_ORIGIN` sets the link from the official website and the base URL for the app's metadata. `OFFICIAL_ORIGIN` sets the base URL for the official website's metadata. For local overrides, put the values in the `.env.local` file of the app that reads them.

```sh
APP_ORIGIN=https://app.example.com OFFICIAL_ORIGIN=https://example.com pnpm build
```
