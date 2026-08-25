# BMH Bot SDK documentation

Standalone public documentation site for `@bmhien/bot`. The site uses Astro and
deploys as static files to GitHub Pages. It does not import code, credentials,
assets, or server-only documentation from the private application repository.

## Local development

```bash
npm install
npm run dev
```

Run the production checks before pushing:

```bash
npm run check
npm run build
```

## GitHub Pages

1. Create a public repository and copy the contents of this directory to its
   root.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. Push to `main`. `.github/workflows/deploy.yml` checks, builds, and deploys
   the site automatically.

The Astro config derives the project-page base path from `GITHUB_REPOSITORY`,
so it works for both `owner.github.io` and `owner/repository` Pages URLs. Set
`SITE_URL` and `PUBLIC_BASE_PATH` only when using a custom domain or a custom
path.

## Documentation architecture

- `src/data/navigation.ts` is the source of truth for services, categories,
  page order, previous/next navigation, and stable `#/service/page` routes.
- `src/pages/index.astro` contains the static page content. Every documented
  page must have exactly one matching navigation ID.
- `src/scripts/app.ts` owns the client-side docs router, search, page table of
  contents, and accessibility state.
- `src/styles/docs.css` contains the shared responsive documentation UI.

To add a service, register it in `documentationServices`, add its categorized
navigation to `navigationByService`, and then add service-specific page content.
Unavailable services should remain disabled so links never open the wrong
documentation tab.

## Public-content boundary

Keep this repository limited to SDK, editor, and Telegram integration docs.
Infrastructure, billing, storage, deployment, and private runtime architecture
belong in the private application's internal documentation.
