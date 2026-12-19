# [williamblackie.com](https://williamblackie.com)

My site and blog. Built with Next.js, MDX and Tailwind CSS.

## Running it locally

Start with Make and [mise](https://mise.jdx.dev/). Mise installs Node 26, npm
and Corepack from [mise.toml](mise.toml). Corepack runs the pnpm version
pinned in [package.json](package.json). No environment variables needed.

```sh
make install
make dev
```

Open [localhost:3000](http://localhost:3000). Run `make check` before pushing.
To test the production build, run `make build && make start`.

## Writing a post

Copy an [existing post](src/content/articles/m2m-django-admin/page.mdx) to
`src/content/articles/<slug>/page.mdx`. The folder name sets the URL.

Keep `is_draft: true` to [preview it locally](http://localhost:3000/articles).
Set it to `false` to publish on the next build.

## Dependencies

[pnpm](pnpm-workspace.yaml) waits two days for new releases and blocks
unapproved build scripts. Run `make audit` to check for known issues.
