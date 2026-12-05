---
title: "Photos and a few words in. A live wedding invitation out."
slug: digital-wedding-invitation-generator
project: "Studio Undangan"
summary: "A digital wedding invitation generator: a team of AI agents turns a couple's photos and request into a themed, mobile-first invitation site with RSVP and a guest book, refined in a Canva-style editor and published to its own subdomain."
client: ""
industry: "Events"
industrySlug: events
services: [web-apps, ai-solutions]
year: 2026
status: "Pilot"
stack: ["TypeScript", "Node.js", "JavaScript", "esbuild", "sharp", "Playwright", "ONNX Runtime", "Zod", "Cloudflare Workers", "Cloudflare D1", "GitHub Actions", "Vitest"]
stackLayers:
  frontend: ["JavaScript (ES modules)", "HTML", "CSS custom properties", "Server-Sent Events", "postMessage canvas bridge", "Self-hosted Google Fonts"]
  backend: ["Node.js 24", "TypeScript", "node:http", "Zod", "esbuild", "JSON Patch (RFC 6902)", "sharp"]
  data: ["Cloudflare D1", "JSON sources validated by schema", "WebP media manifests"]
  ai: ["Claude Code", "omp", "OpenCode", "BiRefNet lite", "ONNX Runtime", "Agent Skills"]
  infrastructure: ["Cloudflare Workers", "Wrangler", "GitHub", "GitHub Actions", "GitHub CLI", "Playwright", "Vitest"]
designPalette:
  - name: "Sage"
    hex: "#2f6f5e"
    role: "Primary actions, links, focus rings and finished pipeline steps in the light scheme"
  - name: "Paper"
    hex: "#f5f4f0"
    role: "The ground of the studio and the editor"
  - name: "Surface"
    hex: "#ffffff"
    role: "Cards, panels, the inspector and the summary of a new invitation"
  - name: "Ink"
    hex: "#1f1e1b"
    role: "Text and headings"
  - name: "Muted"
    hex: "#696660"
    role: "Hints, captions and secondary labels"
  - name: "Line"
    hex: "#e1ded6"
    role: "Hairlines, card borders and dividers"
  - name: "Danger"
    hex: "#b3261e"
    role: "Take-down and delete actions, errors and the danger zone"
  - name: "Night sage"
    hex: "#74c7ae"
    role: "The accent of the dark scheme, which follows the system setting"
results:
  - value: "4 min 6 s"
    label: "A whole AI-designed theme on the fast profile, from wish to installed theme, for a Javanese classic wish with six photos"
    source: "docs/ARCHITECTURE.md"
  - value: "6 to 8 min"
    label: "A balanced-profile theme across four runs, down from about 57 minutes with one designer call and two reviews"
    source: "docs/ARCHITECTURE.md"
featured: false
order: 290
evidence: ["README.md", "docs/ARCHITECTURE.md", "docs/HOSTING.md", "docs/INTAKE.md", "docs/SKILLS.md", "package.json", "renderer/schema.ts", "renderer/site.ts", "renderer/page.ts", "renderer/static/app.js", "src/pipeline/run.ts", "src/pipeline/brief.ts", "src/pipeline/intake.ts", "src/pipeline/design.ts", "src/pipeline/shots.ts", "src/pipeline/publish.ts", "src/pipeline/matte.ts", "src/design/compose.ts", "src/design/measure.ts", "src/design/profile.ts", "src/design/context.ts", "src/design/ledger.ts", "src/editor/document.ts", "src/editor/patch.ts", "src/editor/harvest.ts", "src/editor/templates.ts", "src/editor/modules.ts", "src/studio/server.ts", "src/studio/api.ts", "edge/api/src/index.ts", "studio/studio.js", "studio/studio.css", "studio/fields.js", "studio/editor/main.js", "studio/editor/bridge.js", "kit/ATTRIBUTION.md"]
gallery:
  - src: "/work/digital-wedding-invitation-generator/studio-editor.jpg"
    alt: "Visual editor with the demo invitation for Ayu and Arya: the Animasi pembuka module listing ready-made openings with thumbnails, the cover on a phone canvas with the couple cut out in front of a sunset, and the inspector with the publish status"
    caption: "The editor: modules with ready-made choices on the left, the invitation's own page as the canvas, and the inspector on the right."
  - src: "/work/digital-wedding-invitation-generator/studio-invitation.png"
    alt: "Studio page of the demo invitation: names, status and theme count with Buka pratinjau and Buka editor, the address, guest, guest-book and repository links with the guest-book key masked, the eight-step pipeline at four of eight, and the theme chips"
    caption: "An invitation in the studio: links to copy with the guest-book key masked, the pipeline at a glance and every theme one click away."
  - src: "/work/digital-wedding-invitation-generator/studio-new.png"
    alt: "New invitation form: numbered sections starting with photos and music and the request, beside a summary of the design, the number of themes, the speed with its time estimate, publishing, the future address and the AI runtime that will design it"
    caption: "Starting an invitation: numbered sections, and a summary that always shows what will happen and how long it takes."
  - src: "/work/digital-wedding-invitation-generator/invitation-desktop.jpg"
    alt: "The AI-designed Bali Klasik theme opened on a desktop screen: a large photo of the couple in Balinese dress before a carved door with their names, beside the phone-width page with the names, the date 14 . 03 . 2027, the hashtag and the section bar"
    caption: "On a wide screen the invitation keeps its phone column beside a large photo of the couple."
