<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Weaveward

The Weaveward company website: Next.js 16 App Router, React 19, TypeScript and Tailwind CSS v4, deployed to Cloudflare Workers through the OpenNext adapter, with an owner CMS backed by Cloudflare D1. It follows the engineering standard shared across our projects, adapted where a statically rendered website differs from the standard's API and SPA stack.

## Read this before you write

| Before | Read |
|---|---|
| Any `.ts` / `.tsx`, including a one-line change | `.claude/skills/ts-conventions/SKILL.md`, the full ruleset, non-negotiable |
| Any Next.js API, file convention or config | The matching guide in `node_modules/next/dist/docs/`, because this Next.js version differs from older releases |
| Articles, case studies or the owner CMS | `docs/cms.md` and `docs/project-catalog.md` |
| Running, deploying or operating the site | `README.md` to run it locally, `docs/operations/` for everything else |

## Layout

| Path | Holds |
|---|---|
| `src/app/` | Routes only. A route keeps its private pieces beside it in `_components/`, `_hooks/`, `_constants/` and `_utils/`, which the App Router never turns into URLs |
| `src/components/` | Shared UI, one component per file |
| `src/messages/` | Every user-facing sentence in code, one `SCREAMING_SNAKE` const object per feature |
| `src/shared/` | Domain keys, routes and other named values shared across features |
| `src/lib/` | Logic: content loading, the CMS, lead capture, SEO builders, logging and HTTP error mapping |
| `src/content/` | Company facts and structured page content |
| `content/` | Markdown sources for articles and project studies |
| `scripts/` | Build, audit and operations scripts |
| `migrations/` | D1 migrations, forward only |

## Why this is not the standard's SPA

The standard's web app is a client-rendered SPA in front of an API. A company website lives on search and AI discovery, so this repository keeps server rendering and static generation in Next.js, keeps Cloudflare D1 instead of Postgres, and has no Effect layer because there is no separate API service. Everything else in the standard applies: the TypeScript conventions, the message constants, structured logging, the version and health contract, Biome, the pull request process and the writing rules below.

## Content must be true

This site describes a real company. No client name, metric, testimonial, certification, partner logo or result is invented. A project claim needs evidence in the project's own repository, and a technology appears in the technology showcase only when a project actually uses it or the owner confirms it. When a fact is missing, leave the field empty so the interface hides it.

## No em dashes

The `—` character is not used anywhere in this repository: not in documentation, not in code, not in user-facing copy, not in Markdown content, not in commit messages, and not in pull request descriptions or reviews. Do not substitute a lookalike glyph either. Rewrite the sentence so ordinary punctuation carries the relationship: a comma for a simple aside, a colon when what follows explains what precedes it, a semicolon between two independent clauses, parentheses for a genuine aside, or a full stop and a new sentence.

The one exception is the managed block between the `nextjs-agent-rules` markers at the top of this file. `next dev` writes it verbatim and restores it when it differs, so it is left exactly as generated.

## List items do not end with a full stop

A bullet or a numbered item carries no closing punctuation, even when it is a full sentence. An item made of several sentences keeps the full stops between them and drops only the last one. Ordinary paragraphs, table cells and headings are unaffected, and a question mark or an exclamation mark at the end of an item stays.

## Every change bumps the version

Bump `version` in `package.json` in the same commit as the change: patch for a fix, chore or docs change, minor for a feature or a behavior-changing refactor, major for a breaking change. `src/shared/version.ts` re-exports it as `APP_VERSION`, and `GET /health` serves it, so a deployed build can name itself.

## PRs and reviews

Fill `.github/PULL_REQUEST_TEMPLATE.md` section by section, writing "None" rather than deleting a section. Reviews follow `.github/PULL_REQUEST_REVIEW_TEMPLATE.md` and always cover Functional, Clean Code and Feature Suggestions, with a P0-P3 severity on findings in the first two.

Branch off `main`, keep the branch short-lived, and squash-merge once CI is green.

**Commits and PRs carry no AI attribution.** Never add a `Co-Authored-By` trailer for an AI tool, a session line, a "Generated with" footer, or any similar marker to a commit message or pull request description.

**Commits are authored by the account that owns the work.** Set `user.name` and `user.email` to the owner's own GitHub account before committing.

## Commands

Every command is reachable through `make`, and `make help` lists every target. Each target delegates to an npm script of the same purpose, so on Windows without `make` the npm script is the equivalent (`make check` is `npm run check`). `make ci` runs what CI runs, so run it (or its npm steps) before pushing.

## Where these rules live

This file is the single source of truth for agent instructions and is vendor-neutral. `CLAUDE.md` is a one-line stub that imports it (`@AGENTS.md`). Edit this file, never the stub.
