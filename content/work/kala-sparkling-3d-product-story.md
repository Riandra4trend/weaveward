---
title: "A drink you can turn in your hand before you buy it."
slug: kala-sparkling-3d-product-story
project: "Kala Sparkling"
summary: "A 3D scroll-story product site concept for an Indonesian botanical soda, with a procedural can that turns through each flavour, a working bag and checkout and a stockist finder, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Food and beverage"
industrySlug: food-beverage
services: [website-development]
portfolioGroup: 3d-experiences
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "three.js", "GSAP ScrollTrigger", "Lenis", "Canvas 2D", "CSS custom properties", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "three.js", "GSAP ScrollTrigger", "Lenis", "Canvas 2D labels", "Anton and DM Sans"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Stage"
    hex: "#0b0b0f"
    role: "Page background and the dark stage behind the can"
  - name: "Surface"
    hex: "#14141b"
    role: "Cards, panels and the bag summary"
  - name: "Paper"
    hex: "#f5f2ea"
    role: "Body text and light buttons"
  - name: "Jahe"
    hex: "#f6c333"
    role: "Jahe Lemon accent and the default call to action"
  - name: "Markisa"
    hex: "#ff7a1f"
    role: "Markisa accent"
  - name: "Rosella"
    hex: "#e8358a"
    role: "Rosella accent"
  - name: "Pandan"
    hex: "#4cc36b"
    role: "Serai Pandan accent and success states"
results:
  - value: "13"
    label: "Static pages generated: home, four flavour pages, shop, bag, checkout, confirmation, story, stockists, FAQ and a 404 page"
    source: "sites/kala-sparkling build output"
  - value: "39"
    label: "Page designs captured from the live build: thirteen views, including four scroll chapters, each at laptop, iPad and phone sizes"
    source: "sites/kala-sparkling/showcase.json"
