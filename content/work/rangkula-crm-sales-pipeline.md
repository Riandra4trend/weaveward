---
title: "A sales pipeline the whole team reads the same way."
slug: rangkula-crm-sales-pipeline
project: "Rangkula"
summary: "A B2B sales CRM concept where reps qualify scored leads, drag deals through a pipeline, quote with PPN and log every call, while managers read forecast and funnel reports from the same data, designed for laptop, iPad and phone."
client: ""
industry: "B2B sales"
services: [business-systems, web-apps]
portfolioGroup: business-systems
year: 2026
status: "Concept"
stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Dexie", "IndexedDB", "dexie-react-hooks", "Recharts", "dnd-kit", "lucide-react", "GitHub Pages"]
stackLayers:
  frontend: ["React 19", "TypeScript", "Tailwind CSS 4", "React Router 7 with hash routing", "dnd-kit", "Recharts", "lucide-react", "Geist Variable"]
  backend: []
  data: ["Dexie over IndexedDB", "dexie-react-hooks live queries", "Seeded Mulberry32 demo data"]
  ai: []
  infrastructure: ["Vite 8", "GitHub Pages", "Playwright", "axe-core"]
designPalette:
  - name: "Indigo 600"
    hex: "#4f46e5"
    role: "Primary actions, active navigation and focus"
  - name: "Slate 900"
    hex: "#0f172a"
    role: "Text on light surfaces"
  - name: "Slate 600"
    hex: "#475569"
    role: "Secondary text"
  - name: "Slate 200"
    hex: "#e2e8f0"
    role: "1 px borders and dividers"
  - name: "Canvas"
    hex: "#f8fafc"
    role: "App background behind white cards"
  - name: "Emerald 500"
    hex: "#10b981"
    role: "Won stage and completed tasks"
  - name: "Rose 500"
    hex: "#f43f5e"
    role: "Lost stage and overdue states"
  - name: "Night"
    hex: "#0b1120"
    role: "Dark theme background"
results:
  - value: "220"
    label: "Seeded deals across seven pipeline stages, with stage histories"
    source: "apps/rangkula/src/db/seed.ts"
  - value: "1,500"
    label: "Seeded calls, meetings, emails, notes and tasks over the last six months"
    source: "apps/rangkula/src/db/seed.ts"
  - value: "150"
    label: "Seeded companies with 400 contacts and 120 leads"
    source: "apps/rangkula/src/db/seed.ts"