galleryIntro: "Screens captured from the local studio and from a locally built invitation for Ayu and Arya, a fictional couple pictured in Pexels stock photos. No client's wedding is shown."
galleryLayout: landscape
cover: "/work/digital-wedding-invitation-generator/interface-preview.png"
coverAlt: "Three phones showing invitations generated for a fictional couple, Ayu and Arya: a lace-edged envelope with a wax seal, a silk tassel and the guest's name; an AI-designed Balinese theme with the couple framed in an arch under hanging ornaments; and the opened envelope theme with lace curtains, swans and the couple cut out in an oval frame."
coverCaption: "Captured from the running build · Fictional couple in Pexels stock photos."
sharingImage: "/work/digital-wedding-invitation-generator/interface-preview.png"
---

## The challenge

In Indonesia a wedding invitation often arrives as a link on WhatsApp. The good ones are designed pieces: a cover that opens, the couple's photos staged in an illustrated scene, the events with maps and a countdown, RSVP, gifts and music. Built by hand, each takes days, and template builders make every couple look alike.

A generator has to earn trust on two fronts. It must never invent a fact a guest acts on, such as a date, a venue or a bank account, and its designs must look painted and composed rather than like a form, on every phone.

## What we built

Studio Undangan is a local studio and command line that turns photos and a request into a finished invitation site, with an AI design team, a Canva-style editor and one-step publishing.

- **Photos and a request in, a site out.** One to 60 photos, a free-text request or a structured form, and optional design preferences (styles, palette, motion, example links, a mood board) become a static invitation on its own subdomain, with a private GitHub repository and a Cloudflare deploy
- **An AI design team.** A director, a composer, a photo curator, illustrators and a reviewer design each theme through the operator's own Claude Code, omp or OpenCode subscription, with fast, balanced and quality profiles. Ten bundled themes need no model at all
- **Photos staged, not pasted.** A theme frames the main photo in a shape, cuts the couple out of the background on the operator's machine and stands them in a scene, fills the screen or stacks prints, surrounded by layered public-domain museum paintings, recoloured vector illustrations and drawings made for that theme
- **Cinematic openings and motion.** Sealed envelopes, swinging doors and lace curtains open the invitation; entrances stagger, birds glide across, petals fall, names appear letter by letter and sections move as the guest scrolls
- **A Canva-style editor.** Twenty modules with 239 ready-made choices, 86 drop-in elements, layers, imports, undo and AI proposals that are shown before they apply, all editing the invitation's own source through the renderer's schemas
- **Everything a guest needs.** Guest names from personal links, RSVP and wishes stored in Cloudflare D1, a digital envelope, calendar files, maps, a link-preview card, and a private guest book with CSV export for the couple

## How it works

### Extract the stated facts

A model only pulls the facts the couple stated into a fixed schema, with null for everything else. Conventional wording per faith and language comes from code, names and dates nobody gave are recorded as samples and flagged on the page with a preview ribbon, and bank accounts, parents and stories are never written by a model: their sections simply do not appear.

