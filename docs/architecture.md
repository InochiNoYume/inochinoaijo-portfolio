# Application Architecture

## 1. Status

This document describes the proposed architecture. No cloud services, database, API keys, production environment or deployment have been configured yet.

## 2. High-level design

```text
Visitor
  └── Astro public site (/en/ and /es/)
        ├── Published portfolio content
        ├── Language preference
        ├── Contact form
        │     └── Cloudflare Worker
        │           ├── Validation / anti-spam / rate limits
        │           ├── Supabase private message storage
        │           └── Optional Resend notification
        └── INOCHI AI interface
              └── Cloudflare Worker
                    └── Gemini API (public portfolio context only)

Administrator
  └── /admin/
        └── Supabase Auth
              ├── PostgreSQL + RLS
              └── Storage
```

## 3. Frontend

Astro + TypeScript, static-first. Use semantic HTML, CSS and small JavaScript modules. Do not introduce a large client framework unless a concrete interaction requires it.

Planned route families:
- `/en/` — English (default)
- `/es/` — Spanish
- `/admin/` — private CMS entry
- Localized portfolio and informational routes beneath each locale

Keep locale-aware content and metadata consistent. Use canonical URLs and `hreflang` only when corresponding translations exist.

## 4. Backend

Cloudflare Workers are proposed for:
- Contact form validation and submission.
- Anti-spam and rate limiting.
- Gemini API requests.
- Any server-side operation requiring secrets.

Never expose API keys, Supabase service-role credentials or privileged tokens in browser code.

## 5. Data services

Supabase is proposed for PostgreSQL, Auth, Storage and RLS. Public visitors should only be able to read published portfolio content and public media. Administrative operations require authenticated authorization and database policies.

## 6. AI boundary

INOCHI AI may explain public portfolio content, find published projects, answer general design questions and support English practice. It must not access CMS administration, drafts, private contact messages, secrets or unpublished records. Chat history remains in page memory only and is not persisted.

## 7. External services

Potential services: Cloudflare, Supabase, Gemini and Resend. Before creating or connecting accounts, verify current terms, age/guardian requirements, free-tier limits, data processing terms and likely costs. Do not bypass age restrictions or activate paid plans without explicit approval.

## 8. Environments

Plan separate development and production configuration. Use environment variables and platform secrets for credentials. Keep `.env.example` limited to placeholder names and dummy values. Production data must not be copied into public test fixtures.

## 9. Reliability

Every external integration needs:
- Explicit timeout and error handling.
- Safe user-facing failure messages.
- Server-side validation.
- Rate limits where appropriate.
- Logging that excludes secrets and message contents unless specifically justified.
- Tests for unavailable services and malformed input.
