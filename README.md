# williamblackie.com

My personal website and blog site built with Next.js, MDX, and Tailwind CSS.

<!-- toc -->

- [Stack](#stack)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Development](#development)
- [Commands](#commands)
- [Dependency updates](#dependency-updates)
- [Content layout](#content-layout)

<!-- tocstop -->

## Stack

- Node 24
- Next.js `16`
- React `19`
- TypeScript
- Tailwind CSS

## Prerequisites

Use Node.js 24 (see `.nvmrc`) and Corepack. The `packageManager` field in
`package.json` pins pnpm and its SHA-512 checksum.

## Setup

```bash
corepack enable pnpm
pnpm install --frozen-lockfile
```

To enable comments, create `.env.local` in the project root.

```bash
NEXT_PUBLIC_SITE_URL=https://www.williamblackie.com
NEXT_PUBLIC_GISCUS_REPO=owner/repo
NEXT_PUBLIC_GISCUS_REPO_ID=R_kgDOExample
NEXT_PUBLIC_GISCUS_CATEGORY=General
NEXT_PUBLIC_GISCUS_CATEGORY_ID=DIC_kwDOExample4CExample
# Optional:
# NEXT_PUBLIC_GISCUS_MAPPING=pathname
# NEXT_PUBLIC_GISCUS_STRICT=0
# NEXT_PUBLIC_GISCUS_REACTIONS_ENABLED=1
# NEXT_PUBLIC_GISCUS_EMIT_METADATA=0
# NEXT_PUBLIC_GISCUS_INPUT_POSITION=top
# NEXT_PUBLIC_GISCUS_LANG=en
```

`repoId` and `categoryId` come from the giscus setup flow:
[https://giscus.app](https://giscus.app)

## Development

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm run dev` | Start the development server |
| `pnpm run check` | Run ESLint, TypeScript, and Prettier checks |
| `pnpm run format` | Format the source |
| `pnpm run build` | Build the production site |
| `pnpm run start` | Serve the production build |
| `pnpm audit` | Check the lockfile for known advisories |

Run `make help` for the equivalent Make targets.

## Dependency updates

Use `pnpm add <package>` or `pnpm add -D <package>` and commit the manifest
and `pnpm-lock.yaml` together. Review changes to dependency sources, integrity
hashes, and installation scripts. Run `pnpm audit`, `pnpm run check`, and
`pnpm run build` before merging.

New releases must be at least 48 hours old. The [pnpm settings](https://pnpm.io/supply-chain-security)
also block non-registry transitive dependencies and check for drops in
publisher trust. The one exception in `pnpm-workspace.yaml` is for the
specific Langium release required by the diagram parser.

Dependency build scripts require an explicit decision. If an install
reports a new script, inspect it and check whether the package works
without it. Deny unnecessary scripts in `allowBuilds`. For a required
script, review and approve only the exact package version.

## Content layout

- `src/content/articles/*/page.mdx` - articles, including development-only drafts
- `src/app/projects/page.tsx` - projects
- `src/app/about/page.tsx` - about
- `src/app/tech/page.tsx` - tech
