---
title: "An electronics store that answers the spec questions first."
slug: nyala-electronics-store
project: "Nyala"
summary: "An online store concept for a Jakarta electronics retailer that lets shoppers filter and compare gadgets, price variants and 0% instalments, estimate trade-in credit, check out with Indonesian couriers and payments and track orders, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Consumer electronics retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "astro:assets", "Fontsource", "localStorage", "@astrojs/sitemap", "@showcase/seo", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Space Grotesk", "Inter", "JetBrains Mono", "Inline SVG icon set", "astro:assets (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Ground"
    hex: "#0a0b0d"
    role: "Page background"
  - name: "Graphite"
    hex: "#14161a"
    role: "Cards, panels and drawers"
  - name: "Electric lime"
    hex: "#c6ff3d"
    role: "Primary actions, deal prices and success"
  - name: "Cyan"
    hex: "#3ddcff"
    role: "Secondary accent, info states and focus rings"
  - name: "Cool white"
    hex: "#eef2f6"
    role: "Body text and headings"
  - name: "Steel"
    hex: "#a9b1bc"
    role: "Secondary text"
  - name: "Signal red"
    hex: "#ff6b6b"
    role: "Errors and sold-out labels"
results:
  - value: "38"
    label: "Static pages generated, plus a 404: 24 products, five shop and category pages, home, compare, deals, trade-in, bag, checkout, confirmation, tracking and support"
    source: "sites/nyala-electronics build output"
  - value: "24"
    label: "Products in the catalogue: seven audio, four wearables, six smart home and seven accessories"
    source: "sites/nyala-electronics/src/data/products.ts"
  - value: "10"
    label: "Time-boxed deals with fixed start and end times in WIB"
    source: "sites/nyala-electronics/src/data/deals.ts"
