# INOCHI® — Visual Identity & Design System

## Art direction
**Industrial × Fashion / Bold Experimental.** INOCHI combines industrial documentation precision with independent fashion publishing. The experiment lives in composition, scale and typography—not confusing navigation.

Two environments: Graphite for the main identity and Archive Paper for occasional editorial sections.

## Brand language
- Wordmark: INOCHI® (graphic treatment only; not a claim of trademark registration).
- Descriptor: Independent Creative Archive.
- EN: Design with purpose. Create with identity.
- ES: Diseño con intención. Creo con identidad.
- Project IDs: IN—001, IN—002, etc.
- Status labels: CONCEPT, STUDY, IN PROGRESS, FINAL.

## Final color tokens
| Token | CSS variable | Hex | Usage |
|---|---|---|---|
| Graphite Black | --graphite | #111311 | Main background |
| Nuclear Green | --nuclear | #C8FF36 | Sparse signal accent |
| Industrial White | --industrial-white | #E8EAE5 | Main text |
| Concrete Grey | --concrete | #777D78 | Secondary text and metadata |
| Steel Dark | --steel | #292E2B | Secondary dark surfaces |
| Archive Paper | --archive-paper | #D5D0C4 | Editorial light sections |
| Ink | --ink | #171A17 | Text on Archive Paper |

Green is a signal, not a page-wide fill. Verify every text/background pairing for contrast.

## Final typography
| Role | Typeface | Rules |
|---|---|---|
| Display | Archivo Black | Oversized editorial titles, short phrases |
| Body/interface | Space Grotesk | Navigation, paragraphs and controls |
| Technical metadata | IBM Plex Mono | IDs, indexes, dates, labels and annotations |

DM Serif Display is excluded from the core system. Avoid blocking rendering on remote font delivery; self-host licensed files before production where practical.

## Composition
- Asymmetric editorial grids and deliberate alignment.
- Oversized display type contrasted with compact technical metadata.
- Variable image ratios based on actual work.
- Negative space balanced with concise annotations.
- Thin rules and registration marks only when they aid orientation.
- No generic centered hero or identical repeated cards.

## Motion and accessibility
Use CSS for simple transitions; introduce GSAP only for a genuine sequencing need. Respect prefers-reduced-motion. No motion may block reading or hide content. Keep keyboard access and clear focus states.

## Image integrity
Use original photographs, sketches, scans, diagrams and genuine assets. Never use generated imagery to imply completed work, clients or installations. Mark conceptual exercises as CONCEPT or STUDY.

## Responsive behavior
Desktop: asymmetric grids. Tablet: simplified columns with hierarchy intact. Mobile: intentional single-column layouts, compact metadata and accessible navigation. Prevent horizontal overflow.

## Acceptance checklist
- [ ] Identity is distinctive and usable.
- [ ] Color pairings pass contrast checks.
- [ ] Type hierarchy works in English and Spanish.
- [ ] Mobile layouts are composed intentionally.
- [ ] Reduced motion is respected.
- [ ] Keyboard and screen-reader behavior tested.
- [ ] Images are authentic or clearly conceptual.
- [ ] No external affiliation is implied.
