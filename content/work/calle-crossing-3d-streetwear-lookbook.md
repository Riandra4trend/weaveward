---
title: "Stop a Shibuya crossing on any walker and shop what they wear."
slug: calle-crossing-3d-streetwear-lookbook
project: "CALLE The Crossing"
summary: "A real-time 3D scroll lookbook concept for the Jakarta streetwear label CALLE DE LARACHE: six walkers cross a rendered Shibuya scramble at blue hour, the city slows down around the one you pick, and every garment they wear is a real CALLE piece with its price, stock and a link to the store."
client: ""
industry: "Retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: 3d-experiences
year: 2026
status: "Concept"
stack: ["Vite", "TypeScript", "three.js", "postprocessing", "Canvas 2D", "localStorage", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "Cloudflare Workers AI", "FLUX.2 [klein] 4B", "rembg", "Python"]
stackLayers:
  frontend: ["Vite 8", "TypeScript", "three.js 0.187", "postprocessing 6", "Canvas 2D textures", "Freeman, Inter, JetBrains Mono and Noto Sans JP"]
  backend: []
  data: ["Catalogue scraped from calledelarache.com", "TypeScript data modules", "localStorage"]
  ai: ["FLUX.2 [klein] 4B on Cloudflare Workers AI", "rembg isnet-general-use"]
  infrastructure: ["Cloudflare Workers static assets", "Custom domain calle.weaveward.com", "Python asset tooling"]
designPalette:
  - name: "Ink"
    hex: "#0b0d14"
    role: "Night sky, panels on the dark scene and the page background"
  - name: "Paper"
    hex: "#efede8"
    role: "The receipt-style look panel and product cards"
  - name: "White"
    hex: "#f7f6f2"
    role: "Display headlines and interface text over the scene"
  - name: "Signal red"
    hex: "#e2261c"
    role: "Walker markers, outfit pins and the Add the whole look button"
  - name: "Walk green"
    hex: "#36e07a"
    role: "The pedestrian signal in the scene and the HUD"
results:
  - value: "6"
    label: "Walkers, each with a street-level camera shot at its own angle and a shoppable look"
    source: "calle-crossing: site/src/data/walkers.ts"
  - value: "23"
    label: "Real CALLE products in The Drop, each linked to its page on calledelarache.com"
    source: "calle-crossing: site/vite.config.ts"
  - value: "2.8 MB"
    label: "The whole built site, including the city, walker sprites and crowd"
    source: "calle-crossing: README.md"
featured: false
order: 415
evidence: ["calle-crossing: README.md", "calle-crossing: site/src/stage/stage.ts", "calle-crossing: site/src/stage/people.ts", "calle-crossing: site/src/stage/city.ts", "calle-crossing: site/src/ui/look.ts", "calle-crossing: site/src/ui/drop.ts", "calle-crossing: site/src/ui/bag.ts", "calle-crossing: site/src/data/walkers.ts", "calle-crossing: site/vite.config.ts", "calle-crossing: site/public/_headers", "calle-crossing: tools/gen.py", "calle-crossing: tools/build_assets.py"]
liveUrl: "https://calle.weaveward.com/"
discovery:
  llmsTxt: "https://calle.weaveward.com/llms.txt"
  sitemap: "https://calle.weaveward.com/sitemap.xml"
  robots: "https://calle.weaveward.com/robots.txt"
