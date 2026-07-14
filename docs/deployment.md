# Deployment

## Platform: Cloudflare Pages

## URL

- Pages production alias: `https://nguyennlt.pages.dev`
- Deployment verified on 2026-07-14: `https://ac3cd3eb.nguyennlt.pages.dev`
- Custom domain: `https://nguyennlt.com` is not attached to the Pages project yet and still serves the previous WordPress/LiteSpeed site.

## Deploy Command

```bash
PUBLIC_SITE_URL=https://nguyennlt.com \
PUBLIC_NEWSLETTER_WORKER_URL=https://api.nguyennlt.com/newsletter \
pnpm build

wrangler pages deploy dist \
  --project-name=nguyennlt \
  --branch=main \
  --commit-hash=<git-sha>
```

## Environment Variables

- `PUBLIC_SITE_URL`
- `PUBLIC_NEWSLETTER_WORKER_URL`
- `PUBLIC_TURNSTILE_SITE_KEY`

Only variable names belong in this document. Values and worker secrets stay in ignored local env files or the deployment platform's secret store.

## Verification

The Pages production alias must return `200` for live routes and generated endpoints. `/about`, `/about/`, `/projects`, and `/projects/` must return exact `301` redirects to `/`.

Production smoke against `https://nguyennlt.com` remains blocked until the custom domain points to Pages. The newsletter smoke also remains blocked until `api.nguyennlt.com` resolves to the newsletter Worker.

## Custom Domain

Connect `nguyennlt.com` and `www.nguyennlt.com` to the `nguyennlt` Pages project during the authorized DNS cutover described in [deployment-guide.md](./deployment-guide.md). Keep WordPress available as the rollback target until post-cutover smoke checks pass.

## Rollback

Use Cloudflare Pages Deployments to promote/redeploy the previous known-good deployment, or rebuild and deploy the prior Git commit. If a DNS cutover has happened and Pages is unhealthy, restore the previous WordPress DNS target according to [deployment-guide.md](./deployment-guide.md).