featured: false
order: 320
evidence: ["weaveward-showcase: sites/nyala-electronics/README.md", "weaveward-showcase: sites/nyala-electronics/showcase.json", "weaveward-showcase: sites/nyala-electronics/package.json", "weaveward-showcase: sites/nyala-electronics/astro.config.mjs", "weaveward-showcase: sites/nyala-electronics/src/data/products.ts", "weaveward-showcase: sites/nyala-electronics/src/data/site.ts", "weaveward-showcase: sites/nyala-electronics/src/data/deals.ts", "weaveward-showcase: sites/nyala-electronics/src/data/tradein.ts", "weaveward-showcase: sites/nyala-electronics/src/data/orders.ts", "weaveward-showcase: sites/nyala-electronics/src/lib/catalog.ts", "weaveward-showcase: sites/nyala-electronics/src/lib/store.ts", "weaveward-showcase: sites/nyala-electronics/src/scripts/site.ts", "weaveward-showcase: sites/nyala-electronics/src/pages/robots.txt.ts", "weaveward-showcase: sites/nyala-electronics/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/nyala-electronics/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/nyala-electronics"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/nyala-electronics/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/nyala-electronics/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/nyala-electronics/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/nyala-electronics/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Bento-grid hero with launch photography, featured launches, categories, a deals strip with real end dates, compare and trade-in teasers, support promises and a newsletter sign-up."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "ItemList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/home-laptop.webp", width: 1200, height: 5282 }
    tablet: { src: "/work/nyala-electronics-store/pages/home-tablet.webp", width: 820, height: 8457 }
    mobile: { src: "/work/nyala-electronics-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop all"
    path: "/shop/"
    summary: "All 24 products with faceted filters and live counts for category, brand, price, rating, battery life, connectivity and colour, plus search, sort and a grid or list view."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "CollectionPage", "BreadcrumbList", "ItemList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/shop-laptop.webp", width: 1200, height: 4854 }
    tablet: { src: "/work/nyala-electronics-store/pages/shop-tablet.webp", width: 820, height: 5440 }
    mobile: { src: "/work/nyala-electronics-store/pages/shop-mobile.webp", width: 480, height: 9185 }
  - page: "Category"
    path: "/shop/audio/"
    summary: "A category landing with an art-directed header, price range and brands in plain text, and the same faceted filters scoped to the category."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "CollectionPage", "BreadcrumbList", "ItemList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/category-laptop.webp", width: 1200, height: 2690 }
    tablet: { src: "/work/nyala-electronics-store/pages/category-tablet.webp", width: 820, height: 3693 }
    mobile: { src: "/work/nyala-electronics-store/pages/category-mobile.webp", width: 480, height: 5414 }
  - page: "Product"
    path: "/products/nyala-orbit-watch-2/"
    summary: "Product page with a swipeable gallery, colour and storage chips that change price and stock, a 0% instalment calculator, delivery estimate by city, searchable spec sheet, reviews with a rating histogram filter, Q&A and a sticky mobile buy bar."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "ItemPage", "BreadcrumbList", "Product", "Brand", "Offer", "AggregateRating", "Review", "Rating", "PropertyValue"]
    laptop: { src: "/work/nyala-electronics-store/pages/product-laptop.webp", width: 1200, height: 6440 }
    tablet: { src: "/work/nyala-electronics-store/pages/product-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/nyala-electronics-store/pages/product-mobile.webp", width: 480, height: 11077 }
  - page: "Compare products"
    path: "/compare/"
    summary: "Side-by-side comparison of up to three products with highlighted differences, a differences-only switch, collapsible spec groups and shareable ?ids= links."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "BreadcrumbList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/compare-laptop.webp", width: 1200, height: 2968 }
    tablet: { src: "/work/nyala-electronics-store/pages/compare-tablet.webp", width: 820, height: 4374 }
    mobile: { src: "/work/nyala-electronics-store/pages/compare-mobile.webp", width: 480, height: 6190 }
  - page: "Deals"
    path: "/deals/"
    summary: "Time-boxed deals grouped into live, starting soon and recently ended, with WIB end times, live countdowns, honest was prices and category filters."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "CollectionPage", "BreadcrumbList", "ItemList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/deals-laptop.webp", width: 1200, height: 4052 }
    tablet: { src: "/work/nyala-electronics-store/pages/deals-tablet.webp", width: 820, height: 6410 }
    mobile: { src: "/work/nyala-electronics-store/pages/deals-mobile.webp", width: 480, height: 11077 }
  - page: "Trade-in estimate"
    path: "/trade-in/"
    summary: "Instant trade-in estimator by device, tier, age and condition with a transparent breakdown, a recycling case for dead devices and a saved TI reference."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "BreadcrumbList", "ListItem", "FAQPage", "Question", "Answer"]
    laptop: { src: "/work/nyala-electronics-store/pages/trade-in-laptop.webp", width: 1200, height: 3999 }
    tablet: { src: "/work/nyala-electronics-store/pages/trade-in-tablet.webp", width: 820, height: 6428 }
    mobile: { src: "/work/nyala-electronics-store/pages/trade-in-mobile.webp", width: 480, height: 10693 }
  - page: "Bag"
    path: "/cart/"
    summary: "The bag with quantity steppers, undo on remove, a NYALA50 promo code, a free-delivery progress bar, a 0% instalment hint and add-on suggestions."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "BreadcrumbList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/cart-laptop.webp", width: 1200, height: 2567 }
    tablet: { src: "/work/nyala-electronics-store/pages/cart-tablet.webp", width: 820, height: 4475 }
    mobile: { src: "/work/nyala-electronics-store/pages/cart-mobile.webp", width: 480, height: 6078 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "A three-step checkout with contact, address, courier delivery dates (GoSend for Jakarta only) and QRIS, virtual account, 0% instalment or PayLater payment, plus inline validation."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "CheckoutPage", "BreadcrumbList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/checkout-laptop.webp", width: 1200, height: 3053 }
    tablet: { src: "/work/nyala-electronics-store/pages/checkout-tablet.webp", width: 820, height: 4272 }
    mobile: { src: "/work/nyala-electronics-store/pages/checkout-mobile.webp", width: 480, height: 6485 }
  - page: "Order confirmed"
    path: "/checkout/confirmation/"
    summary: "An order confirmation with the order number, sample payment instructions, the delivery window and a clear notice that nothing was ordered, charged or shipped."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "BreadcrumbList", "ListItem"]
    laptop: { src: "/work/nyala-electronics-store/pages/confirmation-laptop.webp", width: 1200, height: 2077 }
    tablet: { src: "/work/nyala-electronics-store/pages/confirmation-tablet.webp", width: 820, height: 3295 }
    mobile: { src: "/work/nyala-electronics-store/pages/confirmation-mobile.webp", width: 480, height: 5599 }
  - page: "Track your order"
    path: "/track/"
    summary: "Order tracking by order number with a status timeline in WIB, courier waybill, sample orders, a not-found state and a delivery FAQ."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "WebPage", "BreadcrumbList", "ListItem", "FAQPage", "Question", "Answer"]
    laptop: { src: "/work/nyala-electronics-store/pages/track-laptop.webp", width: 1200, height: 2848 }
    tablet: { src: "/work/nyala-electronics-store/pages/track-tablet.webp", width: 820, height: 4416 }
    mobile: { src: "/work/nyala-electronics-store/pages/track-mobile.webp", width: 480, height: 6420 }
  - page: "Support"
    path: "/support/"
    summary: "Warranty registration with full validation and a success panel, filterable service centres with directions, and a grouped FAQ with real policy numbers."
    jsonLd: ["ElectronicsStore", "WebSite", "SearchAction", "PostalAddress", "MerchantReturnPolicy", "LocalBusiness", "ContactPage", "BreadcrumbList", "ListItem", "FAQPage", "Question", "Answer"]
    laptop: { src: "/work/nyala-electronics-store/pages/support-laptop.webp", width: 1200, height: 4948 }
    tablet: { src: "/work/nyala-electronics-store/pages/support-tablet.webp", width: 820, height: 7445 }
    mobile: { src: "/work/nyala-electronics-store/pages/support-mobile.webp", width: 480, height: 11077 }
