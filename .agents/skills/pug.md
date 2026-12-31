---
name: pug
description: Project-specific rules for authoring and updating Pug templates in this repository.
---

# Pug skill (project conventions)

Use these conventions whenever creating or editing `.pug` files in this repository.

## File structure and includes

- Entry template is `src/index.pug`.
- Shared templates live in `src/partials` and SVG icon templates in `src/partials/icons`.
- Use include aliases exactly as used by the project:
	- `include @partials/meta.pug`
	- `include @partials/contacts.pug`
	- `include @partials/icons/linkedin.pug`
- Prefer extracting repeated sections into partials instead of duplicating blocks in `index.pug`.

## Data and naming conventions

- Treat `args` as the primary content/localization source:
  - text labels (`args.projects`, `args.seePrevious`)
  - lists (`args.projectsList`, `args.jobList`, `args.academicList`)
  - locale-dependent fields (`args.monthsOfYear`, `args.language`)
- Treat `styles` as CSS module class bindings and keep class usage in template expressions:
  - `class=styles.projectsList`
  - class expression with template literal like `${styles.headerAbout} p-summary`.
- Use `util` helpers when present in current template scope (for example date math and pie-chart geometry).

## Pug syntax style used here

- Keep indentation consistent with surrounding file (current templates use tabs/visual tab width).
- Use single quotes for static string attributes.
- Use template literals when attribute values are dynamic.
- Use escaped interpolation `#{...}` for text content and unescaped `!{...}` only when HTML output is explicitly intended.
- Use inline JavaScript declarations with leading `-` near first use, for example:
  - `- const { month, year } = project.date;`
  - `- const [start, end] = job.roles.get(role);`
- Keep conditional and iteration logic in Pug using `if/else` and `each`.

## Existing patterns to preserve

- Lists rendered from data collections:
  - `each project in args.projectsList`
  - `each job in args.jobList`
  - `each academic in args.academicList`
- Conditional locale/content switching:
  - `if args.language === 'pt-BR' ... else ...`
  - `if typeof end !== 'string' ... else ...`
- Accessible/semantic HTML patterns:
  - `ol(..., aria-label=...)`, `time(datetime=...)`, `details/summary`
  - SVG with `title`/`desc` and `aria-describedby`
  - JSON-LD block via `script(type='application/ld+json').`

## Editing guidance for this repo

- When adding a new content section, prefer:
  1. Add a dedicated partial under `src/partials`.
  2. Include it from `src/index.pug`.
  3. Drive text/content through `args` instead of hardcoding copy.
- When adding a new icon, place it in `src/partials/icons` and include it from the consuming partial.
- Keep existing microformat classes (`p-name`, `p-job-title`, `u-url`, `p-education`, etc.) intact unless explicitly asked to change semantics.
- Preserve existing button data-attributes used by client behavior (`data-go-to`, `data-list-items`).
- After editing, verify that the rendered HTML output maintains the intended structure and content, especially for dynamic sections driven by `args`.

## Do not do

- Do not replace include alias style (`@partials/...`) with relative paths unless the project explicitly changes this convention.
- Do not move business/content logic out of `args` into hardcoded template strings.
- Do not introduce mixins as a default refactor; current codebase favors straightforward partial includes and local inline JS.
