---
title: "A shirt you design in 3D, priced live before you order."
slug: threadform-3d-tshirt-configurator
project: "Threadform"
summary: "A print-on-demand streetwear store concept that opens on a 3D clothes rack of cloth-simulated garments, with a configurator for prints, text and sizes, live price tiers, saved and shared designs and a working bag and checkout, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: 3d-experiences
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "three.js", "GLTFLoader", "Blender cloth simulation", "glTF", "Meshopt compression", "GSAP ScrollTrigger", "Canvas 2D", "SVG", "FileReader", "CSS custom properties", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "three.js with GLTFLoader and the Meshopt decoder", "GSAP ScrollTrigger", "Canvas 2D", "Unbounded, Inter and Pirata One"]
  backend: []
  data: ["TypeScript data modules", "Garment patterns and print zones in one JSON spec", "Simulated garments as GLB with baked occlusion", "localStorage", "URL hash share links"]
  ai: []
  infrastructure: ["Blender 4.5 cloth simulation at build time", "glTF-Transform with Meshopt compression", "Static generation", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Paper"
    hex: "#f2f1ec"
    role: "Page background and light surfaces"
  - name: "Ink"
    hex: "#0d0d0d"
    role: "Text, 2 px borders, offset shadows and dark sections"
  - name: "Electric orange"
    hex: "#ff4f1f"
    role: "Primary buttons, highlights, stickers and accents"
  - name: "Orange ink"
    hex: "#c2370b"
    role: "Orange text on paper at AA contrast"
  - name: "Stage"
    hex: "#e8e6de"
    role: "3D stage and product image backdrop with halftone"
  - name: "Card"
    hex: "#fbfaf6"
    role: "Cards, panels and inputs"
  - name: "Muted"
    hex: "#55534c"
    role: "Secondary text"
results:
  - value: "20"
    label: "Static pages generated: home, configurator, shop, eight product pages, bulk orders, size guide, bag, checkout, confirmation, about, FAQ, credits and a 404 page"
    source: "sites/threadform-studio build output"
  - value: "4"
    label: "Garments drafted as sewing patterns and hung on a hanger by cloth simulation in Blender: a classic tee, a boxy tee, a long sleeve and a hoodie with hood, pocket and drawstrings"
    source: "sites/threadform-studio/tools/garments/build.py"
  - value: "6"
    label: "Original print graphics drawn as SVG in code for the configurator"
    source: "sites/threadform-studio/src/data/graphics.ts"
  - value: "1 MB"
    label: "All four simulated garments and the hanger together, after quantization and Meshopt compression"
    source: "sites/threadform-studio/public/models"
featured: false
order: 440
evidence: ["weaveward-showcase: sites/threadform-studio/README.md", "weaveward-showcase: sites/threadform-studio/showcase.json", "weaveward-showcase: sites/threadform-studio/package.json", "weaveward-showcase: sites/threadform-studio/astro.config.mjs", "weaveward-showcase: sites/threadform-studio/tools/garments/build.py", "weaveward-showcase: sites/threadform-studio/tools/garments/pack.mjs", "weaveward-showcase: sites/threadform-studio/src/data/garment-spec.json", "weaveward-showcase: sites/threadform-studio/src/data/garment-models.json", "weaveward-showcase: sites/threadform-studio/public/models", "weaveward-showcase: sites/threadform-studio/src/scene/garment.ts", "weaveward-showcase: sites/threadform-studio/src/scene/rack.ts", "weaveward-showcase: sites/threadform-studio/src/scene/stage.ts", "weaveward-showcase: sites/threadform-studio/src/scene/prints.ts", "weaveward-showcase: sites/threadform-studio/src/scene/viewer.ts", "weaveward-showcase: sites/threadform-studio/src/scene/story.ts", "weaveward-showcase: sites/threadform-studio/src/scripts/configurator.ts", "weaveward-showcase: sites/threadform-studio/src/lib/design.ts", "weaveward-showcase: sites/threadform-studio/src/data/catalog.ts", "weaveward-showcase: sites/threadform-studio/src/data/graphics.ts", "weaveward-showcase: sites/threadform-studio/src/data/model-credits.json", "weaveward-showcase: sites/threadform-studio/src/pages/customize.astro", "weaveward-showcase: sites/threadform-studio/src/pages/index.astro", "weaveward-showcase: sites/threadform-studio/src/layouts/BaseLayout.astro", "weaveward-showcase: sites/threadform-studio/src/pages/robots.txt.ts"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/threadform-studio/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/threadform-studio"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/threadform-studio/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/threadform-studio/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/threadform-studio/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/threadform-studio/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "The clothes rack hero, then the scroll story of one hanging garment, drops and best sellers, how it works, fabric facts, bulk teaser, reviews and FAQ."
    jsonLd: ["ClothingStore", "WebSite", "SearchAction", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Home, rack"
    path: "/"
    summary: "The first screen: eight drops on hangers along a clothes rail, the Kawung Tee turned to face the visitor with its name, meta line and actions under it."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/home-hero-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/home-hero-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/home-hero-mobile.webp", width: 480, height: 1039 }
  - page: "Home, rack moved to a hoodie"
    path: "/"
    summary: "The rack after moving along the rail: the Gunungan Hoodie faces the visitor with its back print while the tees turn side-on."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/home-rack-hoodie-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/home-rack-hoodie-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/home-rack-hoodie-mobile.webp", width: 480, height: 1039 }
  - page: "Home, print chapter"
    path: "/"
    summary: "The add your print chapter, with the hanging boxy tee turned to show its Ombak back print."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/home-print-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/home-print-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/home-print-mobile.webp", width: 480, height: 1039 }
  - page: "Customise"
    path: "/customize/"
    summary: "The 3D configurator around a garment on its hanger with garment, weight, colour, print zones, preset graphics, upload, text, placement map, print method, sizes and live tier pricing, followed by the steps, pricing tables and FAQ."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "HowTo", "HowToStep", "Product", "AggregateOffer", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-laptop.webp", width: 1200, height: 3875 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-tablet.webp", width: 820, height: 6519 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-mobile.webp", width: 480, height: 9398 }
  - page: "Customise, designed shirt"
    path: "/customize/"
    summary: "A Blaze Orange tee on its hanger with the Ombak graphic placed on the front, the print following the folds, beside the placement map."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "HowTo", "Product", "AggregateOffer", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-designed-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-designed-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/customize-designed-mobile.webp", width: 480, height: 1039 }
  - page: "Shop"
    path: "/shop/"
    summary: "All drops with search, garment, colour, drop and size filters, sorting and a quick view sheet."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/shop-laptop.webp", width: 1200, height: 2677 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/shop-tablet.webp", width: 820, height: 4403 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/shop-mobile.webp", width: 480, height: 8623 }
  - page: "Product"
    path: "/products/ombak-boxy/"
    summary: "One drop with a small 3D preview of the garment on its hanger in the product colour, renders and a photo, size picker, add to bag, Customise this, story, measurements and reviews."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/product-laptop.webp", width: 1200, height: 3698 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/product-tablet.webp", width: 820, height: 5581 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/product-mobile.webp", width: 480, height: 7714 }
  - page: "Bulk orders"
    path: "/bulk-orders/"
    summary: "Price tiers and lead times for communities and companies with a validated enquiry form and a demo success state."
    jsonLd: ["ClothingStore", "WebSite", "ContactPage", "BreadcrumbList", "OfferCatalog", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/bulk-orders-laptop.webp", width: 1200, height: 5493 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/bulk-orders-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/bulk-orders-mobile.webp", width: 480, height: 11077 }
  - page: "Size guide"
    path: "/size-guide/"
    summary: "How to measure, a chart per garment and a helper that turns body measurements into a recommended size."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/size-guide-laptop.webp", width: 1200, height: 3915 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/size-guide-tablet.webp", width: 820, height: 5921 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/size-guide-mobile.webp", width: 480, height: 8080 }
  - page: "Bag"
    path: "/cart/"
    summary: "Custom designs with their 3D thumbnails and size breakdowns plus drops, with edit, remove with undo and a free shipping meter."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/cart-laptop.webp", width: 1200, height: 1391 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/cart-tablet.webp", width: 820, height: 2573 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/cart-mobile.webp", width: 480, height: 3746 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact, address, courier (JNE, SiCepat, GoSend in Bandung) and payment (QRIS, virtual account, e-wallet) with inline validation and a live summary."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/checkout-laptop.webp", width: 1200, height: 2536 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/checkout-tablet.webp", width: 820, height: 3954 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/checkout-mobile.webp", width: 480, height: 5666 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "The demo order number, design thumbnails, delivery and payment details and next steps, stating plainly that nothing was ordered or paid."
    jsonLd: ["ClothingStore", "WebSite", "WebPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/confirmation-laptop.webp", width: 1200, height: 1961 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/confirmation-tablet.webp", width: 820, height: 3465 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/confirmation-mobile.webp", width: 480, height: 5130 }
  - page: "About"
    path: "/about/"
    summary: "The studio's story, team and process from knitting to folding, with a studio visit panel."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/about-laptop.webp", width: 1200, height: 4897 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/about-tablet.webp", width: 820, height: 8951 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/about-mobile.webp", width: 480, height: 11077 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Every question grouped by design and print, orders and pricing, shipping and returns, and fabric and care."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/faq-laptop.webp", width: 1200, height: 3363 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/faq-tablet.webp", width: 820, height: 4618 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/faq-mobile.webp", width: 480, height: 7093 }
  - page: "Credits"
    path: "/credits/"
    summary: "How the garments were cut as sewing patterns and simulated in Blender, which model libraries were checked, plus photo, font and library credits."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/threadform-3d-tshirt-configurator/pages/credits-laptop.webp", width: 1200, height: 5138 }
    tablet: { src: "/work/threadform-3d-tshirt-configurator/pages/credits-tablet.webp", width: 820, height: 8287 }
    mobile: { src: "/work/threadform-3d-tshirt-configurator/pages/credits-mobile.webp", width: 480, height: 11077 }
galleryLayout: landscape
cover: "/work/threadform-3d-tshirt-configurator/interface-preview.png"
coverAlt: "Threadform on a laptop, an iPad and a phone: the home page with the headline Spin it. Style it. Print it. above a clothes rack of cloth-simulated tees and hoodies, the orange Kawung Tee turned to face the viewer with its name, price and the Customise this and View drop buttons under the rail."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/threadform-3d-tshirt-configurator/interface-preview.png"
---

## The challenge

Custom printed shirts are a big business in Indonesia: community tees, campus and office merchandise, event crews and small clothing labels all order them. Most of these orders still run through chat. A customer sends a logo, the studio mocks it up on a flat template, the price changes with the quantity and the print method, and every change means another round of messages and another mockup before anyone knows what the shirt will look like or cost.

A store that replaces that loop has to let people place their own artwork and text on the real garment, see it from the front, back and side, and know the price per piece at every quantity before they order. It must keep their artwork private, let them save and share a design with their group, work on a phone, and still work when 3D cannot run, with every product fact in text that search engines and AI assistants can read.

## What we built

Threadform is a concept print-on-demand streetwear studio in Bandung that prints heavyweight tees, boxy tees, long sleeves and hoodies its customers design themselves. The brand, people, products, prices and reviews are invented, and nothing can be ordered or paid.

- **Garments sewn and hung in Blender.** No suitable openly licensed shirt or hoodie model was found in Poly Haven or the Khronos glTF Sample Assets, so all four garments are drafted as sewing patterns and hung on a hanger by cloth simulation, with that search recorded on the credits page
- **A clothes rack as the first screen.** The eight drops hang side-on from one rail and the focused one turns to face you; drag, swipe, the wheel, arrow keys, buttons or a tap move along it, and every garment swings on its hook as the rail moves
- **Three print zones.** Front, back and left sleeve each take up to four layers, printed in cloth space so they follow every fold, and kept in step with a 2D placement map you can drag, resize and rotate
- **Graphics, uploads and text.** Six original SVG graphics, PNG or JPG uploads that are read in the browser and never sent anywhere, and text in Unbounded, Inter or Pirata Gothic that bends into an arch or a smile
- **Live tier pricing.** DTG or screen print, sizes S to XXL and a price per piece that drops at 12, 24 and 48 pieces, with a nudge telling you how many more pieces reach the next tier
- **Designs that travel.** Undo and redo, an autosaved draft, My designs saved on the device, share links that carry the design in the URL and bag lines that reopen in the configurator
- **A thumbnail from the shirt itself.** Adding to the bag renders a front view of the 3D garment, which follows the design through the bag, checkout and confirmation
- **A full shop around it.** A scroll story on the home page, eight drops with filters and quick view, a size helper, a bulk enquiry form and a checkout with Indonesian couriers and payments whose confirmation says nothing was ordered

## How it works

### Garments from sewing patterns

A Blender script drafts each garment as a flat pattern from measurements in one JSON file, the same file that sets the print zones on the site: front and back with their sleeves, the collar band, cuffs and hem band, and for the hoodie the three pieces of its hood. It meshes the pattern with a constrained Delaunay triangulation, welds the pieces at the seams and lets Blender's cloth solver hang the garment on a hanger, with a slim form inside for a worn garment's depth, so the folds, the drape and the hanging sleeves all come from the simulation. The hood falls behind the neck; once the cloth has settled, the kangaroo pocket is lifted off the front as a second layer and two drawstrings are laid down the chest. Ambient occlusion is baked into vertex colours, and each GLB carries three sets of coordinates: one for the knit at real scale, a panel atlas and a sleeve chart in pattern centimetres. Quantization and Meshopt compression bring each garment to about a quarter of a megabyte.

In the browser, cotton is a MeshPhysicalMaterial with sheen, the baked occlusion and knit and rib normal maps drawn into canvases at real scale. A key light rakes across the folds from the upper front left, with a fill and a rim, and all three follow the camera so a back or side view is lit as well as the front; a low RoomEnvironment and a contact shadow rendered from the garment's depth and blurred twice finish the stage.

### A rack that swings

The rack lays the eight garments out from their real depths in the model manifest: side-on garments press together like clothes on a full rail, and the focused one gets room from its own half width plus its neighbour's depth, so nothing covers it. A drop with only a back print turns to show it. Each garment is a pendulum on its hook, a spring and damper driven by the rail's acceleration with a slightly different period per garment, so they lag, swing and settle when the rail moves. Drag and swipe carry inertia and snap to a garment, the wheel only takes sideways movement so the page still scrolls, and the focused drop's name, garment, colour and price are announced politely to screen readers.

### One drawing, two views

Each zone's layers are drawn into a canvas by a single function that handles graphics, uploads and curved text, setting each letter along an arc. On the garment that canvas textures an overlay built in cloth space: the garment's own triangles inside the zone get coordinates from the pattern, so the print follows every fold, reads the right way round and stops cleanly at the zone's edge. The same canvas feeds the 2D placement map, so the two always agree. The map supports drag, a resize handle, a rotate handle that snaps to 45 degrees and keyboard control with arrows, brackets, plus, minus and Delete.

### Pricing by the piece

Each piece costs the blank in its fabric weight plus a price for every zone in use, then a tier discount of 10, 17 or 25 percent applies from 12, 24 and 48 pieces of one design. Screen print is cheaper per zone but starts at 24 pieces; below that the configurator explains the minimum and offers a one tap switch back to DTG.

### Saving and sharing

Every change is pushed onto a history stack, while drags and sliders count as one step when the gesture ends, so undo and redo work from buttons or Ctrl+Z and Ctrl+Shift+Z. Share links encode the design as base64url JSON in the URL hash, leaving uploaded images out so they stay on the device, and incoming links are checked field by field before they load. Saved designs and the bag live in localStorage with their thumbnails.

## Engineering insights

The 3D does the selling, but the configurator never depends on it.

- **Rendering only when needed.** The pixel ratio is capped at 2, or 1.5 on phones, frames render only while something moves, each model loads once and its geometry is shared by every garment on the rack, viewers pause off screen and are disposed when the page is left, and three.js loads only when WebGL works
- **Posters for reduced motion and no WebGL.** The layout sets the 3D class only when WebGL is available and reduced motion is not requested; otherwise the home page shows a poster of the rack with every drop as a card, exported from the same scene like the story posters, and the configurator shows plain renders while every control, the placement map and pricing keep working
- **Artwork stays private.** Uploads are read with FileReader into a canvas on the device and kept out of share links, and the configurator warns when an image is under 1200 pixels and may print soft
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with a ClothingStore and a WebSite with a SearchAction; the configurator adds a HowTo with HowToStep nodes, a Product per garment with an AggregateOffer for its price range and an FAQPage; product pages carry an ItemPage, Product, Offer, AggregateRating and Review, with CollectionPage, ContactPage with an OfferCatalog, AboutPage, CheckoutPage and BreadcrumbList elsewhere; the sitemap leaves out the bag and checkout, robots.txt names search and AI crawlers, and llms.txt and llms-full.txt are generated from the same data as the pages, with prices, tiers, couriers, payments, returns, sizes and every product
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

Loud streetwear graphics on paper, with the shirt as the hero.

- **Colour.** Paper and card surfaces, ink for text, thick borders and offset shadows, electric orange for buttons and stickers with a deeper orange ink for text that holds AA contrast, and a halftone stage behind the configurator and product previews
- **Typography.** Unbounded for heavy, tight headlines, Inter Variable for body text and controls, and Pirata One as a blackletter option in the text tool, all self-hosted from Fontsource
- **Layouts per device.** On a laptop the headline and intro sit above a rack that runs the full width, with the focused drop's name and actions under the rail, and the configurator puts its controls beside the viewer; on an iPad and a phone the rack frames the focused garment large with its neighbours cut by the edges, the navigation collapses into a menu, shop filters open in a full-height sheet and product pages gain a sticky buy bar
- **Components.** Offset-shadow buttons, the rack controls and position counter, the configurator tabs, colour swatches, the placement map with handles, a tier meter, product cards and a quick view dialog, with keyboard control for every placement action and the rack and scroll story replaced by posters when the device asks for reduced motion

## Where this fits

Print shops, merchandise suppliers, uniform makers and clothing labels that sell made-to-order pieces can use the same pattern: garments simulated from their own sewing patterns, a configurator that prices every choice live, and designs people can save and share. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, more work in [retail](/industries/retail), or [talk to us about your store](/contact).