galleryLayout: landscape
cover: "/work/nyala-electronics-store/interface-preview.png"
coverAlt: "Nyala on a laptop, an iPad and a phone: the dark home page with the headline Gear that stays switched on in white and lime above Shop new launches and Compare products buttons, with a bento grid of earbuds, a smartwatch and a lime 0% instalments tile beside or below it."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/nyala-electronics-store/interface-preview.png"
---

## The challenge

Indonesians buying earbuds, watches and smart home gear usually compare spec sheets across marketplace tabs, ask sellers in chat which variant is in stock, and only learn the instalment terms, the delivery fee and the real deal price at the last step. Flash sales with vague end times and crossed-out prices that never applied make shoppers distrust the discount.

A good electronics store has to make specs searchable and comparable, show the price and stock of the exact colour and storage chosen, spell out 0% instalments and trade-in value up front, and check out with the couriers and payments people use: QRIS, virtual accounts, card instalments and PayLater. It also has to be readable by search engines and AI assistants that answer product questions.

## What we built

Nyala is a concept store for a Jakarta retailer of audio, wearables, smart home and accessories, selling its own brand next to two partner brands, Ombak Acoustics and Kilat Labs. The brands, products, prices, people and reviews are fictional, and no order, booking or payment is ever processed.

- **Filters that live in the URL.** Category, brand, price, rating, battery life, connectivity and colour, each with live counts, plus search, sort, grid or list view and removable chips kept in the query string
- **Variants with real prices.** Colour and storage chips change the price and stock on the product page, with a 0% instalment calculator for 3, 6 or 12 months from Rp 500.000
- **Specs you can search.** Spec sheets grouped by category with a spec search, reviews filtered by a rating histogram and verified badge, and questions with an ask form
- **Compare up to three.** Products side by side with differences highlighted, an only-differences switch, collapsible spec groups and shareable `?ids=` links
- **Honest deals.** Ten deals grouped into live, starting soon and recently ended, with WIB times and countdowns, and an ended deal never shows a deal price
- **Trade-in in seconds.** Device type, tier, age and condition give a credit range with a breakdown, a recycling path for devices that do not power on and a saved reference
- **Indonesian checkout and tracking.** JNE REG, SiCepat BEST, AnterAja and Jakarta-only GoSend Instant with delivery dates, QRIS, virtual account, card instalments or PayLater, then order tracking with a status timeline in WIB

