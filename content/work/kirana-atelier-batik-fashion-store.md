---
title: "A batik store that finds your size before you ask."
slug: kirana-atelier-batik-fashion-store
project: "Kirana Atelier"
summary: "An online store concept for a batik fashion atelier that lets shoppers filter the collection, convert their measurements to a size, shop the lookbook and check out with Indonesian couriers and payments, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "localStorage", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Cormorant Garamond", "Manrope", "Original SVG ornaments and store maps", "Astro Image (WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Paper"
    hex: "#f5f0e6"
    role: "Page background"
  - name: "Ink"
    hex: "#1c1a17"
    role: "Text and primary buttons"
  - name: "Natural indigo"
    hex: "#26345c"
    role: "Accent, links and the making section"
  - name: "Soga brown"
    hex: "#8b5a3c"
    role: "Ornaments, labels and stars"
  - name: "Paper deep"
    hex: "#ede5d6"
    role: "Bands and summary panels"
  - name: "Soga pale"
    hex: "#e9dccb"
    role: "Notices and gift states"
  - name: "Success"
    hex: "#2f5d46"
    role: "Confirmations and free shipping"
results:
  - value: "32"
    label: "Static pages generated: 19 products, three journal articles, shop, lookbook, boutiques, help, bag and checkout"
    source: "sites/kirana-atelier build output"
  - value: "19"
    label: "Products in the catalogue: six dresses, four shirts, four outerwear pieces and five scarves and kain"
    source: "sites/kirana-atelier/src/data/products.ts"
  - value: "42"
    label: "Page designs captured from the live build: fourteen templates, each at laptop, iPad and phone sizes"
    source: "sites/kirana-atelier/showcase.json"
