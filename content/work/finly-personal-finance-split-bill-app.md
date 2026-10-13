---
title: "Everyday money. Shared bills. Clearer decisions."
slug: finly-personal-finance-split-bill-app
project: "Finly"
summary: "A personal-finance and split-bill app connecting receipt review, shared bills, realtime item claims and traceable settlement on a balanced ledger."
client: ""
industry: "Finance"
services: [mobile-apps, web-apps, ai-solutions]
year: 2026
status: "Prototype"
stack: ["TypeScript", "Expo", "React Native", "Fastify", "PGlite (PostgreSQL)", "Drizzle ORM", "Socket.IO", "Zod", "TanStack Query", "Tesseract.js", "Vitest", "Playwright"]
stackLayers:
  frontend: ["TypeScript", "Expo", "React Native", "React", "React Native for Web", "Expo Router", "TanStack Query", "Zustand", "i18next", "Socket.IO client", "Expo SecureStore", "Ionicons"]
  backend: ["Node.js", "Fastify", "Zod", "fastify-type-provider-zod", "Socket.IO", "jose", "Pino", "mailauth", "mailparser", "sharp", "jsQR"]
  data: ["PGlite (PostgreSQL)", "Drizzle ORM", "Drizzle Kit", "PL/pgSQL", "Papa Parse", "PDF.js"]
  ai: ["Tesseract.js", "Gemini API", "Anthropic Messages API", "OpenAI-compatible APIs"]
  infrastructure: ["pnpm", "Turborepo", "Vitest", "fast-check", "Playwright", "ESLint"]
designPalette:
  - name: "Night"
    hex: "#111315"
    role: "Screen background in the default dark theme, under a soft gradient at the top of each tab"
  - name: "Raised grey"
    hex: "#1e2022"
    role: "Cards, list rows and the income and expense tiles"
  - name: "Income mint"
    hex: "#4bd889"
    role: "Money coming in, piutang (owed to you) and success states"
  - name: "Expense rose"
    hex: "#efa3ad"
    role: "Money going out, utang (you owe) and errors"
  - name: "Review amber"
    hex: "#f5b83d"
    role: "Pending, unverified and Cek lagi (check again) badges"
  - name: "Tab navy"
    hex: "#083686"
    role: "The active tab's pill in the floating tab bar"
  - name: "Action sky"
    hex: "#acc7fa"
    role: "Primary actions and the floating + (Catat) button"
gallery:
  - src: "/work/finly-personal-finance-split-bill-app/synthetic-receipt-member-discount-qris.png"
    alt: "Synthetic coffee-shop test receipt marked DEMO, with a 10% member discount, PB1 10% and a grand total paid by QRIS"
    caption: "A 10% member discount taken off before PB1 is added."
  - src: "/work/finly-personal-finance-split-bill-app/synthetic-receipt-column-layout.png"
    alt: "Synthetic restaurant test receipt marked DEMO, laid out in item, quantity, price and total columns with commas as thousands separators and a 10% tax line"
    caption: "A column layout that uses commas instead of dots for thousands."
  - src: "/work/finly-personal-finance-split-bill-app/synthetic-receipt-vat-inclusive.png"
    alt: "Synthetic minimarket test receipt marked DEMO, with a line discount and prices that already include VAT, shown as DPP and PPN lines under the total"
    caption: "Prices that already include VAT, so no tax is added on top."
  - src: "/work/finly-personal-finance-split-bill-app/synthetic-long-receipt-photo-1.png"
    alt: "First of two overlapping photos of a long synthetic test receipt marked DEMO, showing the top of the item list"
    caption: "A long receipt taken in two photos: the first holds the items."
  - src: "/work/finly-personal-finance-split-bill-app/synthetic-long-receipt-photo-2.png"
    alt: "Second overlapping photo of the same synthetic receipt, showing the last items, service 5%, PB1 10%, a rounding line and the total"
    caption: "The second photo overlaps the first and ends with the charges and total."
galleryIntro: "Synthetic receipt fixtures used to exercise the review workflow."
galleryLayout: portrait
results:
  - value: "15 of 15"
    label: "Main user journeys passing end to end in Playwright"
    source: "docs/PROGRESS.md"
  - value: "446 tests"
    label: "Passing across 8 packages in the full verify run"
    source: "docs/PROGRESS.md"
featured: false
order: 40
evidence: ["README.md", "docs/PROGRESS.md", "docs/MVP.md", "docs/MVP-app.md", "package.json", "pnpm-workspace.yaml", "apps/mobile/package.json", "services/api/package.json", "packages/domain/src/split.ts", "packages/domain/src/rational.ts", "packages/domain/src/allocate.ts", "packages/domain/src/ledger.ts", "packages/db/src/sql.ts", "packages/db/src/bootstrap.ts", "packages/parsers/src/dedupe.ts", "packages/design-tokens/src/index.ts", "services/api/src/core/ledger.ts", "services/api/src/core/payment-visibility.ts", "services/api/src/core/crypto.ts", "services/api/src/core/realtime.ts", "services/api/src/modules/bills/draft.ts", "services/api/src/modules/bills/publish.ts", "services/api/src/modules/bill-changes/edit.ts", "services/api/src/modules/receipts/vision.ts", "services/api/src/modules/receipts/processor.ts", "apps/mobile/src/ui/theme.tsx", "apps/mobile/src/ui/Amount.tsx", "apps/mobile/src/ui/layout.ts", "apps/mobile/src/features/shell/TabBar.tsx", "apps/mobile/src/stores/ui.ts"]
cover: "/work/finly-personal-finance-split-bill-app/interface-preview.png"
coverAlt: "Finly illustration: a dinner bill of Rp 450.000 shared equally between three members, beside a phone showing a sample wallet balance and recent spending."
coverCaption: "Original interface illustration · Synthetic demo data."
sharingImage: "/work/finly-personal-finance-split-bill-app/interface-preview.png"
---

