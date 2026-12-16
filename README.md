# [williamblackie.com](https://williamblackie.com)

My site and blog. Built with Next.js, MDX and Tailwind CSS.

## Running it locally

I use Node 26 and pnpm 12. No environment variables needed.

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm check` before pushing.
To test the production build, run `pnpm build && pnpm start`.

## Writing a post

Copy an [existing post](src/content/articles/m2m-django-admin/page.mdx) to
`src/content/articles/<slug>/page.mdx`. The folder name sets the URL.

Keep `is_draft: true` to [preview it locally](http://localhost:3000/articles).
Set it to `false` to publish on the next build.

## Dependencies

[pnpm](pnpm-workspace.yaml) waits two days for new releases and blocks
unapproved build scripts. Run `pnpm audit` to check for known issues.
