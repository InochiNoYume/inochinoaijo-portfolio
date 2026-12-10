# Database and Storage Plan

## 1. Proposed entities

| Table | Purpose |
|---|---|
| `profiles` | Authorized administrator profile and role metadata |
| `projects` | Stable project identity, category, state, dates and publication status |
| `project_translations` | English and Spanish project content |
| `categories` | Clothing, decoration and visual-study groupings |
| `project_media` | Project images, captions, ordering and media metadata |
| `skills` | Demonstrable skills and proficiency descriptions |
| `skill_translations` | Localized skill names and descriptions |
| `site_content` | Editable localized site sections and biography |
| `contact_messages` | Private visitor messages and workflow status |
| `site_settings` | Restricted site-level settings |

## 2. Relationships

- A project can have multiple translations and media records.
- A project belongs to a category.
- A skill can have multiple translations.
- Site content is keyed by section and locale.
- Contact messages are private and are never exposed through public read policies.

## 3. Project fields

A project should support:
- Stable ID / identifier (for example `IN—001`).
- Category and project type.
- State: `CONCEPT`, `STUDY`, `IN PROGRESS`, `FINAL`.
- Draft/published status.
- Featured flag and display order.
- Creation date and optional completion date.
- Tools/materials, process notes and reflection.
- Separate English and Spanish title, summary and case-study content.

Do not store a project as completed merely because a placeholder record exists.

## 4. Storage

Proposed logical paths:
- `portfolio/projects/`
- `portfolio/clothing/`
- `portfolio/decoration/`
- `portfolio/thumbnails/`
- `portfolio/profile/`

Public read access should be limited to approved published assets. Upload, replacement and deletion require authorized administration. Avoid exposing original private uploads or draft assets.

## 5. Row-level security

Default deny. Add explicit policies:
- Anonymous visitors: read published projects, their translations and approved public media only.
- Administrators: manage authorized content after authentication and role checks.
- Contact messages: no anonymous read access; submission only through the validated server endpoint.
- Settings and profiles: no public access unless a specific field is intentionally published.

Do not rely on hiding admin UI as a security boundary.

## 6. Migrations and seeds

Use version-controlled SQL migrations. Keep seed data clearly labeled as demonstration content and never seed fabricated client work or testimonials. Test RLS policies with anonymous and administrator roles before production.

## 7. Data lifecycle

Define retention, deletion and export behavior before collecting real contact messages. A 90-day retention period may be evaluated, but it must not be promised until implemented and documented.