featured: false
order: 300
evidence: ["weaveward-showcase: sites/kirana-atelier/README.md", "weaveward-showcase: sites/kirana-atelier/showcase.json", "weaveward-showcase: sites/kirana-atelier/package.json", "weaveward-showcase: sites/kirana-atelier/astro.config.mjs", "weaveward-showcase: sites/kirana-atelier/src/data/products.ts", "weaveward-showcase: sites/kirana-atelier/src/data/site.ts", "weaveward-showcase: sites/kirana-atelier/src/data/sizing.ts", "weaveward-showcase: sites/kirana-atelier/src/lib/bag.ts", "weaveward-showcase: sites/kirana-atelier/src/lib/shipping.ts", "weaveward-showcase: sites/kirana-atelier/src/lib/discovery.ts", "weaveward-showcase: sites/kirana-atelier/src/components/SizeGuide.astro", "weaveward-showcase: sites/kirana-atelier/src/pages/cart/index.astro", "weaveward-showcase: sites/kirana-atelier/src/pages/checkout/index.astro", "weaveward-showcase: sites/kirana-atelier/src/pages/lookbook/index.astro", "weaveward-showcase: sites/kirana-atelier/src/pages/stores/index.astro", "weaveward-showcase: sites/kirana-atelier/src/pages/robots.txt.ts", "weaveward-showcase: sites/kirana-atelier/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/kirana-atelier/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/kirana-atelier"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/kirana-atelier/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/kirana-atelier/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/kirana-atelier/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/kirana-atelier/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Editorial hero, new-season rail, category grid, the making in three steps, lookbook, journal and boutique teasers and a validated newsletter signup."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop"
    path: "/shop/"
    summary: "The full collection with URL-driven filters, sort, active filter chips, hover second images and quick add with a size picker."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/shop-laptop.webp", width: 1200, height: 4417 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/shop-tablet.webp", width: 820, height: 5102 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/shop-mobile.webp", width: 480, height: 7301 }
  - page: "Product"
    path: "/products/laras-kawung-midi-dress/"
    summary: "Gallery with zoom lightbox, size selector and size guide, delivery estimate by city, motif story, care accordion, reviews and complete-the-look picks."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-laptop.webp", width: 1200, height: 4583 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-tablet.webp", width: 820, height: 6297 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-mobile.webp", width: 480, height: 9040 }
  - page: "Product with motif variants"
    path: "/products/parang-kain-panjang/"
    summary: "A one-size kain panjang whose Parang Rusak and Parang Barong motif variants switch the gallery."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-variant-laptop.webp", width: 1200, height: 4638 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-variant-tablet.webp", width: 820, height: 6401 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/product-variant-mobile.webp", width: 480, height: 9018 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with quantity steppers, size edit, remove with undo, gift wrap, the KIRANA10 promo code and free-shipping progress."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-laptop.webp", width: 1200, height: 1739 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-tablet.webp", width: 820, height: 3435 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-mobile.webp", width: 480, height: 4778 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The designed empty state of the bag with suggestions."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-empty-laptop.webp", width: 1200, height: 1882 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-empty-tablet.webp", width: 820, height: 2642 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/cart-empty-mobile.webp", width: 480, height: 3425 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Single-page checkout in three steps: contact, address and courier, and payment with validation."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/checkout-laptop.webp", width: 1200, height: 1834 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/checkout-tablet.webp", width: 820, height: 3431 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/checkout-mobile.webp", width: 480, height: 4826 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Order number, delivery and payment details, the order summary and the demo notice."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/confirmation-laptop.webp", width: 1200, height: 1740 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/confirmation-tablet.webp", width: 820, height: 3154 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/confirmation-mobile.webp", width: 480, height: 4633 }
  - page: "Lookbook"
    path: "/lookbook/"
    summary: "Tide and Bark, an editorial lookbook with shoppable hotspots on each photo."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/lookbook-laptop.webp", width: 1200, height: 6631 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/lookbook-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/lookbook-mobile.webp", width: 480, height: 10226 }
  - page: "Journal"
    path: "/journal/"
    summary: "Workshop journal with a lead story and two features."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/journal-laptop.webp", width: 1200, height: 2561 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/journal-tablet.webp", width: 820, height: 3665 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/journal-mobile.webp", width: 480, height: 5223 }
  - page: "Journal article"
    path: "/journal/reading-a-parang-motif/"
    summary: "Long-form article with a contents rail, pull quotes and the pieces it mentions."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "Article"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/article-laptop.webp", width: 1200, height: 5176 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/article-tablet.webp", width: 820, height: 6092 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/article-mobile.webp", width: 480, height: 8795 }
  - page: "About"
    path: "/about/"
    summary: "The atelier story, numbers, artisans and four written principles."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/about-laptop.webp", width: 1200, height: 4285 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/about-tablet.webp", width: 820, height: 7623 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/about-mobile.webp", width: 480, height: 10596 }
  - page: "Boutiques"
    path: "/stores/"
    summary: "Senopati and Prawirotaman boutiques with live open status, hours, services and illustrated maps."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "OpeningHoursSpecification"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/stores-laptop.webp", width: 1200, height: 3065 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/stores-tablet.webp", width: 820, height: 5050 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/stores-mobile.webp", width: 480, height: 7540 }
  - page: "Help"
    path: "/help/"
    summary: "FAQ for shipping, returns, exchanges, care and sizing, with a courier rate table."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/kirana-atelier-batik-fashion-store/pages/help-laptop.webp", width: 1200, height: 3179 }
    tablet: { src: "/work/kirana-atelier-batik-fashion-store/pages/help-tablet.webp", width: 820, height: 4680 }
    mobile: { src: "/work/kirana-atelier-batik-fashion-store/pages/help-mobile.webp", width: 480, height: 6815 }
galleryLayout: landscape
cover: "/work/kirana-atelier-batik-fashion-store/interface-preview.png"
coverAlt: "Kirana Atelier on a laptop, an iPad and a phone: the home page with the headline Drawn by hand, dyed by nature beside a photo of a woman in a black kebaya and batik kain at a carved wooden door, a batik cloth close-up and a Shop the collection button."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/kirana-atelier-batik-fashion-store/interface-preview.png"
---

## The challenge

Batik labels in Indonesia often sell through marketplace listings or chat, where a hand-drawn tulis piece sits next to a printed copy and the shopper has to ask for sizes, shipping costs and how to care for natural dyes. Returns are common because sizes differ between brands, and the story that justifies the price is lost.

