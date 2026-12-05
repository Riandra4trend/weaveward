---
title: "A test fixture that exercises every section of a project study."
slug: concept-study-fixture
project: "Concept Study Fixture"
summary: "A permanent fixture that exercises every section of a project study. Only the automated tests read it, and it is never published."
client: "Test fixture"
industry: "Logistics"
industrySlug: logistics
services: [ai-solutions, web-apps]
year: 2026
status: "Concept"
stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "ONNX Runtime"]
stackLayers:
  frontend: ["React", " TypeScript ", "React"]
  backend: ["FastAPI"]
  data: ["PostgreSQL", ""]
  ai: ["ONNX Runtime"]
  infrastructure: []
  mobile: ["Flutter"]
designPalette:
  - name: "Basalt"
    hex: "#1C1917"
    role: "Text and icons"
  - name: "Signal amber"
    hex: "#f59e0b"
    role: "Attention states, always paired with a text label"
  - name: "Chalk"
    hex: "#fafaf9"
  - name: "Dropped swatch"
    hex: "#abc"
    role: "Removed because the hex is not in the #rrggbb form"
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase"
portfolioGroup: "business-systems"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/sitemap.xml"
  robots: "http://riandra4trend.github.io/weaveward-showcase/concept-study-fixture/robots.txt"
pageDesigns:
  - page: "Dispatch board"
    path: "/"
    summary: "Every route of the day with its constraints."
    jsonLd: ["WebSite", "Organization", "WebSite"]
    laptop: { src: "/work/clinic-queue-appointments/screen-1.png", width: 1440, height: 900 }
    tablet: { src: "/work/clinic-queue-appointments/screen-2.png", width: 1440, height: 900 }
    mobile: { src: "/work/clinic-queue-appointments/screen-3.png", width: 1440, height: 900 }
  - page: "Route detail"
    path: "/routes/north/"
    summary: "The stops of one route and the impact of a change."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/clinic-queue-appointments/screen-4.png", width: 1440, height: 900 }
    tablet: { src: "/work/clinic-queue-appointments/screen-2.png", width: 1440, height: 900 }
    mobile: { src: "/work/clinic-queue-appointments/screen-3.png", width: 1440, height: 900 }
  - page: "Dropped page"
    path: "/dropped/"
    summary: "Removed because the mobile capture is missing."
    laptop: { src: "/work/clinic-queue-appointments/screen-1.png", width: 1440, height: 900 }
    tablet: { src: "/work/clinic-queue-appointments/screen-2.png", width: 1440, height: 900 }
results: []
featured: false
order: 999
---

## The challenge

Dispatchers rebuild the same routes by hand every morning. A late change ripples through the day, and nobody sees the knock-on effect until drivers call in.

## What we built

A planning assistant connects two areas:

- **Shared plan.** One live view of every route and its constraints
- **Change impact.** Each edit shows which stops move and by how much

## How it works

### Plan in the browser

React renders the plan. A FastAPI service owns the routing rules.

### Score changes offline

An ONNX model scores each route change before a dispatcher accepts it.

## Engineering insights

The design keeps the rules on the server and the model behind one narrow interface.

- **Rules before models.** Hard constraints stay in code that can be tested. The model only ranks options that already pass those rules
- **One source of truth.** The plan lives in PostgreSQL, so every screen reads the same state
- **Replaceable scoring.** The scorer sits behind one function, so a better model can replace it without touching the interface

Each decision maps to one module boundary in the code.

## Design system

A calm, high-contrast language keeps attention on the exceptions that need a person.

- **Colour.** Neutral stone surfaces with one amber accent reserved for attention states
- **Typography.** One sans-serif family with tabular numerals for times and distances
- **Components.** Route cards, an impact table and a confirmation dialog cover the whole flow
- **Accessibility.** Every colour cue is paired with text, and every action works from the keyboard

## Where this fits

Teams with daily planning work can start from a product like this. Explore our [AI solutions](/services/ai-solutions), see [logistics work](/industries/logistics) or [talk to us](/contact).
