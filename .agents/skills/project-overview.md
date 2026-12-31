---
name: Project Overview
description: Quick mental model of the backend architecture and where code lives.
---

# Project Overview

## Purpose

Provide a quick mental model of the frontend and where code lives.

## Main dependency packages

| Package | Used to |
| - | - |
| pug | Used to write template engine |
| typescript | Used to write frontend code |
| dotenv | Environment variables |
| webpack | Bundling frontend assets |
| csx | CSS-in-JS helper used with Vanilla Extract |
| @vanilla-extract/css | CSS-in-JS library for writing styles in TypeScript |

## Key Facts

- Static frontend built in typeScript using Node.js 24.x that is provided in a S3 bucket with Cloudfront.
- Infrastructure is managed with AWS CDK.

## Directory Map

- `src/` - Main source code for the frontend, including templates, styles, and assets.
  - `index.pug` - Main entry template.
  - `partials/` - Shared Pug templates and SVG icon templates.
  - `vanilla.css.ts` - Main CSS-in-JS file using Vanilla Extract.
- `cdk/` - AWS CDK code for infrastructure management.