pageDesigns:
  - page: "The crossing"
    path: "/"
    summary: "The opening shot: six named walkers among about a hundred pedestrians on a rendered Shibuya scramble at blue hour, with the headline All we need is CALLE, a live JST clock and the walker index."
    jsonLd: ["WebSite", "Brand", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/crossing-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/crossing-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/crossing-mobile.webp", width: 480, height: 1039 }
  - page: "A walker look"
    path: "/"
    summary: "Raka at street level with the city in slow motion and depth of field, numbered pins on each garment, the Rugby Polo card open and the receipt-style look panel with IDR prices, a Low stock badge and Add the whole look."
    jsonLd: ["WebSite", "Brand", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/look-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/look-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/look-mobile.webp", width: 480, height: 1039 }
  - page: "Aerial view"
    path: "/"
    summary: "The camera rises over the whole scramble after the six looks, with the crossing, buildings, LED screens and crowd seen from above."
    jsonLd: ["WebSite", "Brand", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/aerial-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/aerial-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/aerial-mobile.webp", width: 480, height: 1039 }
  - page: "The drop"
    path: "/"
    summary: "An infinite draggable sheet of all 23 CALLE pieces, sold-out ones shown as Archive and each tagged with the walker who wears it."
    jsonLd: ["WebSite", "Brand", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/drop-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/drop-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/drop-mobile.webp", width: 480, height: 1039 }
  - page: "Fragrancia"
    path: "/"
    summary: "The three CALLE fragrances, DAYBREAK, LARACHE and AVILA, each linking to its product page on calledelarache.com."
    jsonLd: ["WebSite", "Brand", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/fragrancia-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/fragrancia-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/calle-crossing-3d-streetwear-lookbook/pages/fragrancia-mobile.webp", width: 480, height: 1039 }
galleryLayout: landscape
cover: "/work/calle-crossing-3d-streetwear-lookbook/interface-preview.png"
coverAlt: "CALLE The Crossing on a laptop, an iPad and a phone: the walker Raka at street level on a blurred Shibuya crossing, numbered pins on his rugby polo, shorts and wallet, a product card for the Rugby Polo and the look panel with IDR prices."
coverCaption: "Captured from the live site · Concept for CALLE DE LARACHE; walkers and city are rendered, the garments are real CALLE pieces."
sharingImage: "/work/calle-crossing-3d-streetwear-lookbook/interface-preview.png"
---

## The challenge

CALLE DE LARACHE is a Jakarta streetwear label whose home page is a single banner image with a Shop here button. The clothes are made to be worn in the street, but the site shows none of that: no people, no city, no sense of how the pieces go together.

A lookbook that sells has to show outfits on bodies in a place, let a visitor pick out one garment and see its price and stock, and still hand off to the store that takes the payment. It has to run in a browser on a laptop and a phone without a video file the size of a film, and keep every product readable by search engines and AI assistants.

## What we built

CALLE The Crossing is a concept for the label, built without a brief from them. The walkers and the city are rendered; every garment is a real CALLE piece with its real price, and every product links to its page on calledelarache.com.

- **Six walkers on one crossing.** Raka, Naya, Dimas, Sekar, Bayu and Juno cross a Shibuya scramble at blue hour among about a hundred pedestrians walking the other way
- **Stop the city on anyone.** Hover a walker or its marker and it is outlined; click it, use the index chips, the arrow keys or just scroll, and the camera flies to a street-level shot while the city drops into slow motion
- **Shop the outfit on the body.** Numbered pins sit on each garment, a pin opens a product card, and a receipt-style panel lists the pieces with IDR prices, Low stock and Archive badges, add to bag and add the whole look
- **The Drop.** After an aerial view, all 23 products sit on an infinite draggable sheet, sold-out pieces shown as Archive and each tagged with the walker who wears it
- **Fragrancia and a bag.** The three CALLE fragrances follow, and the bag persists in localStorage with every item linking to the store, because the hosted shop has no public cart API

## How it works

### Walkers from product photos

Each walker was generated with FLUX.2 [klein] 4B on Cloudflare Workers AI, using the real product photos as references: a front view picked from several variants, then side and back views generated from the chosen front so the person stays the same. rembg with isnet-general-use cuts them out, and eight generic crowd types get front and back views the same way.

### Directional billboards

Every walker is a sprite with three views. Each frame the angle between its walking direction and the camera picks front, side or back, and the side view is mirrored by heading, so a flat image reads as a person turning through the scene. Hover uses an alpha-accurate raycast, so only the painted body counts, and an outline shader marks it.

### A procedural city

The city is built in three.js with no downloaded models: a canvas-painted zebra X crossing and 止まれ road text, buildings with window textures, LED screens cycling CALLE slides, neon signs, street lamps and pedestrian signals synced with the HUD signal and a live JST clock.

### Scroll as a timeline

Scroll position maps to a timeline of hold and travel segments, each tied to a camera pose with its own field of view, time scale and depth of field. Long jumps, such as clicking a far walker, fly a scripted arc instead of cutting. At a look the time scale falls to 0.08, depth of field isolates the walker, buildings between the lens and the subject are hidden, and the outfit pins are projected from sprite-space coordinates every frame so they stay on the garment.

## Engineering insights

The first plan was a film, and the browser turned out to be the better camera.

- **Video first, then real time.** Seedance video was evaluated first, but BytePlus needs a finance profile before the model can be activated, so the film became a real-time scene that can also stop, turn and be shopped
- **Post effects tuned by eye.** Depth of field, bloom, vignette and AgX tone mapping run in one chain; a grazing warm light that put a maroon sheen on the clothes was removed, and bloom was tamed so the red LED slide does not tint the street
- **A path for phones.** Small screens and low-core devices skip depth of field and multisampling, render fewer crowd pedestrians, use SMAA and cap the pixel ratio at 1.5
- **Products stay text.** JSON-LD with the WebSite, the Brand and an ItemList of Products with IDR offers and stock, plus robots.txt, sitemap.xml and llms.txt, are generated at build time from the scraped catalogue
- **Small and cacheable.** The whole build is about 2.8 MB; hashed bundles under /static are cached as immutable and media under /assets for seven days on Cloudflare Workers static assets

## Design system

Night in the city, with the label's own type on top.

- **Colour.** Ink for the night and panels, paper for the receipt and product cards, warm white for headlines, signal red for markers, pins and the main button, and walk green for the pedestrian signal
- **Typography.** Freeman, the display face from CALLE's own site, for headlines and walker names, Inter for body text, JetBrains Mono for the HUD, prices and labels, and Noto Sans JP for the signage in the city
- **Components.** Floating walker markers, a walker index with portraits, numbered outfit pins, a product card, a receipt-style look panel with a barcode, stock badges, a draggable product sheet and a bag drawer
- **Layouts per device.** On a laptop the look panel sits beside the walker; on an iPad held upright and on phones it moves below the shot, and the phone path trades depth of field for a steadier frame rate

## Where this fits

Fashion and lifestyle labels that sell through a hosted store can use the same pattern: a story page that shows the clothes worn in a place, with every piece shoppable and the checkout left where it already works. See our [website development](/services/website-development) service, more work in [retail](/industries/retail), or [talk to us about your lookbook](/contact).