featured: false
order: 460
evidence: ["weaveward-showcase: apps/rangkula/README.md", "weaveward-showcase: apps/rangkula/showcase.json", "weaveward-showcase: apps/rangkula/package.json", "weaveward-showcase: apps/rangkula/index.html", "weaveward-showcase: apps/rangkula/src/db/db.ts", "weaveward-showcase: apps/rangkula/src/db/seed.ts", "weaveward-showcase: apps/rangkula/src/db/actions.ts", "weaveward-showcase: apps/rangkula/src/lib/prng.ts", "weaveward-showcase: apps/rangkula/src/lib/scoring.ts", "weaveward-showcase: apps/rangkula/src/pages/deals/pipeline-board.tsx"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/rangkula/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/apps/rangkula"
pageDesigns:
  - page: "Dashboard"
    path: "#/"
    summary: "Quarter forecast against target, win rate, deal size, cycle length, pipeline by stage, today's agenda, team leaderboard and live activity feed."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/dashboard-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/dashboard-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/dashboard-mobile.webp", width: 480, height: 1039 }
  - page: "Pipeline"
    path: "#/deals"
    summary: "Kanban board of seven colour-coded stages with drag and drop, stage totals, filters, stale flags and a list view; stage tabs on phones."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/pipeline-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/pipeline-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/pipeline-mobile.webp", width: 480, height: 1039 }
  - page: "Deal detail"
    path: "#/deals/d-028"
    summary: "One deal with stage progress, line items with discount and PPN 11 percent, contacts, tasks, activity timeline and an email composer with templates."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/deal-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/deal-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/deal-detail-mobile.webp", width: 480, height: 1039 }
  - page: "Leads"
    path: "#/leads"
    summary: "Inbound leads by source and status with rule-based scores, owner assignment, bulk actions and CSV import parsed in the browser."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/leads-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/leads-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/leads-mobile.webp", width: 480, height: 1039 }
  - page: "Lead detail"
    path: "#/leads/l-001"
    summary: "Score breakdown, BANT qualification, enquiry details and timeline, with Convert creating the company, contact and deal."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/lead-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/lead-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/lead-detail-mobile.webp", width: 480, height: 1039 }
  - page: "Contacts"
    path: "#/contacts"
    summary: "Searchable directory of 400 contacts with tag, industry, city and recency filters and CSV export."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/contacts-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/contacts-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/contacts-mobile.webp", width: 480, height: 1039 }
  - page: "Contact detail"
    path: "#/contacts/ct-117"
    summary: "A person's details, editable tags, related deals and their full activity timeline."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/contact-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/contact-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/contact-detail-mobile.webp", width: 480, height: 1039 }
  - page: "Companies"
    path: "#/companies"
    summary: "Accounts with industry, city, size, open pipeline and won revenue, filterable and exportable."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/companies-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/companies-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/companies-mobile.webp", width: 480, height: 1039 }
  - page: "Company detail"
    path: "#/companies/c-053"
    summary: "An account's pipeline and revenue, open and closed deals, contacts and every call, meeting and email on one timeline."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/company-detail-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/company-detail-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/company-detail-mobile.webp", width: 480, height: 1039 }
  - page: "Activities calendar"
    path: "#/activities"
    summary: "Week and month calendar of calls, meetings and tasks with a task list for overdue, today and upcoming work."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/activities-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/activities-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/activities-mobile.webp", width: 480, height: 1039 }
  - page: "Reports"
    path: "#/reports"
    summary: "Funnel conversion, win and loss reasons, sales cycle, activities per rep, monthly forecast and revenue by product and industry, with CSV export."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/reports-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/reports-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/reports-mobile.webp", width: 480, height: 1039 }
  - page: "Settings"
    path: "#/settings"
    summary: "Pipeline stage editor, users and teams, role permissions, lead scoring rules, appearance and Reset demo data."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/settings-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/settings-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/settings-mobile.webp", width: 480, height: 1039 }
  - page: "Command palette"
    path: "#/"
    summary: "Ctrl or Cmd + K opens search across deals, companies, contacts and leads plus quick actions such as New deal, Import leads and role switching."
    laptop: { src: "/work/rangkula-crm-sales-pipeline/pages/command-palette-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/rangkula-crm-sales-pipeline/pages/command-palette-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/rangkula-crm-sales-pipeline/pages/command-palette-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/rangkula-crm-sales-pipeline/interface-preview.png"
coverAlt: "Rangkula on a laptop, an iPad and a phone: the sales dashboard greeting Rina with the weighted forecast against the quarter target, win rate, average deal size and sales cycle, the quarter forecast bar and pipeline value by stage."
coverCaption: "Captured from the live demo · Seeded synthetic data."
sharingImage: "/work/rangkula-crm-sales-pipeline/interface-preview.png"
---

## The challenge

B2B sales teams in Indonesia often track deals in spreadsheets and chat threads. Leads from the website, events and WhatsApp land in different places, nobody is sure which deals have gone quiet, and the quarterly forecast is a number someone assembles by hand the night before the review.

A useful CRM has to make the next step obvious for a rep on the road and give the manager a forecast they can trust, from the same records. It must handle Indonesian quotes with PPN, keep every call and meeting on one timeline, and be quick enough on a phone that people actually log their work.

## What we built

Rangkula is a concept sales CRM, shown running the Jakarta and Surabaya sales teams of Nusantara Cloud Solutions, an IT services company. The company, people, deals and prices are fictional, all data stays in the browser, and no email is sent.

- **A pipeline you can drag.** Seven colour-coded stages with drag and drop by mouse, touch and keyboard, stage totals and weighted values, stale flags, a required lost reason, Undo and a sortable list view
- **Scored, qualified leads.** Scores from editable rules, BANT qualification and one-click conversion that creates or reuses the company and creates the contact and the deal
- **Quotes with PPN.** Line items with quantity and discount, PPN 11 percent and totals, with the deal value kept equal to the net of its lines
- **One timeline per account.** Calls, meetings, emails, notes, tasks and stage changes on every deal, contact and company, plus an email composer with templates and variables that logs the email
- **A week at a glance.** A week and month calendar and a task list grouped into overdue, today, tomorrow, this week and later
- **Forecast and funnel reports.** The quarter forecast against target, funnel conversion, win and loss reasons, sales cycle, activities per rep and revenue by product and industry, each exportable to CSV
- **Built for speed.** A command palette on Ctrl or Cmd + K, CSV lead import parsed in the browser, role switching between manager, admin and rep, and light and dark themes

## How it works

### Every write in one place

All changes go through one actions module: moving a stage records its history and sets or clears the close date and reason, editing line items keeps the deal value in step, logging an activity updates the deal's last activity, the contact's last contact and the lead's last touch, and converting a lead runs in one transaction.

### Live queries, shared metrics

Screens read IndexedDB through dexie-react-hooks live queries and compute figures with one set of metric functions, so moving a deal or logging a call changes the dashboard, the reports, the pipeline and every timeline at once.

### Rules you can edit

Lead scores come from a list of rules that admins edit in Settings with a live preview; each lead shows the breakdown of the rules it matched, and recent touches feed back into the score.

### Roles that filter

A rep sees only their own deals, leads and activities, only an admin manages users, and reps cannot change the pipeline or scoring rules; switching role from the user menu shows each view.

## Engineering insights

The CRM is built so that a rep's quick update and the manager's forecast never disagree.

- **Accessible drag and drop.** The board uses dnd-kit with mouse, a 200 ms long press for touch and a keyboard sensor that moves cards between columns, with spoken announcements for each move
- **Data model and seeded data.** Twelve IndexedDB tables hold users, teams, companies, contacts, products, stages, deals, leads, activities, scoring rules, notifications and metadata, indexed only on the fields screens query; on first load a Mulberry32 generator with a fixed seed builds 150 companies, 400 contacts, 220 deals, 120 leads, 1,500 activities and 15 products, with dates relative to today so something is always due. The app is noindex, with no sitemap, llms.txt or JSON-LD, because it is a signed-in tool
- **Stale means something.** The stale flag on a card comes from the last logged activity, which every log and completed task updates
- **Lazy routes.** Every screen is its own lazily loaded chunk, so the first load only fetches what the dashboard needs

## Design system

A clean, data-dense workspace where stage colours carry meaning everywhere.

- **Colour.** Indigo for primary actions and focus, slate text and 1 px borders on white cards over a light canvas, and seven stage colours used the same way on the board, badges, charts and the stage editor, with a dark theme on a night background
- **Typography.** Geist Variable throughout, with tabular figures for every amount and fluid title and metric sizes from clamp()
- **Layouts per device.** On a laptop a full sidebar carries the quarter forecast card; on an iPad it becomes a 72 px icon rail and the Kanban scrolls inside its own container; on a phone a bottom bar with a central New deal button replaces the rail, stage tabs replace the board, tables become card lists and dialogs become bottom sheets
- **Components.** Native modal dialogs, ARIA tabs and menus with arrow keys, labelled fields with specific errors, initials avatars, toasts and chart summaries for screen readers, with motion from 150 to 400 ms that stops when the device asks for reduced motion

## Where this fits

IT services firms, distributors, manufacturers and agencies that sell to other businesses can use the same pattern: one pipeline, one timeline per account and a forecast built from the records reps already keep. See our [business systems](/services/business-systems) and [web apps](/services/web-apps) services, or [talk to us about your sales process](/contact).
