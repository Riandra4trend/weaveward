---
title: "Everyday money. Shared bills. Clearer decisions."
slug: finly-personal-finance-split-bill-app
project: "Finly"
summary: "A personal-finance MVP connecting receipt review, shared bills, realtime item claims, and traceable settlement on a balanced ledger."
client: "Internal product"
industry: "Finance"
services: [mobile-apps, web-apps, ai-solutions]
year: 2026
status: "Prototype"
stack: ["TypeScript", "Expo", "React Native", "Fastify", "PGlite (PostgreSQL)", "Drizzle ORM", "Socket.IO", "zod", "tesseract.js", "Playwright"]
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
  - value: "372 critical tests"
    label: "Recorded in project documentation on 9 October 2026; a historical verification report, not rerun for this portfolio update"
    source: "docs/PROGRESS.md"
  - value: "15 web journeys"
    label: "Reported in the earlier MVP verification notes against a local API and synthetic data; not native-device or production validation"
    source: "docs/PROGRESS.md"
featured: false
order: 50
evidence: ["README.md", "docs/PROGRESS.md", "docs/SPEC.md", "docs/DECISIONS.md", "docs/THREAT_MODEL.md", "docs/research/VERIFIED_FACTS.md", "package.json", "apps/mobile/package.json", "services/api/package.json", "packages/db/package.json", "packages/domain/package.json", "packages/domain/src/split.ts", "packages/db/src/sql.ts", "services/api/src/core/crypto.ts", "services/api/src/modules/receipts/vision.ts", "services/api/src/modules/receipts/image.ts", "services/api/src/modules/reminders/index.ts", "services/api/src/jobs/index.ts", "services/api/src/modules", "services/api/src/modules/receipts/fixtures/demo-receipts.ts"]
cover: "/work/finly-personal-finance-split-bill-app/interface-preview.png"
coverAlt: "Finly illustration showing a sample personal wallet beside an equally shared dinner bill."
coverCaption: "Original interface illustration · Synthetic demo data."
sharingImage: "/work/finly-personal-finance-split-bill-app/interface-preview.png"
---

## The challenge

Shared spending needs more than a calculator. People need to review receipt items, agree on discounts and charges, understand who owes whom, and correct a mistake without losing the history behind a balance.

Finly is an internal personal-finance and bill-splitting MVP for that workflow. It records money and shared obligations; the current scope does not hold funds or initiate a payment through a provider.

## What we built

One Expo and React Native app connects to a typed Fastify API, with Indonesian as the default language and English available.

- **Accounts and transactions.** Personal accounts, expenses, income, and transfers connect to a balanced double-entry ledger
- **Capture with review.** A Review Inbox lets users check captured information, correct fields, and manage duplicates. Current source formats are synthetic DEMO formats; real bank and e-wallet formats remain unverified
- **Flexible bill splits.** Equal, custom-amount, percentage, and item-based splits handle agreed discounts, service charges, taxes, and rounding
- **Realtime item claims.** Participants can claim items and see shared bill activity across open screens
- **Receipt-to-bill workflow.** Receipt images feed an editable review screen through configurable hosted vision providers or Tesseract and rule-based fallback. Model output is validated before it enters a bill
- **Controlled payment-detail sharing.** Circle permissions, masking, and PIN step-up govern access to stored payment details. Settlement is recorded through participant and payer confirmation
- **Correction and history.** Bill changes, reversals, and adjustments retain a traceable relationship to the original records

The responsive interface targets phones and larger screens from one codebase. The documented local validation is for the web; a shared codebase does not establish that native behavior has been tested on a device.

## How it works

### Shared TypeScript money logic

The TypeScript workspace shares Zod schemas, parsers, and pure money logic between the app and API. Integer minor-unit arithmetic and allocation rules keep the bill total and its shares consistent.

### Ledger, API and live updates

PGlite and Drizzle provide the current MVP data layer. Ledger corrections use new postings rather than silently changing posted history. Fastify owns authorization and validation, while Socket.IO carries live item-claim and notification updates.

### Reviewed receipt processing

Receipt processing has an explicit review step and a fallback path. Hosted AI providers are configurable, and their replies are checked against the expected structure. This implementation does not imply verified extraction accuracy on real customer receipts.

## Current stage

Project documentation records 372 critical tests passing on 9 October 2026. Earlier MVP verification notes record 15 web journeys passing against the local API and synthetic demo data. These are historical project reports; the tests and finance database were not rerun or inspected for this portfolio update.

Finly remains an internal prototype. The current API rejects its development-only OTP provider in production mode, so real authentication requires further implementation. Native Android and iOS device checks, production push, managed secrets, and real financial-source integrations remain open. The hosted receipt AI path was documented as tested with stubbed provider replies; no live-model accuracy or commercial result is claimed.

The gallery shows synthetic DEMO receipts used to exercise parsing and review. They are test inputs, not customer financial records or screenshots of the application.

## Where this fits

Apps that manage shared obligations need understandable totals, reviewable changes, and clear access rules. We connect [mobile apps](/services/mobile-apps), [web applications](/services/web-apps), and [AI-assisted processing](/services/ai-solutions) around that foundation. [Talk to our team](/contact) about your product.