## The challenge

Shared spending needs more than a calculator. People need to review receipt items, agree on discounts and charges, understand who owes whom, and correct a mistake without losing the history behind a balance.

Finly brings personal money and shared bills into one app for that everyday workflow, in Indonesian by default with English available. It keeps the record rather than the money: people pay each other through their own banks and wallets, then one side marks a share as paid and the other confirms it in the app.

## What we built

One Expo and React Native app connects to a typed Fastify API and adapts from phone screens to desktop web.

- **Accounts and transactions.** Personal accounts, expenses, income and transfers post to a balanced double-entry ledger
- **Monthly overview and reports.** Beranda, Dompet, Aktivitas and Laporan show the month's balance, every account and wallet, a calendar of activity and spending by category as bars or a donut
- **Capture with review.** Transactions captured from notifications, forwarded email and statement imports land in a Review Inbox, where people check fields, correct them and resolve duplicates
- **Flexible bill splits.** Equal, custom-amount, percentage and item-based splits handle agreed discounts, service charges, taxes and rounding
- **Realtime item claims.** Participants claim their own items and see shared bill activity across every open screen
- **Receipt-to-bill workflow.** A receipt photo becomes an editable draft through a configured vision model or Tesseract.js with Indonesian receipt rules, and model output is validated before it enters a bill
- **Controlled payment-detail sharing.** Circle permissions, masking and PIN step-up govern access to stored payment details, and a settlement is recorded when the participant and the payer confirm it
- **Correction and history.** Bill changes, reversals and adjustments keep a traceable link to the original records

## How it works

### Shared money logic

One pnpm and Turborepo TypeScript workspace holds the Expo Router app, which targets Android, iOS and the web from one codebase, and the Fastify API it calls through a shared typed client. Zod schemas, integer minor-unit arithmetic, the split engine and the ledger posting builders live in pure shared packages, so the app and the API agree on every total.

### A guarded ledger API

The API holds PGlite through Drizzle and checks authorization in code on every route and socket event. Corrections are new ledger entries rather than edits to posted history, and Socket.IO rooms carry live item claims and notifications to every open screen.

### Capture lands in review

Transactions captured from notifications, forwarded email and statement imports are parsed, deduplicated across channels and placed in the Review Inbox or an import preview. Only verified sources confirm automatically.

### Receipts become editable bills

A receipt photo is read by a configured vision model, or by Tesseract.js with Indonesian receipt rules, and opens as an editable draft. Lines that do not reconcile carry a Cek lagi badge before anything fills a bill.

## Engineering insights

Money logic stays exact, and the database enforces the ledger rules a second time, so totals, shares and history agree on every screen.

- **Exact shares until the last step.** Item, discount and charge shares stay exact rational numbers through line discounts, prorated bill discounts, service and tax, and are rounded once with a deterministic largest-remainder allocation, so the shares always sum to the bill total. Property tests with fast-check assert that sum
- **The database refuses an unbalanced ledger.** Posting builders assert that every entry balances per currency, and the database checks again at commit with a deferred constraint trigger and rejects any update or delete of a journal line. Deterministic idempotency keys under a unique index mean a retry never posts twice, and a bill edit posts only the per-account differences
- **One gate for payment details.** Masking and reveal of other people's bank and e-wallet details go through one visibility module: a full reveal needs PIN step-up, is logged without the number and answers 404 rather than confirming that the method exists. Account numbers are encrypted with AES-256-GCM, with the method's id bound as associated data
- **Concurrent claims never overwrite.** Each self-claim is a single row insert or delete in a transaction that bumps the bill version, so simultaneous claims from several devices all survive, and a stale whole-draft save is refused with a version conflict. A test fires five simultaneous claims and checks that none is lost
- **Model replies treated as untrusted.** Receipt photos go to Gemini, Claude or an OpenAI-compatible model with a prompt that treats them as data, never as instructions, and the reply is validated with Zod and converted to minor units. Any timeout, refusal or invalid reply falls back to Tesseract.js and Indonesian receipt rules

## Design system

Dark money-direction tokens: one pure-data token package styles the Expo app from phones to desktop web, dark by default, with a light theme that keeps every meaning. Colour shows which way money moves, so a balance reads at a glance.

- **Colour.** Near-black screens and raised grey cards stay quiet; mint marks money coming in and piutang, soft rose money going out and utang, amber what still needs review, a deep-blue pill the active tab and light blue the floating Catat button
- **Typography.** Each platform's system font through one Text primitive and a shared type scale, with amounts in tabular numerals and id-ID grouping, such as Rp 1.250.000
- **Components.** An in-house kit on React Native primitives with Ionicons and no third-party component library: cards, sheets, dialogs, amount fields, pills, toasts and loading, empty and error states. Phones get a floating five-tab bar (Beranda, Dompet, Catat, Aktivitas, Laporan), and wider windows a side rail from 600 px and a labelled side navigation from 1024 px
- **Privacy and accessibility.** Mode privasi hides amounts until they are tapped, uncertain receipt lines carry a Cek lagi badge, accounts show neutral monograms instead of bank logos, and buttons carry labels and 44 pt minimum touch targets

## Where this fits

Apps that manage shared obligations need understandable totals, reviewable changes, and clear access rules. We connect [mobile apps](/services/mobile-apps), [web applications](/services/web-apps), and [AI-assisted processing](/services/ai-solutions) around that foundation. [Talk to our team](/contact) about your product.