featured: false
order: 420
evidence: ["weaveward-showcase: sites/kala-sparkling/README.md", "weaveward-showcase: sites/kala-sparkling/showcase.json", "weaveward-showcase: sites/kala-sparkling/package.json", "weaveward-showcase: sites/kala-sparkling/astro.config.mjs", "weaveward-showcase: sites/kala-sparkling/src/scene/can.ts", "weaveward-showcase: sites/kala-sparkling/src/scene/stage.ts", "weaveward-showcase: sites/kala-sparkling/src/scene/story.ts", "weaveward-showcase: sites/kala-sparkling/src/scene/viewer.ts", "weaveward-showcase: sites/kala-sparkling/src/scene/label.ts", "weaveward-showcase: sites/kala-sparkling/src/components/Story.astro", "weaveward-showcase: sites/kala-sparkling/src/layouts/BaseLayout.astro", "weaveward-showcase: sites/kala-sparkling/src/data/products.ts", "weaveward-showcase: sites/kala-sparkling/src/pages/robots.txt.ts", "weaveward-showcase: sites/kala-sparkling/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/kala-sparkling/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/kala-sparkling"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/kala-sparkling/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/kala-sparkling/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/kala-sparkling/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/kala-sparkling/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "The 3D scroll story followed by ingredients from named growers, a sugar comparison, a bundle teaser and a short FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Home, hero"
    path: "/"
    summary: "The opening chapter: the Jahe Lemon can glowing on the dark stage beside the headline and the brand in numbers."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/home-hero-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/home-hero-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/home-hero-mobile.webp", width: 480, height: 1039 }
  - page: "Home, Markisa chapter"
    path: "/"
    summary: "The can turns to its numbers side and wipes to the Markisa label while the stage glows orange."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/home-markisa-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/home-markisa-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/home-markisa-mobile.webp", width: 480, height: 1039 }
  - page: "Home, Rosella chapter"
    path: "/"
    summary: "The Rosella chapter shows the small-print side of the can on a magenta stage with its botanicals."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/home-rosella-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/home-rosella-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/home-rosella-mobile.webp", width: 480, height: 1039 }
  - page: "Home, line-up"
    path: "/"
    summary: "The last chapter, where the other three flavours slide in and line up beside the hero can."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/home-lineup-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/home-lineup-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/home-lineup-mobile.webp", width: 480, height: 1039 }
  - page: "Flavour"
    path: "/flavors/markisa/"
    summary: "One flavour with a draggable 3D can, tasting notes, botanicals and origins, a nutrition table, pairings and a single, 6 or 12-pack buy box."
    jsonLd: ["Organization", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "PropertyValue"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/flavor-laptop.webp", width: 1200, height: 4206 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/flavor-tablet.webp", width: 820, height: 6345 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/flavor-mobile.webp", width: 480, height: 8954 }
  - page: "Shop"
    path: "/shop/"
    summary: "Every flavour with a pack-size switch and the three mixed bundles, each with add to bag."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/shop-laptop.webp", width: 1200, height: 2571 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/shop-tablet.webp", width: 820, height: 4151 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/shop-mobile.webp", width: 480, height: 6404 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag lines with quantity steppers and undoable removal, a free-shipping progress bar and the order summary."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/cart-laptop.webp", width: 1200, height: 1368 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/cart-tablet.webp", width: 820, height: 2292 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/cart-mobile.webp", width: 480, height: 3152 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact, address, courier and payment steps with inline validation and a live order summary."
    jsonLd: ["Organization", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/checkout-laptop.webp", width: 1200, height: 2401 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/checkout-tablet.webp", width: 820, height: 3616 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/checkout-mobile.webp", width: 480, height: 5337 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "The demo order's number, lines and delivery details, stating plainly that nothing was ordered or paid."
    jsonLd: ["Organization", "WebSite", "WebPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/confirmation-laptop.webp", width: 1200, height: 1688 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/confirmation-tablet.webp", width: 820, height: 2520 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/confirmation-mobile.webp", width: 480, height: 3602 }
  - page: "Our story"
    path: "/story/"
    summary: "The brand's beginnings, a timeline, a schematic map of grower regions, the growers behind each botanical and how Kala is brewed."
    jsonLd: ["Organization", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/story-laptop.webp", width: 1200, height: 5064 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/story-tablet.webp", width: 820, height: 7315 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/story-mobile.webp", width: 480, height: 9867 }
  - page: "Stockists"
    path: "/stockists/"
    summary: "Cafes, restaurants and grocers by city with search and filters for venue type, flavour and chilled fridge."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/stockists-laptop.webp", width: 1200, height: 2923 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/stockists-tablet.webp", width: 820, height: 4601 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/stockists-mobile.webp", width: 480, height: 9424 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Answers on sugar, ingredients, shelf life, shipping, payment, damaged cans, stockists and wholesale, grouped by topic."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/kala-sparkling-3d-product-story/pages/faq-laptop.webp", width: 1200, height: 2291 }
    tablet: { src: "/work/kala-sparkling-3d-product-story/pages/faq-tablet.webp", width: 820, height: 3128 }
    mobile: { src: "/work/kala-sparkling-3d-product-story/pages/faq-mobile.webp", width: 480, height: 4368 }
galleryLayout: landscape
cover: "/work/kala-sparkling-3d-product-story/interface-preview.png"
coverAlt: "Kala Sparkling on a laptop, an iPad and a phone: the home page on a dark stage with the headline Real fruit. Real spice. Real fizz., a glowing 3D Jahe Lemon can in front of the outlined KALA wordmark, the brand in numbers and the Shop the range button."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/kala-sparkling-3d-product-story/interface-preview.png"
---

## The challenge

Small Indonesian drink brands sell against big names on supermarket shelves and delivery apps, where a product is a thumbnail and a price. Their own website is the one place they can show what is in the can, where the ingredients come from and why it tastes different, yet most stop at a product grid and a link to a marketplace.

A product site that does the brand justice has to make the product feel physical, tell the story in a few scrolls, and still answer plain questions: how much sugar, what it costs, where to buy it chilled. It must work on a mid-range phone, respect people who turn motion off, and keep every fact in text that search engines and AI assistants can read.

## What we built

Kala Sparkling is a concept site for a low-sugar botanical soda from Bandung in four flavours: Jahe Lemon, Markisa, Rosella and Serai Pandan. The brand, growers, stockists, prices and reviews are invented, and nothing can be ordered or paid.

- **A scroll story with one 3D can.** The home page pins a stage for six chapters; the can turns to a new side in each, wipes its label to the next flavour, and in the last chapter the other three cans slide in and line up
- **A can built in code.** No downloaded model: the can is lathed from a measured profile, with brushed aluminium, a pull tab with a rivet and labels drawn on a canvas at runtime
- **A viewer on every flavour page.** Drag to rotate with inertia, wheel or pinch to zoom within limits, arrow and plus or minus keys, and a chill toggle that beads the can with condensation
- **Facts before the fizz.** Tasting notes, botanicals and their origins, a nutrition table and a sugar comparison are HTML text, readable without running the 3D
- **Shop, bag and checkout.** Singles, 6 and 12-packs and three mixed bundles, a bag with undoable removal and a free-shipping bar, and a checkout with courier and payment choices whose confirmation says plainly that nothing was ordered
- **Stockists by city.** 18 venues in 7 cities, filtered by city, venue type, flavour and chilled fridge, with the filters in a bottom sheet on phones
- **A calm fallback.** With reduced motion or without WebGL the same chapters become ordinary stacked sections with still renders of the can

## How it works

### A can from a profile

Two LatheGeometry profiles turn a list of measured points into the domed base, the shoulder, the rolled rim and the lid, and a third forms the label band. The metal is a brushed MeshPhysicalMaterial with a canvas roughness map, lit by a RoomEnvironment through PMREMGenerator so the chrome has something to reflect, and a shader patch adds a rim glow and the liquid wipe between two labels.

### Labels drawn on canvas

Each label is drawn at runtime on a 2D canvas: wordmark, flavour name, botanical illustration, a numbers panel and small print with a barcode. The illustrations are stored once as SVG path data, so the same shapes appear as inline SVG on the pages and as Path2D on the can.

### Chapters on a scroll track

The story is a 500 svh track with a sticky stage. GSAP ScrollTrigger maps scroll progress to six chapters and Lenis smooths the wheel; the can follows the scroll, while text and the stage colour change on a timer of about 600 ms so they feel deliberate at any speed. Navigation dots scroll to a chapter, and the scene renders only while it is on screen and the tab is visible.

### Decided before first paint

An inline script in the head adds a class only when WebGL works and the device has not asked for reduced motion; otherwise, or if the scene fails to load, the page keeps the static story. three.js downloads only when the 3D story actually runs, and the still renders, exported from the same scene, double as posters while WebGL loads and as product images in the shop and bag.

## Engineering insights

The 3D is a layer on top of a complete, readable product site, not a replacement for it.

- **Budgeted for phones.** The pixel ratio is capped at 2 on desktop and 1.5 on phones, phones get fewer lathe segments, 1024 px labels and half the condensation droplets, and the GPU is freed on pagehide and rebuilt when a page returns from the back-forward cache
- **One scene, three uses.** The scroll story, the flavour viewer and the still export share the same stage, lights and can kit, so the fallback images match the live can exactly
- **Text stays text.** Calories, sugar, volume, ingredients, prices and origins are in the HTML, so the product is fully described even where the canvas never draws
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with the Organization and WebSite: an ItemList and FAQPage on the home page, a Product with an Offer and PropertyValue facts for calories, sugar, volume and caffeine on each flavour, a CollectionPage for the shop and stockists and an AboutPage for the story; the sitemap leaves out the bag and checkout, robots.txt names search and AI crawlers and disallows them, llms.txt summarises prices, shipping, shelf life, payment and stockists with a link to every page, and llms-full.txt carries the full text from the same data files
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A dark stage where each flavour brings its own light.

- **Colour.** A near-black stage and dark surfaces with warm paper text, and one accent per flavour: jahe yellow, markisa orange, rosella magenta and pandan green, which also tints the stage glow and the can's rim light in its chapter
- **Typography.** Anton for tall, condensed headlines and the wordmark, DM Sans Variable for body text, both self-hosted
- **Layouts per device.** On a laptop the can stands in the centre between the headline and the brand in numbers; on portrait screens such as an iPad held upright or a phone the can moves into the upper half and the chapter text sits below it, the line-up spacing tightens, the flavour page gains a sticky Add to bag bar and stockist filters open in a bottom sheet
- **Components.** Chapter dots, a pack-size switch, quantity steppers, a free-shipping bar, a validated checkout with an error summary and an FAQ accordion, with motion driven by GSAP in the story and switched off entirely when the device asks for reduced motion

## Where this fits

Drink, snack and personal care brands with a product worth looking at closely can use the same pattern: a 3D story that sells the object, with every fact in plain text and a shop behind it. See our [website development](/services/website-development) service, more work in [food and beverage](/industries/food-beverage), or [talk to us about your product site](/contact).
