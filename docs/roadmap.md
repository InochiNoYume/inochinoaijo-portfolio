# INOCHI — Implementation Roadmap

## Phase 01 — Planning and documentation
- [x] Establish repository foundation.
- [x] Define creative direction and project principles.
- [x] Document architecture, data, security, deployment and content rules.
- [ ] Review and approve the initial documentation.

**Exit criteria:** project scope, visual direction, security boundaries and implementation sequence are clear.

## Phase 02 — Visual system
- [ ] Prototype wordmark and identity applications.
- [ ] Select final typefaces after testing.
- [ ] Define CSS tokens and layout primitives.
- [ ] Build navigation, metadata, buttons, gallery and editorial components.
- [ ] Prototype responsive layouts and motion.
- [ ] Review accessibility and reduced-motion behavior.

## Phase 03 — Public website
- [ ] Set up Astro + TypeScript.
- [ ] Build home, about, portfolio, clothing, decoration and creative-process pages.
- [ ] Add skills, truthful experience, contact, privacy, credits, 404 and maintenance pages.
- [ ] Add project detail pages and accessible galleries.
- [ ] Use honest placeholders until genuine work is ready.

## Phase 04 — Bilingual experience
- [ ] Implement `/en/` and `/es/` routes.
- [ ] English default; complete Spanish translation.
- [ ] Add EN/ES selector.
- [ ] Persist explicit selection in `inochi_language` for 365 days.
- [ ] Respect explicit locale routes and saved root preference.
- [ ] Add localized SEO, canonical and hreflang metadata.

## Phase 05 — Supabase foundation
- [ ] Review provider terms, age/guardian requirements and pricing.
- [ ] Create schema migrations and relationships.
- [ ] Implement and test RLS.
- [ ] Configure Auth and Storage.
- [ ] Add safe seed data only.

## Phase 06 — CMS
- [ ] Private authentication and dashboard.
- [ ] Project CRUD and publication workflow.
- [ ] Translation and media management.
- [ ] Site content and skills management.
- [ ] Private contact-message inbox.

## Phase 07 — Contact system
- [ ] Build accessible form.
- [ ] Add Worker validation, anti-spam and rate limits.
- [ ] Store messages privately.
- [ ] Define retention and deletion behavior.
- [ ] Test errors, abuse limits and privacy boundaries.

## Phase 08 — Email
- [ ] Evaluate Resend quotas, domain requirements and terms.
- [ ] Configure notifications only after approval.
- [ ] Test delivery and failure handling.
- [ ] Avoid exposing private sender addresses unnecessarily.

## Phase 09 — INOCHI AI
- [ ] Build assistant interface.
- [ ] Connect Gemini through a Worker secret.
- [ ] Restrict context to published portfolio content.
- [ ] Implement bilingual behavior, input limits and rate limits.
- [ ] Keep chat history session-only.
- [ ] Test refusals, errors and data boundaries.

## Phase 10 — Quality and optimization
- [ ] Responsive and cross-browser audit.
- [ ] Accessibility audit with axe and manual keyboard checks.
- [ ] Lighthouse and performance review.
- [ ] SEO, link and locale parity checks.
- [ ] Security and privacy audit.
- [ ] Verify image quality and caching rules.

## Phase 11 — Deployment
- [ ] Configure GitHub Actions.
- [ ] Connect approved Cloudflare and Supabase environments.
- [ ] Add secrets securely.
- [ ] Deploy and validate production.
- [ ] Document rollback and operational checks.

## Phase 12 — Portfolio readiness
- [ ] Produce genuine clothing and decoration studies.
- [ ] Photograph and document process.
- [ ] Write accurate English and Spanish case studies.
- [ ] Review the portfolio as a coherent body of work.
- [ ] Prepare a separate presentation/application if needed.

## Release quality gates

A phase is not complete until its work is functionally tested, visually reviewed, responsive, accessible, secure and—where applicable—available in both languages. Never report a test as passed unless it has actually been run.