## How it works

### One catalogue, many pages

Products, variants, stock, specs, deals, couriers, cities and policies live in TypeScript data modules. The shop, product pages, compare, deals, llms.txt and llms-full.txt all read from them, so a spec or price is written once.

### Deal-aware prices

A single pricing helper works out the payable price for a variant at a given moment from the deal schedule, and the same rule feeds the product page, the bag and the Offer in the JSON-LD.

### Static pages, live state

Astro renders all 38 pages and the 404 at build time. Small vanilla TypeScript modules add filters, the bag drawer, compare, the trade-in estimator, checkout and tracking, and keep the bag, compare list, demo orders, helpful votes and questions in localStorage.

### Checked at three sizes

A QA script opens every page template at laptop, iPad and phone widths, including the filled bag, checkout, the order confirmation and a tracked sample order.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant see the same prices, deals and policies.

- **Prices from one place.** The bag stores the chosen variant and quantity while totals, savings, the NYALA50 promo and the free-delivery progress from Rp 750.000 are computed from shared values
- **State across tabs.** The bag, compare, checkout and confirmation pages listen for storage events, so a change in one tab shows up in the others
- **Express is never free.** Free delivery applies only to JNE REG and AnterAja, while SiCepat BEST and GoSend stay charged and GoSend is offered only for Jakarta addresses
- **Tracking that works offline.** Sample order numbers are listed on the page, invalid and not-found numbers get their own states, and orders placed through the demo checkout can be tracked too
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph and Twitter tags and one JSON-LD graph built on an ElectronicsStore with LocalBusiness service centres and a WebSite with a SearchAction, adding CollectionPage, BreadcrumbList, ItemList, ItemPage, Product with Brand, Offer, AggregateRating, Review and PropertyValue specs, FAQPage, ContactPage and CheckoutPage where they apply; the sitemap leaves out the bag, checkout and confirmation, robots.txt names the search and AI crawlers, llms.txt summarises store facts, delivery, payment and service centres with a link to every category and product, and llms-full.txt carries deals, the full FAQ and every product with its specs, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A dark tech look where product photography glows against near-black and lime marks what to press.

- **Colour.** A near-black ground with graphite panels, cool white text, electric lime for primary actions and deal prices, cyan for secondary accents and focus rings and signal red for errors and sold-out labels
- **Typography.** Space Grotesk for display, Inter for body and JetBrains Mono for every price, spec and order number, self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop the header shows the full navigation and search, the shop filters sit in a 260 px rail beside the grid and product and checkout summaries stay sticky; on an iPad the navigation moves into a drawer and the filters open as a full-width sheet; on a phone the product page and checkout also gain a sticky buy or pay bar at the bottom of the screen
- **Components.** A bento hero, glass panels, a slide-over bag drawer, chips, steppers, countdowns, toasts and one inline SVG icon set, on a 4 and 8 px spacing scale with motion from 150 to 400 ms that switches off when the device asks for reduced motion

## Where this fits

Gadget shops, appliance retailers and brand stores can use the same pattern: specs that can be searched and compared, prices tied to the exact variant, honest deals, and instalments, trade-in and delivery stated before checkout. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