A good batik store has to let people narrow a collection quickly, tell them their size from their own measurements, show delivery cost and dates before checkout, and take the payments Indonesians actually use: QRIS, virtual accounts and e-wallets. It also has to tell the story of the craft, and be readable by search engines and AI assistants.

## What we built

Kirana Atelier is a concept store for a Jakarta and Yogyakarta atelier making ready-to-wear in tulis and cap batik dyed with natural indigo and soga brown. The brand, artisans, products, prices and reviews are fictional, and no order is ever placed or paid.

- **Filters that live in the URL.** Category, motif, dye, size, colour and a dual price slider are kept in the query string, so a filtered view can be shared, with chips, counts and quick add with a size picker
- **A size guide that answers.** A measurement table plus a helper that turns chest and waist in centimetres into a Kirana size and selects it on the product
- **Delivery before checkout.** Each product estimates courier dates and costs for the shopper's city across 25 cities and shows the free-shipping threshold of Rp 2.000.000
- **A bag that stays honest.** Size edit, remove with undo, gift wrap with a card message, the KIRANA10 promo code and a free-shipping progress bar, synced across tabs
- **Indonesian checkout.** JNE REG, JNE YES, SiCepat REG and Jakarta-only GoSend Same Day, then QRIS, BCA or Mandiri virtual account, card with Luhn and expiry checks, GoPay or OVO, with inline validation and a saved draft
- **A shoppable lookbook.** Six looks in an asymmetric layout with hotspots that open the pieces worn
- **Craft and boutiques.** Three journal articles on care, motifs and indigo, and two boutiques with live open status in WIB and illustrated SVG maps

## How it works

### One catalogue, embedded

Products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and the bag stores only SKU, size, variant and quantity, so names and prices always come from the catalogue and can never go stale.

### Shared shipping rules

Cities, zones, couriers, rates and delivery days sit in one shipping module used by the product page, the bag, checkout, the help page and llms.txt, so the estimate a shopper sees on a dress is the price charged at checkout.

### Static pages, live state

Astro renders all 32 pages at build time. Small TypeScript modules add filters, the mini bag, the size helper, search with a slash shortcut and checkout, and keep the bag, the last order, the checkout draft and the chosen city in localStorage.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths and the captures cover fourteen templates, including the filled bag, the empty bag, checkout and the order confirmation.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; totals, the promo discount and the free-shipping progress are computed from the embedded catalogue and the shared policy values
- **State across tabs.** The bag listens for storage events, so a size changed in one tab updates the mini bag and the checkout open in another
- **Express is never free.** Standard couriers ship free over the threshold while express services stay charged, and GoSend is offered only for Jakarta addresses
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite with a SearchAction, adding CollectionPage, ItemList, Product with Offer, MerchantReturnPolicy, AggregateRating and Review, Article, AboutPage and FAQPage where they apply; the sitemap leaves out the bag and checkout, robots.txt names the search and AI crawlers and disallows them, llms.txt lists shipping, returns, payment, hours and addresses with a link to every product and article, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

An editorial fashion look on paper tones, where batik photography and the craft lead.

- **Colour.** Ivory paper as the ground, near-black ink for text and primary buttons, natural indigo for links and the making section, soga brown for ornaments and stars and a quiet green for confirmations, with every pair checked for AA contrast
- **Typography.** Cormorant Garamond for display with tight tracking and Manrope for interface and body, self-hosted through Fontsource on a fluid clamp() scale from 12 to 128 px
- **Layouts per device.** On a laptop the shop filters are a sidebar beside the grid; on an iPad they open as a side sheet; on a phone they become a bottom sheet, the product gallery turns into a swipe carousel with dots and add to bag sticks to the bottom of the screen
- **Components.** A slide-over mini bag, size guide dialog, zoom lightbox, accordions, steppers and toasts, original kawung and parang SVG ornaments, a 4 px spacing scale, hairline rules, 2 and 4 px radii and motion from 160 to 400 ms that switches off when the device asks for reduced motion

## Where this fits

Fashion labels, batik houses and craft brands can use the same pattern: a collection that is easy to narrow, sizes that come from measurements, and delivery and payment stated before checkout. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
