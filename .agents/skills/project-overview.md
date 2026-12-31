---
name: Project Overview
description: Quick mental model of the frontend and its infrastructure, and where code lives.
---

# Project Overview

## Purpose

Provide a quick mental model of the frontend and where code lives.

## Main dependency packages

| Package | Used to |
| - | - |
| pug | Used to write template engine |
| typescript | Used to write frontend code |
| webpack | Bundling frontend assets |
| html-bundler-webpack-plugin | Rendering the Pug pages with the data of each language |
| csx | CSS-in-JS helper used with Vanilla Extract |
| @vanilla-extract/css | CSS-in-JS library for writing styles in TypeScript |

## Key Facts

- Static frontend built in typeScript using Node.js 24.x that is provided in a S3 bucket with Cloudfront.
- Infrastructure is managed with Terraform.
- The site has two languages: Portuguese in the root of `dist/` and English in `dist/en/`.
- `npm run build` ends with `src/llms/build.mjs`, which writes `llms.txt` and an `index.html.md` for each language from the data in `src/i18n/`. They leave out the phone, the email and the street.
- A missing file answers 404 with the home page.
- Terraform needs the type of each file extension in `mime_type_mappings` (`iac/main.tf`).
- The styles are built first, to `dist/styles.js` and `dist/styles.css`; the files in `src/i18n/` read both to give the pages their classes and inline CSS.

## Directory Map

- `src/` - Main source code for the frontend, including templates, styles, and assets.
  - `index.pug` - Main entry template.
  - `index.ts` - Client behavior of the page (buttons, lists and print).
  - `i18n/` - Texts of the page in each language (`pt.mjs` and `en.mjs`) and shared data.
    - `content.mjs` - Projects, experiences, courses and articles, once for both languages. Only the translated texts have the keys `pt` and `en`.
  - `llms/` - Generates the Markdown files for LLMs.
  - `partials/` - Shared Pug templates and SVG icon templates.
  - `static/` - Images, favicons and other files copied as they are.
  - `vanilla.css.ts` - Main CSS-in-JS file using Vanilla Extract.
- `iac/` - Terraform code for infrastructure management.
- `tests/` - Automated tests. `server.mjs` serves `dist/` like the CDN does.
  - `unit/` - Node test runner, no build needed.
  - `integration/` - Playwright against the built pages.
