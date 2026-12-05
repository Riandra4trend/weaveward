---
title: "Plan a space. Explore a design direction."
slug: ai-venue-event-decor-visualizer
project: "Venue & Decor Visualizer"
summary: "Bilingual event-design software that connects privacy-aware venue capture, labelled AI previews, client review and proposals priced in code."
client: ""
industry: "Events and weddings"
industrySlug: events
services: [computer-vision, ai-solutions, web-apps, business-systems]
year: 2026
status: "Prototype"
stack: ["FastAPI", "Python", "OpenCV", "Google Gemini", "React", "TypeScript", "SQLAlchemy", "WebGL2", "scikit-image", "ReportLab", "Tailwind CSS", "Vite"]
stackLayers:
  frontend: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "React Router", "i18next", "Zustand", "Lucide", "WebGL2", "openapi-typescript"]
  backend: ["Python", "FastAPI", "Uvicorn", "Pydantic", "PyJWT", "argon2-cffi", "WebSockets", "HTTPX", "ReportLab", "qrcode"]
  data: ["SQLAlchemy", "SQLite", "trimesh"]
  ai: ["Google Gemini", "Google Gen AI SDK", "OpenCV", "scikit-image", "NumPy", "Pillow", "pillow-heif", "c2pa-python"]
  infrastructure: ["Cloudflare Workers", "pytest", "Vitest", "Testing Library", "Ruff"]
designPalette:
  - name: "Rose"
    hex: "#9f1239"
    role: "Primary actions, links, the app icon field and the browser theme colour"
  - name: "Champagne gold"
    hex: "#b08d57"
    role: "Decorative only: the logo's flower and ground line, ornaments and check-mark circles"
  - name: "Deep gold"
    hex: "#7a5d3a"
    role: "Gold text, such as the wordmark's last word and status codes, and the gold button"
  - name: "Stone canvas"
    hex: "#fafaf9"
    role: "Page background behind white cards and photos"
  - name: "Stone ink"
    hex: "#1c1917"
    role: "Body text, and at 75% opacity the backing of the AI preview badge"
  - name: "Muted stone"
    hex: "#57534e"
    role: "Secondary text and descriptions"
results: []
featured: false
order: 150
evidence: ["README.md", "docs/PRD.md", "docs/ARCHITECTURE.md", "docs/FOUNDATION_NOTES.md", "backend/pyproject.toml", "backend/requirements.txt", "backend/requirements-gpu.txt", "backend/app/main.py", "backend/app/api/routers/venues.py", "backend/app/api/routers/previews.py", "backend/app/api/routers/events.py", "backend/app/api/routers/themes.py", "backend/app/api/routers/share.py", "backend/app/api/routers/quotes.py", "backend/app/api/routers/ar.py", "backend/app/services/privacy.py", "backend/app/services/venues/photos.py", "backend/app/services/venues/shotlists.py", "backend/app/ai/gemini/client.py", "backend/app/ai/registry.py", "backend/app/ai/licenses.py", "backend/app/ai/edit/compositor/__init__.py", "backend/app/services/previews/pipeline.py", "backend/app/ai/quality/classic.py", "backend/app/imaging/recolor.py", "backend/app/imaging/label.py", "backend/app/services/previews/export.py", "backend/app/services/quotes/money.py", "backend/app/services/quotes/quote_math.py", "backend/app/services/quotes/bom.py", "backend/app/services/quotes/availability.py", "backend/app/services/quotes/proposal.py", "backend/app/services/quotes/setup.py", "backend/app/jobs/queue.py", "backend/app/services/ar/live.py", "backend/tests/test_contract_foundation.py", "frontend/package.json", "frontend/src/index.css", "frontend/src/components/ui/internal/DialogShell.tsx", "frontend/src/components/media/AIImage.tsx", "frontend/src/lib/recolor/cpu.ts", "frontend/src/lib/recolor/shaders.ts", "frontend/src/lib/recolor/parity.test.ts", "frontend/src/app/featureRegistry.ts", "frontend/wrangler.jsonc", "frontend/worker/proxy.ts"]
cover: "/work/ai-venue-event-decor-visualizer/interface-preview.png"
coverAlt: "Decor Visualizer event workspace in a browser window for a demo wedding at Ballroom Sekar: venue photos with their people-masking status, a before and after slider comparing the empty ballroom with an AI preview labelled Pratinjau AI of a floral arch, aisle and dressed tables, three design options with client votes, and a rupiah quote totalling Rp 52.990.290."
coverCaption: "Concept design built from the product's own components and data model · Synthetic demo data."
sharingImage: "/work/ai-venue-event-decor-visualizer/interface-preview.png"
---

## The challenge

Event concepts need a shared visual reference. A decorator, a venue team and a client may picture different things from the same brief, while the proposal still needs practical quantities, pricing and a plan for setting up on the day.

Venue photography brings its own constraints. A useful preview should respect the real room and make clear that it is a generated concept rather than a promise of what will be built. Photos that contain people need careful handling before they reach any processing pipeline or AI provider.

## What we built

Decor Visualizer connects venue capture, AI previews, client review and proposals in one platform, with a FastAPI backend, background jobs and a React frontend in Indonesian and English.

