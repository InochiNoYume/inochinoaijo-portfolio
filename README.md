# INOCHI® — Independent Creative Archive

**Design with purpose. Create with identity.**  
*Diseño con intención. Creo con identidad.*

INOCHI is an independent, bilingual creative portfolio focused on clothing design, decoration, visual exploration and the creative process. It is conceived as a personal creative archive: industrial precision meets fashion-editorial composition and bold experimental graphic design.

> INOCHI is an independent personal project. It is not affiliated with, endorsed by, or representative of Naramo Nuclear Plant or any other organization.

## Project status

**Current phase:** 01 — Planning and documentation  
**Implementation status:** Not started  
**Default language:** English  
**Additional language:** Spanish

No external services, production credentials, paid subscriptions or deployments have been configured.

## Creative direction

- **Art direction:** Industrial × Fashion
- **Experimentation:** Bold, with clear navigation and readable content
- **Core palette:** Graphite Black `#111311`, Nuclear Green `#C8FF36`, Industrial White `#E8EAE5`, Concrete Grey `#777D78`, Steel Dark `#292E2B`, Archive Paper `#D5D0C4`
- **Visual language:** asymmetric editorial grids, technical annotations, project identifiers, measurement marks, varied image proportions and intentional negative space
- **Avoid:** generic portfolio templates, decorative gradients, excessive rounded cards, fake project imagery and fabricated experience

## Planned experience

- Bilingual public portfolio at `/en/` and `/es/`
- Clothing design and decoration project collections
- Case studies documenting research, sketches, decisions and outcomes
- Creative process, skills and truthful experience sections
- Contact form with private message handling
- Private content-management area at `/admin/`
- INOCHI AI creative assistant, restricted to public portfolio information
- Privacy, credits, custom 404 and maintenance pages

## Language preference

English is the default. Visitors can explicitly choose English or Spanish. The first-party `inochi_language` cookie stores only that choice for 365 days (`en` or `es`). Explicit locale routes take precedence for the page being viewed; a saved preference is used for the root entry. Browser language may be used for a subtle suggestion, never as a silent override. The site must remain usable if cookies are disabled.

No analytics or advertising cookies are enabled by default. Any future non-essential tracking requires a separate review and consent design appropriate to applicable law.

## Planned technology

- Astro + TypeScript for the static-first public site
- Cloudflare Pages for hosting and Cloudflare Workers for backend endpoints
- Supabase for PostgreSQL, Auth, Storage and row-level security
- Gemini API through a Cloudflare Worker for the assistant
- Resend for transactional notifications, subject to domain and quota review
- GitHub Actions, Playwright, Lighthouse and axe for quality checks

This stack is a proposal, not a claim that accounts or services already exist. Verify current pricing, limits, terms and eligibility before setup. No paid service may be activated without explicit approval.

## Documentation

- [Visual identity and design system](docs/design.md)
- [Architecture](docs/architecture.md)
- [Database model](docs/database.md)
- [Security and privacy](docs/security.md)
- [Deployment plan](docs/deployment.md)
- [Content standards](docs/content-guidelines.md)
- [Roadmap](docs/roadmap.md)

## Permanent project principles

1. Keep INOCHI distinctive; do not turn it into a generic template.
2. Never fabricate projects, clients, qualifications or work history.
3. Keep English and Spanish content in parity.
4. Never expose secrets or private contact messages.
5. Do not persist AI conversations.
6. Preserve original image quality.
7. Design and test for mobile, tablet and desktop.
8. Document significant technical and visual decisions.
9. Keep the identity independent from external organizations.
10. Prioritize real creative work over decorative effects.

## Getting started

The repository is currently in its planning stage. Implementation instructions will be added with the initial Astro application in a later phase. See [the roadmap](docs/roadmap.md) for the sequence and acceptance criteria.
