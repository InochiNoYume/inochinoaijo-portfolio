# Security and Privacy Requirements

## 1. Core rules

- Never commit API keys, passwords, access tokens, private messages or privileged credentials.
- Never expose Supabase `service_role` or Gemini API keys in frontend bundles.
- Use platform secrets for production credentials.
- Apply server-side validation and least privilege.
- Keep private contact messages and administrator data out of public APIs and caches.

## 2. Authentication and administration

- No public administrator registration.
- Require authenticated, authorized access for CMS operations.
- Use secure session handling and account recovery.
- Enforce authorization in backend/database policies, not only in the interface.
- Review account age and guardian requirements of each provider before account setup; never bypass restrictions.

## 3. Contact form

- Validate every field on the server.
- Add anti-spam protections and rate limits.
- Store messages privately.
- Do not expose message contents in public pages, client-side bundles, analytics or shared caches.
- Define a retention and deletion policy before launch.
- Show clear success and error states without leaking backend details.

## 4. AI assistant

- Use public, published portfolio information only.
- No access to drafts, CMS, private messages, administrator data or secrets.
- Do not persist conversations.
- Cap input size and output/token usage.
- Add rate limits and safe error handling.
- Do not let user-provided text override the assistant's access boundaries.

## 5. Cookies and privacy

The planned `inochi_language` first-party cookie stores only the visitor's explicit language choice:
- Values: `en` or `es`.
- Lifetime: 365 days.
- Purpose: remember interface language.
- No analytics or advertising purpose.

The website must still work when cookies are disabled or cleared. Explicit locale routes should remain usable. Browser language may prompt a suggestion but must not silently override the English default.

Explain this cookie in the privacy/cookie notice. Whether consent is legally required depends on applicable jurisdiction and implementation; review Chilean requirements and any other target jurisdictions before production. If analytics or advertising tools are ever added, assess them separately and implement appropriate consent controls.

## 6. Public personal information

Publish only information necessary for the portfolio. Do not expose private contact details, precise location, school or other unnecessary personal information. Use an alias or public-facing contact channel where appropriate.

## 7. Security checks

- [ ] Secrets absent from Git history and client bundles.
- [ ] RLS tested for anonymous and administrator roles.
- [ ] Private endpoints reject unauthorized requests.
- [ ] Contact submission validates and rate-limits.
- [ ] AI endpoint is restricted to public context.
- [ ] No private response is shared through public caching.
- [ ] Dependency and workflow permissions reviewed.
- [ ] Error messages do not reveal internal details.
