# williamblackie.com

Source for [William Blackie’s portfolio and blog](https://williamblackie.com).
The site uses the Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4
and MDX.

## Run locally

Use **Node.js 24** and Corepack. If you use nvm, run `nvm use` in the
repository root to select the version in [`.nvmrc`](.nvmrc). Corepack reads
the pnpm version and SHA-512 checksum from [`package.json`](package.json).

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm run dev
```

Open [localhost:3000](http://localhost:3000) or go straight to the
[article previews](http://localhost:3000/articles). The site runs and
builds without an `.env.local` file.

## Edit the site

| What to change                           | Where to edit                                                                                         |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Homepage copy and photos                 | [HomeContent.tsx](src/components/HomeContent.tsx)                                                     |
| Work history and project listings        | [profile-content.ts](src/lib/profile-content.ts)                                                      |
| About, projects and tech pages           | [About](src/app/about/page.tsx), [Projects](src/app/projects/page.tsx), [Tech](src/app/tech/page.tsx) |
| Site URL, profile links and metadata     | [site.ts](src/lib/site.ts) and [metadata.ts](src/lib/metadata.ts)                                     |
| Colours and typography                   | [src/static/css](src/static/css)                                                                      |
| MDX components, code blocks and diagrams | [mdx-components.tsx](mdx-components.tsx)                                                              |

## Write and publish an article

1. Create `src/content/articles/<slug>/page.mdx`. Copy an [existing article](src/content/articles/django-typing-typevar-abstractuser/page.mdx) to keep the metadata exports and `ArticleLayout` wrapper.
2. Update the title, description, author, date (`YYYY-MM-DD`) and tags. Set `path` to `/articles/<slug>` using the directory name.
3. Keep `is_draft: true` while writing. Preview the page at `/articles/<slug>` and its Markdown version at `/articles/<slug>.md` with `pnpm run dev`.
4. When ready to publish, set `is_draft: false` and rebuild. The article index, RSS feed (`/feed.xml`), sitemap (`/sitemap.xml`) and Markdown exports (`/llms.txt` and `/llms-full.txt`) pick up the article automatically.

In production, draft URLs return 404. If every article is a draft, the
production blog shows an empty state even when the development blog has posts.
The [article loader](src/lib/articles.ts) handles visibility, sorting and
reading time.

## Check changes

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `pnpm run check`    | Run ESLint, TypeScript and Prettier checks     |
| `pnpm run lint:fix` | Apply automatic ESLint fixes                   |
| `pnpm run format`   | Format files with Prettier                     |
| `pnpm audit`        | Check locked dependencies for known advisories |
| `pnpm run build`    | Build the production site                      |
| `pnpm run start`    | Serve the last production build                |

To preview production locally, stop the development server, then run
`pnpm run build && pnpm run start`. Run `make help` for the available
[Make targets](Makefile).

The [pre-commit hook](.husky/pre-commit) runs lint-staged.
[GitHub Actions](.github/workflows/checks.yml) checks pull requests and
pushes to `main`. It rejects competing lockfiles, audits for high and
critical advisories, installs from the frozen lockfile, runs `pnpm run check`
and builds the site.

## Update dependencies

Use `pnpm add <package>` for runtime dependencies or `pnpm add -D <package>`
for development tools. Commit `package.json` and `pnpm-lock.yaml` together.
[Renovate](renovate.json) pins npm updates, waits two days and has automerge
enabled.

The [pnpm policy](pnpm-workspace.yaml) enforces a 48-hour release delay,
blocks non-registry transitive dependencies and rejects drops in publisher
trust. The only trust exception is `langium@3.3.1`, pinned by the diagram
parser. Remove the exception when the parser no longer requires it.

If pnpm blocks a new dependency build script, inspect the script and test
whether the package works without it. Record the decision in `allowBuilds`.
Limit any approval to the exact version reviewed.

## Optional integrations

**Article comments** use [Giscus](https://giscus.app). Copy the repository
and category values from its setup form into `.env.local`. All four values
are required for the [comments component](src/components/Comments.tsx) to render.

```dotenv
NEXT_PUBLIC_GISCUS_REPO=owner/repo
NEXT_PUBLIC_GISCUS_REPO_ID=your-repository-id
NEXT_PUBLIC_GISCUS_CATEGORY=General
NEXT_PUBLIC_GISCUS_CATEGORY_ID=your-category-id
```

**Sentry** uses `SENTRY_DSN` for server and edge error reporting. To upload
source maps, configure `SENTRY_ORG`, `SENTRY_PROJECT` and `SENTRY_AUTH_TOKEN`
in the build environment. Keep the token in a secret store.
