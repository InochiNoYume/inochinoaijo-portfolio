# Deployment Plan

## 1. Current state

No deployment has been created. No Cloudflare Pages project, Worker, Supabase project, custom domain or production secret is configured.

## 2. Proposed hosting

- Public Astro site: Cloudflare Pages.
- Server endpoints: Cloudflare Workers.
- Database, Auth and media: Supabase.
- Source control and CI: GitHub Actions.

Confirm current product limits, pricing, terms and eligibility before connecting services. A custom domain may have a registration cost; do not assume it is free.

## 3. Environments

Maintain development and production environments with separate credentials and data. Do not use real visitor messages in development fixtures.

## 4. Build and release gates

Before deployment:
1. Install dependencies from the lockfile.
2. Run formatting/lint checks where configured.
3. Run TypeScript checks.
4. Build the Astro site.
5. Run unit and end-to-end tests.
6. Run accessibility checks.
7. Check locale parity and internal links.
8. Review secrets, headers, caching and RLS.
9. Inspect mobile, tablet and desktop layouts.
10. Confirm privacy copy and contact handling.

## 5. Secrets

Use Cloudflare platform secrets and Supabase configuration for production. Keep local values in an ignored environment file. Commit only a sanitized `.env.example`.

## 6. Rollback and monitoring

Document how to restore a previous successful deployment. Avoid logging sensitive form contents or credentials. Monitor build failures, Worker errors and unexpected usage without introducing analytics cookies by default.