- **Venue and photo workflows.** Organisation-aware venue records with access levels, guided shot lists per event type, photo uploads, markers and alignment information
- **Privacy-aware image handling.** Every uploaded image is people-masked before it is stored, and only masked images can reach an AI provider
- **Labelled AI previews.** Background preview jobs with generation status, ratings, detail crops and exports that carry a visible AI preview label and provenance metadata
- **Region edits and instant recolor.** Edit requests target marked regions of a venue photo, and one OKLab recolor formula runs in the backend, a browser reference and a WebGL2 shader
- **Design options and client sharing.** Structured design briefs, versioned option scenes and share links where clients vote and comment
- **Proposals and setup.** Bill-of-materials calculations, stock availability checks, quotations, proposal documents and a crew setup guide with an event-day checklist
- **AR support services.** Scene packages, placement assistance, live scene synchronisation and capture endpoints in the API
- **A bilingual React frontend.** An Indonesian and English app shell with sign-in and registration, role guards, a shared UI kit, AI-labelled media components and the WebGL2 recolor renderer

## How it works

### Workflows and background jobs

A FastAPI application owns the workflows on a SQLAlchemy data layer, and a database-backed job queue runs preview generation and proposal jobs in a worker. Image processing uses OpenCV, scikit-image, NumPy and Pillow, with HEIC support for phone photos.

### Providers with fallbacks

An AI provider registry picks the best available implementation for each task and flags any fallback as degraded. Previews come from a configured GPU provider when one is available and otherwise from a deterministic CPU compositor, while a licence register blocks non-commercial models in production.

### Gemini drafts, code decides

Gemini drafts design briefs, polishes edit prompts and writes proposal wording, and each of those tasks falls back to a deterministic parser or template when Gemini is unavailable. Quantities, prices and availability are always computed in code.

### A bilingual React frontend

The frontend uses React 19, TypeScript, Vite and Tailwind CSS v4 with TanStack Query, React Router and i18next, and its API types are generated from the OpenAPI contract. A Cloudflare Worker serves the built app and forwards API and file requests to the backend.

## Engineering insights

The engineering keeps people out of AI requests, the real room in every preview and the arithmetic out of the model's hands.

- **Only masked images reach Gemini.** Every upload has faces pixelated and blurred, and by default confidently detected people blurred, before anything is stored; detection falls back to bundled Haar cascades, and if no detector can run the upload is refused. Gemini accepts only SafeImage objects, which cannot be constructed directly and are issued only after the privacy service re-checks the exact downscaled pixels for residual faces
- **Previews keep the real room.** Each generated variation is compared with the original photo over the protected pixels outside the edit, using SSIM and an edge-match score. A failure regenerates with a new seed and lower strength, and as a last resort the generated pixels are pasted back only inside the feathered edit mask, so walls, windows and ceiling outside the edit stay the venue's own
- **One recolor formula in Python and WebGL2.** Instant recolor is defined once as an OKLab formula in Python and mirrored by a TypeScript CPU reference and a WebGL2 shader generated from the same constants. Vitest holds the TypeScript path within ±2/255 per channel of vectors exported from the backend, a headless-Chromium script checks the shader against that reference, and the backend suite fails when the vectors go stale
- **Code prices the proposal, never the model.** Quantities, prices and stock availability are computed from catalogue records in integer rupiah with Decimal round-half-up arithmetic, and every bill-of-materials line stores its inputs and formula for audit. Gemini drafts only the wording, from a prompt without prices, quantities, dates or client names, and any generated sentence with money or counted quantities is dropped
- **Every AI image declares itself.** Generated images carry a burned-in AI preview badge and an XMP packet declaring the IPTC trainedAlgorithmicMedia source type. Exports add a signed C2PA manifest when a certificate is configured, and in the interface the AIImage frame keeps a localised label visible

## Design system

Rose and champagne on warm stone is a wedding and events identity: deep rose carries actions, champagne gold is kept for ornament, and warm stone neutrals in a single light theme keep venue photos and AI previews in focus.

- **Colour.** Tokens are Tailwind CSS v4 theme variables emitted as CSS custom properties, so canvas and WebGL code read the same colours as the interface. Champagne gold is decorative, and gold text on light surfaces starts at the 700 shade
- **Typography.** No web fonts load: interface text uses the platform's system sans-serif stack, and a classic book serif (Iowan Old Style, Palatino, Georgia) sets the wordmark, page titles and the sign-in headline. Form controls use 16 px text on phones to avoid zoom on focus, and the small and medium sizes step down to 14 px from the small breakpoint up
- **Components.** In-house primitives styled with Tailwind utilities and Lucide icons, from a Button with a gold variant to Modal, Drawer and ConfirmDialog on one dialog shell with focus trap and restore, Escape handling, scroll lock and an inert background. Media components such as AIImage, BeforeAfter and MaskCanvas handle labelled previews and masks
- **Accessibility.** Text tokens meet WCAG AA on their intended backgrounds, one high-contrast focus ring marks keyboard focus everywhere, and motion honours reduced-motion settings. Every AI-made image carries a visible, localised label

## Where this fits

Visual planning tools become more useful when their image workflows connect to the operational work behind them. We combine [computer vision](/services/computer-vision), [AI solutions](/services/ai-solutions) and [business systems](/services/business-systems) around review, access and practical delivery. See our [events work](/industries/events) or [discuss your workflow](/contact).
