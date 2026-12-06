---
title: "A sofa you can turn, place and measure before you buy it."
slug: ruang-living-3d-furniture-store
project: "Ruang Living"
summary: "A 3D furniture store concept with a three.js room on the home page, product viewers with fabric variants and AR, a to-scale room planner and a working bag and checkout, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Furniture and home retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: 3d-experiences
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "three.js", "model-viewer", "WebXR", "GSAP", "glTF Transform", "SVG", "CSS custom properties", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "three.js", "@google/model-viewer", "GSAP", "SVG room planner", "Instrument Serif and Instrument Sans"]
  backend: []
  data: ["TypeScript and JSON data modules", "glTF-Binary models", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "glTF Transform", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Warm white"
    hex: "#f5f2ec"
    role: "Page background"
  - name: "Linen"
    hex: "#fbf9f5"
    role: "Cards, panels and inputs"
  - name: "Sand"
    hex: "#e4dccf"
    role: "Product stages and image placeholders"
  - name: "Clay"
    hex: "#c66b4a"
    role: "Accent, the arch in the home room, stars and progress"
  - name: "Clay deep"
    hex: "#a24e30"
    role: "Primary buttons, links and focus rings"
  - name: "Olive"
    hex: "#6e7351"
    role: "Secondary accent, badges and success"
  - name: "Charcoal"
    hex: "#232120"
    role: "Text, footer and checkout summary"
results:
  - value: "30"
    label: "Static pages generated: home, shop and four categories, fifteen product pages, room planner, inspiration, bag, checkout, confirmation, about, FAQ, credits and a 404 page"
    source: "sites/ruang-living build output"
  - value: "9"
    label: "Openly licensed glTF models from the Khronos glTF Sample Assets, optimised with WebP textures and served from the site, each credited with author and licence"
    source: "sites/ruang-living/src/data/model-credits.json and public/models"
featured: false
order: 430
evidence: ["weaveward-showcase: sites/ruang-living/README.md", "weaveward-showcase: sites/ruang-living/showcase.json", "weaveward-showcase: sites/ruang-living/package.json", "weaveward-showcase: sites/ruang-living/astro.config.mjs", "weaveward-showcase: sites/ruang-living/src/components/HeroScene.astro", "weaveward-showcase: sites/ruang-living/src/scripts/hero-scene.ts", "weaveward-showcase: sites/ruang-living/src/components/ProductViewer.astro", "weaveward-showcase: sites/ruang-living/src/scripts/product-viewer.ts", "weaveward-showcase: sites/ruang-living/src/scripts/card-viewers.ts", "weaveward-showcase: sites/ruang-living/src/scripts/planner.ts", "weaveward-showcase: sites/ruang-living/src/pages/products/[slug].astro", "weaveward-showcase: sites/ruang-living/src/pages/credits/index.astro", "weaveward-showcase: sites/ruang-living/src/pages/robots.txt.ts", "weaveward-showcase: sites/ruang-living/src/data/model-credits.json", "weaveward-showcase: sites/ruang-living/src/data/models.json", "weaveward-showcase: sites/ruang-living/src/data/products.ts", "weaveward-showcase: sites/ruang-living/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/ruang-living/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/ruang-living"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/ruang-living/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/ruang-living/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/ruang-living/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/ruang-living/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "A three.js room vignette with hotspots, featured 3D product cards, shop by room, the Jepara craft story, AR and planner tools, a shoppable look and reviews."
    jsonLd: ["FurnitureStore", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/home-laptop.webp", width: 1200, height: 5535 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop"
    path: "/shop/"
    summary: "All fifteen pieces with category tabs, search, a 3D and AR filter, room, material and price filters, sorting and a mobile filter sheet."
    jsonLd: ["FurnitureStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/shop-laptop.webp", width: 1200, height: 3283 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/shop-tablet.webp", width: 820, height: 6224 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/shop-mobile.webp", width: 480, height: 6249 }
  - page: "Category"
    path: "/shop/sofas/"
    summary: "One category, here sofas, with the same filters and its own ItemList."
    jsonLd: ["FurnitureStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/category-laptop.webp", width: 1200, height: 1657 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/category-tablet.webp", width: 820, height: 2735 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/category-mobile.webp", width: 480, height: 3486 }
  - page: "Product with 3D and variants"
    path: "/products/sora-curved-velvet-sofa/"
    summary: "A large 3D stage with orbit and zoom limits, five velvet variants, dimensions overlay and AR, plus specs, materials, care, delivery and assembly, reviews and related pieces."
    jsonLd: ["FurnitureStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "3DModel", "MediaObject"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/product-laptop.webp", width: 1200, height: 3546 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/product-tablet.webp", width: 820, height: 6383 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/product-mobile.webp", width: 480, height: 8592 }
  - page: "Product with photos"
    path: "/products/bale-carved-teak-daybed/"
    summary: "A photo-led product page for a piece without a 3D model, with the same buy box, specs and reviews."
    jsonLd: ["FurnitureStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/product-photo-laptop.webp", width: 1200, height: 3358 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/product-photo-tablet.webp", width: 820, height: 5978 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/product-photo-mobile.webp", width: 480, height: 7855 }
  - page: "Room planner"
    path: "/room-planner/"
    summary: "A top-down planner: room size in centimetres, true-size draggable footprints, rotation, door and walkway warnings, saved locally and added to the bag in one click."
    jsonLd: ["FurnitureStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/planner-laptop.webp", width: 1200, height: 1993 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/planner-tablet.webp", width: 820, height: 2821 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/planner-mobile.webp", width: 480, height: 4774 }
  - page: "Shop the look"
    path: "/inspiration/"
    summary: "Four styled rooms with hotspots that open the matching pieces, colour palettes and product lists."
    jsonLd: ["FurnitureStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/inspiration-laptop.webp", width: 1200, height: 3525 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/inspiration-tablet.webp", width: 820, height: 6094 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/inspiration-mobile.webp", width: 480, height: 7041 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag lines with colour and quantity changes, remove with undo, a free-delivery progress bar and a designed empty state."
    jsonLd: ["FurnitureStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/cart-laptop.webp", width: 1200, height: 1317 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/cart-tablet.webp", width: 820, height: 2407 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/cart-mobile.webp", width: 480, height: 3958 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact and address with validation, city-aware white-glove or courier delivery, assembly, delivery date and payment by QRIS, virtual account, e-wallet or card."
    jsonLd: ["FurnitureStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/checkout-laptop.webp", width: 1200, height: 2513 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/checkout-tablet.webp", width: 820, height: 3985 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/checkout-mobile.webp", width: 480, height: 6356 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "The demo order summary with payment, workshop, delivery and assembly steps, stating plainly that nothing was ordered or paid."
    jsonLd: ["FurnitureStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/confirmation-laptop.webp", width: 1200, height: 1574 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/confirmation-tablet.webp", width: 820, height: 3060 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/confirmation-mobile.webp", width: 480, height: 4770 }
  - page: "About"
    path: "/about/"
    summary: "The Jepara workshop story, numbers, the five-step making process, why the store is built around 3D, and the Kemang showroom."
    jsonLd: ["FurnitureStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/about-laptop.webp", width: 1200, height: 3104 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/about-tablet.webp", width: 820, height: 5700 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/about-mobile.webp", width: 480, height: 7323 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Grouped answers on 3D and AR, delivery and assembly, returns and warranty, payment and teak care."
    jsonLd: ["FurnitureStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/faq-laptop.webp", width: 1200, height: 2686 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/faq-tablet.webp", width: 820, height: 3552 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/faq-mobile.webp", width: 480, height: 5461 }
  - page: "Credits"
    path: "/credits/"
    summary: "Author, owner, licence and source for every glTF model, plus every Pexels photograph and the fonts and libraries used."
    jsonLd: ["FurnitureStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/ruang-living-3d-furniture-store/pages/credits-laptop.webp", width: 1200, height: 3268 }
    tablet: { src: "/work/ruang-living-3d-furniture-store/pages/credits-tablet.webp", width: 820, height: 5507 }
    mobile: { src: "/work/ruang-living-3d-furniture-store/pages/credits-mobile.webp", width: 480, height: 10122 }
galleryLayout: landscape
cover: "/work/ruang-living-3d-furniture-store/interface-preview.png"
coverAlt: "Ruang Living on a laptop, an iPad and a phone: the home page with the headline Jepara craft you can turn, place and plan., a 3D room with a curved velvet sofa, a silk pouf, a copper wall sconce and a terracotta planter in front of a clay arch, numbered hotspots on each piece and the Shop the collection button."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/ruang-living-3d-furniture-store/interface-preview.png"
---

## The challenge

Furniture is one of the hardest things to sell online in Indonesia. A sofa costs as much as a month or more of income, arrives in a van rather than a courier bag, and has to fit through a door and into a room that is often small. Photos on a marketplace listing cannot show how the fabric looks from the side, how big the piece really is or whether there will still be room to walk past it, so buyers either travel to a showroom or do not buy.

A furniture store that closes that gap has to let people look at a piece from every angle, change its fabric, see it at true size in their own room and check that the layout works, then deliver and assemble it. All of that must run on the phone people actually shop on, fall back gracefully when 3D is not available, and keep every size, material and price in text that search engines and AI assistants can read.

## What we built

Ruang Living is a concept store for design-led sofas, chairs, lighting and decor from Jepara teak workshops, with a showroom in Jakarta. The brand, people, products, prices and reviews are invented, and nothing can be ordered or paid.

- **A 3D room on the home page.** A three.js scene places a sofa, a wall sconce, a pouf and a planter in front of a plaster wall and a clay arch, with numbered hotspots that open product cards with View in 3D and Add to bag
- **Real models, honestly credited.** The nine 3D pieces are glTF sample models from the Khronos glTF Sample Assets, mostly by Eric Chadwick for Wayfair and with plants and flowers by Rico Cilliers, under CC0 1.0 or CC BY 4.0, credited on the credits page and under each product
- **A viewer on every modelled product.** A model-viewer stage with orbit and zoom limits, fabric swatches switched through glTF material variants, a turntable, a reset and a dimensions overlay that labels width, height and depth in centimetres
- **AR only where it works.** A View in your room button for WebXR, Scene Viewer and Quick Look that appears only when the device can open it, placing lights on the wall and everything else on the floor
- **A room planner to scale.** A top-down plan of your room in centimetres with true-size footprints you drag, nudge and rotate, warnings for overlaps, walls, the door swing and tight walkways, and one button that puts the whole layout in the bag
- **A full shop around it.** Fifteen products with search and filters, a bag with undo, and a checkout with white-glove or courier delivery by city, assembly, a delivery date and Indonesian payment methods, whose confirmation says nothing was ordered
- **Posters before pixels.** Every model has a still render from the same lighting, shown while it loads, when WebGL is off and on product cards until you hover them

## How it works

### A room from real models

The home scene loads four catalogue models with GLTFLoader, picks the sofa's Champagne fabric by reading the KHR_materials_variants extension itself, and stands them on a floor in front of a wall and arch built from simple shapes. Light comes from a RoomEnvironment, a sun with a soft shadow map drawn once, and a warm spotlight under the sconce. Contact shadows are rendered from below as depth, blurred twice and laid on the floor. Hotspots are HTML buttons whose positions are projected from 3D anchors on every frame, with a numbered legend underneath for keyboard and touch.

### Models made for the web

Each model was run through glTF Transform with its textures converted to WebP at 1024 pixels, 2048 for the hero sofa, and pruned and deduplicated while keeping the scene graph so the fabric variants survive. No Draco or meshopt compression is used, so no decoder has to download; the files sit in the site's own folder between about 0.4 and 2.8 MB. The licence of each was checked in its metadata and written into one credits file that feeds the credits page, the product pages and the structured data.

### A stage that degrades

Product pages render model-viewer with a poster image in its poster slot, a progress bar, and limits on how far you can orbit and zoom. Fabric swatches set the viewer's variant name; the dimensions button places hotspots at the corners of the model's bounding box and draws dashed lines between them. If WebGL is turned off or the model fails, the tools hide and a message explains that the render shows the piece. The AR button sits in model-viewer's AR slot, which shows only when the device supports one of the three AR modes.

### Checking the layout

The planner draws the room as an SVG in centimetres with a 50 cm grid and an 80 cm door. Pieces snap to 5 cm when dragged, move with the arrow keys in 5 or 25 cm steps and turn in 90 degree steps. After every change it checks each footprint against the walls, the door swing and every other piece, and measures the gap between pieces that face each other; gaps under the chosen 45, 60 or 90 cm walkway get a labelled line and a warning. The plan is saved in localStorage.

## Engineering insights

The 3D is there to answer questions a buyer has, and every answer also exists as plain text.

- **Light on slow devices.** The home scene caps the pixel ratio at 1.5, draws the sun's shadow only once, renders only while it is on screen and the tab is visible, and if the median frame takes longer than 40 ms it stops drifting and redraws only when the pointer moves
- **One context for many cards.** Product cards show a poster first; on devices with a fine pointer model-viewer loads when the browser is idle and a card's model loads on hover or focus, sharing one WebGL context across the page
- **Still images for everyone.** Before three.js is ready, or without WebGL, the home page shows hero stills rendered from the same scene, so the first view never waits on the GPU
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with a FurnitureStore and a WebSite with a SearchAction; product pages add an ItemPage, a Product with an Offer, shipping and return policy, AggregateRating and Review, and a 3DModel whose MediaObject points at the .glb as model/gltf-binary with the model's credit and licence; listings carry a CollectionPage with an ItemList, and there are AboutPage, CheckoutPage, FAQPage and BreadcrumbList nodes; the sitemap leaves out the bag and checkout, robots.txt names search and AI crawlers, llms.txt summarises prices, delivery, returns, payments and every product, and llms-full.txt carries the product, planner, look, FAQ and about text
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A warm, quiet showroom where the furniture is the colour.

- **Colour.** Warm white and linen surfaces, sand behind every product stage, clay for the arch and accents with a deeper clay for buttons and focus rings that holds AA contrast, olive for badges and success, and charcoal for text
- **Typography.** Instrument Serif for large, soft headlines with an italic accent word, Instrument Sans Variable for body text and controls, both self-hosted from Fontsource
- **Layouts per device.** On a laptop the headline overlays the left of the home scene and the camera frames the room into the right two thirds; on an iPad and a phone the copy sits above a shorter stage with the room recentred and product cards rise from the bottom; the planner puts its side panel beside the room on a laptop and below it on smaller screens, the viewer tools turn into icon buttons on phones, and shop filters open in a bottom sheet
- **Components.** Pulsing numbered hotspots, product cards, swatches, viewer tool buttons with pressed states, the planner with a checks list and a selected piece panel, a free-delivery bar and a validated checkout, with 44 px touch targets, labelled SVG pieces that report whether they are clear, and camera drift and parallax switched off when the device asks for reduced motion

## Where this fits

Furniture makers, lighting and decor brands, kitchen and bathroom showrooms and anyone selling large, considered pieces can use the same pattern: real 3D models with AR, a to-scale planner and a shop that keeps every fact in text. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, more work in [retail](/industries/retail), or [talk to us about your store](/contact).