### Design with agent teams

A director writes the concept, palette, fonts, motion and the cast of illustrations, without coordinates. A composer arranges them with recipes while a curator casts the photos and illustrators draw what the library lacks, at the same time. A composition engine turns the recipes into placed, animated layers, so the same direction always compiles to the same theme.

### Measure in a browser

The built page opens in a real browser. Layers that cover words or faces are found through each picture's own alpha and corrected by rule, up to four builds, before a reviewer scores screenshots against a rubric. Sideways scrolling, failed fonts, low contrast and script errors are reported as well.

### Publish one repository each

Publishing pushes a private `wedding-<slug>` repository holding the source and a bundled renderer that rebuilds in GitHub Actions, deploys an assets-only Cloudflare Worker on the invitation's subdomain, registers RSVP with one shared Worker and D1 database, and polls the address through public DNS until the build it serves matches.

## Engineering insights

The principle across the system: models choose and combine, arithmetic places, a browser measures.

- **Placement is arithmetic, not prose.** A model is good at "a garland of blush roses along the foot of the portrait" and bad at typing sixty coordinates that keep flowers off names on a 360 px phone. Recipes state a heading, a mass and a root; the engine knows each piece's proportions, root and reach, and every layer keeps an id a reviewer can correct
- **Speed came from splitting the work.** One designer call followed by illustrators and two reviews took about 57 minutes. With roles running side by side and reasoning effort set per role, a theme takes 4 minutes 6 seconds on the fast profile and 6 to 8 minutes on the balanced one. Effort was the largest lever: the same drawing took 148 seconds at low effort and 1,247 at the CLI's default
- **One skeleton, many stagings.** Every invitation shares one document structure, runtime script and accessibility tree, tested once. A theme can only change tokens, switch variants and place layers, and its SVG and CSS are screened at build time: scripts, event handlers, external references and anything beyond drawing elements are refused
- **Every edit is a patch.** The editor sends RFC 6902 operations against a revision. The server applies them with the same code as the browser, validates the whole source with the renderer's schemas and writes atomically, putting every touched file back byte for byte on any failure. The canvas is the renderer's own page, and published pages carry no editor marks
- **The library grows itself.** Each AI design adds its ornaments, drawings, palette, typography, openings and motion to the editor without duplicates, and each published invitation is kept as a template with the couple's names, dates, venues and accounts taken out, compared by a fingerprint of the design
- **Private by default.** Repositories are private and pages are noindex, photo metadata is stripped at ingest, the cut-out model (BiRefNet lite on ONNX Runtime) runs on the operator's machine, guest addresses are stored as salted hashes, and only a hash of each guest book key reaches Cloudflare

## Design system

The studio is a calm tool rather than a brand, so the couple's invitation carries the colour: system fonts, one sage accent on warm paper, cards on a quiet ground, and light and dark schemes that follow the system.

- **Library first.** The home page is a library of invitations, each card showing the invitation's cover with its status, address and theme count, and the editor one click away
- **Always know what happens next.** A new invitation is four numbered sections beside a summary that holds the submit button and states the photos, themes, design speed with its estimate, publishing and the address it will get. An invitation's pipeline is one progress line that unfolds into its eight steps
- **Safe by default.** The guest book's secret key is masked until asked for, take-down and delete live in a separate danger zone, and the publish dialog opens with focus on Tutup, never on Turunkan
- **The real page on a real phone.** The studio's previews are a true 390 by 844 viewport scaled to fit, and the editor's canvas is the renderer's own page at the phone size chosen, so a theme lays out exactly as it will on a guest's phone
- **Invitation tokens.** A theme sets ten colours, four font roles (display, title, accent, body), a type scale, radius and spacing. Every section is plain, alternate, deep or photo toned, so the same card works on paper, on a saturated panel and over a photo

## Where this fits

The same pattern, structured facts plus a design system a model can stage but cannot break, suits any product that turns a customer's own content into a branded page: event microsites, menus, portfolios and listings. Explore our [web apps](/services/web-apps), [AI solutions](/services/ai-solutions) and [events work](/industries/events), or [talk to us about your product](/contact).
