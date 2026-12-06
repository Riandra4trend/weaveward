---
title: "Same-day groceries with slots people can trust."
slug: petik-fresh-online-grocery
project: "Petik Fresh Market"
summary: "An online grocery concept for Jabodetabek that checks your area and next 2-hour slot, sells weighed produce with honest unit prices, turns recipes into a full cart and tracks the order, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Grocery retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "astro:assets", "Fontsource", "localStorage", "@astrojs/sitemap", "@showcase/seo", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Figtree Variable", "Inline SVG icons and drawn packshots", "astro:assets (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Shared delivery, pricing, search and tracker modules", "localStorage", "Static search index (JSON)"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Fresh green"
    hex: "#1f8a4c"
    role: "Brand mark, icons, progress and large accents"
  - name: "Green ink"
    hex: "#1a7a43"
    role: "Buttons, steppers and links at AA contrast"
  - name: "Forest"
    hex: "#0d3a21"
    role: "Top bar, footer and dark sections"
  - name: "Tomato"
    hex: "#e5483d"
    role: "Promo badges, map pins and error accents"
  - name: "Tomato ink"
    hex: "#c4352b"
    role: "Promo cards and error text"
  - name: "Sunny yellow"
    hex: "#ffc83d"
    role: "Highlights, the slot pill and the current tracker step"
  - name: "Ink"
    hex: "#13201a"
    role: "Body text"
  - name: "Warm grey"
    hex: "#f6f4f0"
    role: "Surfaces, tiles and panels"
results:
  - value: "102"
    label: "Static pages generated: 80 products, 9 aisles, 4 recipes and the recipe index, home, search, delivery, FAQ, cart, checkout, confirmation and order history"
    source: "sites/petik-fresh build output"
  - value: "80"
    label: "Products in the catalogue across nine aisles, with weight options for loose produce and pack sizes for the rest"
    source: "sites/petik-fresh/src/data/products.ts"
  - value: "5"
    label: "Delivery areas with their own fee, lead time, 2-hour windows and covered districts"
    source: "sites/petik-fresh/src/lib/delivery.ts"
featured: false
order: 340
evidence: ["weaveward-showcase: sites/petik-fresh/README.md", "weaveward-showcase: sites/petik-fresh/showcase.json", "weaveward-showcase: sites/petik-fresh/package.json", "weaveward-showcase: sites/petik-fresh/src/lib/delivery.ts", "weaveward-showcase: sites/petik-fresh/src/lib/pricing.ts", "weaveward-showcase: sites/petik-fresh/src/lib/search.ts", "weaveward-showcase: sites/petik-fresh/src/lib/tracker.ts", "weaveward-showcase: sites/petik-fresh/src/data/site.ts", "weaveward-showcase: sites/petik-fresh/src/data/products.ts", "weaveward-showcase: sites/petik-fresh/src/components/Header.astro", "weaveward-showcase: sites/petik-fresh/src/pages/p/[slug].astro", "weaveward-showcase: sites/petik-fresh/src/pages/recipes/[slug].astro", "weaveward-showcase: sites/petik-fresh/src/pages/cart.astro", "weaveward-showcase: sites/petik-fresh/src/pages/checkout/index.astro", "weaveward-showcase: sites/petik-fresh/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/petik-fresh/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/petik-fresh"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/petik-fresh/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/petik-fresh/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/petik-fresh/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/petik-fresh/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Leaf-tag hero with a live area and slot checker, grower facts, nine drawn aisle tiles, weekly promos with a copyable SEGAR15 code, this week's harvest beside the Lembang, Malang and Dieng growers, buy again from saved orders, how it works and recipes"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/home-laptop.webp", width: 1200, height: 5668 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/home-tablet.webp", width: 820, height: 8668 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Category"
    path: "/c/vegetables/"
    summary: "Aisle page with photo hero and facts, subcategory chips, filters for price, organic, promo, origin and brand (a side panel on laptop, a sheet on iPad and mobile), sort by popularity, price or unit price, filter chips, URL sync and an empty state"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/category-laptop.webp", width: 1200, height: 2929 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/category-tablet.webp", width: 820, height: 4870 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/category-mobile.webp", width: 480, height: 7975 }
  - page: "Product (weighed)"
    path: "/p/rambutan/"
    summary: "Weighed produce page with photo, freshness strip, origin, price per kg, 250 g, 500 g and 1 kg options with the actual-weight note, substitution preference, quantity, storage tips, nutrition table, recipes it is used in, similar products and a sticky add bar on touch layouts"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "ItemPage", "Product", "Brand", "Offer", "UnitPriceSpecification", "QuantitativeValue", "PropertyValue", "Country", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/product-laptop.webp", width: 1200, height: 2485 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/product-tablet.webp", width: 820, height: 4036 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/product-mobile.webp", width: 480, height: 6574 }
  - page: "Product (pack)"
    path: "/p/sambal-terasi/"
    summary: "Packed product drawn as an SVG packshot, with pack size, unit price per 100 g, substitution preference, storage tips and similar products"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "ItemPage", "Product", "Offer", "UnitPriceSpecification", "PropertyValue", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/product-pack-laptop.webp", width: 1200, height: 2028 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/product-pack-tablet.webp", width: 820, height: 3419 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/product-pack-mobile.webp", width: 480, height: 5758 }
  - page: "Search results"
    path: "/search/?q=kangkng"
    summary: "Typo-tolerant search across English and Indonesian names and tags with a did-you-mean notice, popular searches, product cards with quick add and an empty state that points to every aisle"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/search-laptop.webp", width: 1200, height: 1467 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/search-tablet.webp", width: 820, height: 2145 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/search-mobile.webp", width: 480, height: 3745 }
  - page: "Recipes"
    path: "/recipes/"
    summary: "Recipe index with how the one-tap shopping list works and four recipe cards with time, servings and the number of ingredients to add"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/recipes-laptop.webp", width: 1200, height: 1440 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/recipes-tablet.webp", width: 820, height: 2660 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/recipes-mobile.webp", width: 480, height: 5588 }
  - page: "Recipe"
    path: "/recipes/gado-gado/"
    summary: "Recipe with photo, timings, a servings scaler that rescales every amount and pack, ingredient checklist with live prices, add all ingredients to cart, numbered method, cook's notes and nutrition per serving"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "Recipe", "NutritionInformation", "HowToStep", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/recipe-laptop.webp", width: 1200, height: 2591 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/recipe-tablet.webp", width: 820, height: 4783 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/recipe-mobile.webp", width: 480, height: 7260 }
  - page: "Delivery"
    path: "/delivery/"
    summary: "Coverage map, area cards with fees, windows, cut-offs and covered districts, slot rules with a sample slot strip, the 24-hour freshness guarantee and delivery questions"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "DeliveryChargeSpecification", "AdministrativeArea", "PriceSpecification", "FAQPage", "Question", "Answer", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/delivery-laptop.webp", width: 1200, height: 2845 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/delivery-tablet.webp", width: 820, height: 5186 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/delivery-mobile.webp", width: 480, height: 8599 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Grouped accordions on delivery and slots, freshness and weighed items, orders, substitutions and payment, and contact, with topic navigation"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "FAQPage", "Question", "Answer", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/faq-laptop.webp", width: 1200, height: 2190 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/faq-tablet.webp", width: 820, height: 3188 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/faq-mobile.webp", width: 480, height: 5426 }
  - page: "Cart"
    path: "/cart/"
    summary: "Cart with steppers, remove with undo, a substitution preference per line, progress to the minimum order and free delivery, promo code, crates or paper bags, totals and a sticky checkout bar on mobile; noindex"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/cart-laptop.webp", width: 1200, height: 2388 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/cart-tablet.webp", width: 820, height: 3951 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/cart-mobile.webp", width: 480, height: 6703 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Checkout with three days of 2-hour slots computed from area rules and bookings (full and past windows disabled), address with covered districts, driver notes, QRIS, virtual account, e-wallet or cash on delivery up to Rp 500.000, and an error summary; noindex"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/checkout-laptop.webp", width: 1200, height: 2261 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/checkout-tablet.webp", width: 820, height: 3916 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/checkout-mobile.webp", width: 480, height: 6004 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Confirmation that states nothing was ordered or paid, with a clock-driven tracker (confirmed, packed, on the way, delivered), a rider on a route map, a play-the-journey control, sample payment details and the order summary; noindex"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/confirmation-laptop.webp", width: 1200, height: 2298 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/confirmation-tablet.webp", width: 820, height: 3605 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/confirmation-mobile.webp", width: 480, height: 5887 }
  - page: "Order history"
    path: "/account/orders/"
    summary: "Order history saved on the device with live status, item thumbnails, totals, track and one-tap reorder, plus an empty state; noindex"
    jsonLd: ["GroceryStore", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/petik-fresh-online-grocery/pages/orders-laptop.webp", width: 1200, height: 1242 }
    tablet: { src: "/work/petik-fresh-online-grocery/pages/orders-tablet.webp", width: 820, height: 1944 }
    mobile: { src: "/work/petik-fresh-online-grocery/pages/orders-mobile.webp", width: 480, height: 3874 }
galleryLayout: landscape
cover: "/work/petik-fresh-online-grocery/interface-preview.png"
coverAlt: "Petik Fresh Market on a laptop, an iPad and a phone: the home page with the headline Picked at dawn in Lembang. At your door by dinner., an area checker showing the next slot in Kebayoran Baru and a crate of tomatoes, chillies and peppers with hanging price tags."
coverCaption: "Captured from the live demo · Fictional brand, growers and prices."
sharingImage: "/work/petik-fresh-online-grocery/interface-preview.png"
---

## The challenge

Buying groceries online in Jabodetabek is now routine, but many local grocers still take orders by chat, quote delivery times by hand and leave customers guessing whether their district is covered, what a kilo of chillies will really cost and what happens when an item is out of stock. Weighed produce, minimum orders and delivery fees are often explained only after the order is placed.

A good grocery site has to say up front where it delivers and when, book honest delivery windows that close when they are full or too soon, price loose produce per kilo and explain the final weight, let shoppers choose what happens if something is missing, and make a weekly shop fast to fill. It also has to be readable by search engines and AI assistants, which people increasingly ask where to buy groceries.

## What we built

Petik Fresh Market is a concept online grocery that packs orders at a dark store in Cilandak, Jakarta Selatan, and delivers produce from Lembang, Malang and Dieng growers, meat, seafood, dairy, bakery, pantry and household staples in same-day 2-hour slots. The brand, growers, products, prices and people are fictional, and nothing is ever ordered, charged or delivered.

- **Area and next slot in the header.** The top bar shows the chosen district and its next bookable window, and an area checker says whether a district is covered, with the fee and how far ahead to order
- **Honest 2-hour windows.** Checkout offers three days of windows per area; full windows and today's windows inside the area's cut-off are shown but disabled
- **Weighed produce, priced per kg.** Loose produce comes in 250 g, 500 g or 1 kg with the price per kg and a note that weighed items are adjusted to the actual weight, within 10 percent
- **Substitutions per line.** Every product and every cart line can be set to allow similar, contact me or do not substitute
- **Search that forgives typos.** Instant search matches English and Indonesian names, tags, brand and aisle, so kangkng still finds kangkung, and says when it is showing close matches
- **Recipes that fill the cart.** A servings scaler from 1 to 12 rescales every amount, works out the weight option or number of packs and adds all ingredients to the cart in one tap
- **Grocer's cart rules.** A Rp 75.000 minimum, free delivery from Rp 250.000, the SEGAR15 code at 15 percent capped at Rp 30.000, an optional bag fee and cash on delivery only up to Rp 500.000
- **An order tracker.** The confirmation and order history follow the order from confirmed to packed, on the way and delivered, with a rider moving along a route map

## How it works

### Slots from area rules

Each of the five areas has a fee, a lead time of two or three hours and its own window starts. Slots are computed in Jakarta time: today's windows that start inside the lead time are closed, and bookings per window come from a seeded hash of area, date and hour against a capacity of 20, so every visitor sees the same full and nearly full windows.

### One pricing module

Weight option prices, unit prices and cart totals live in one TypeScript module used by the pages, the browser scripts and llms.txt. It applies the minimum order, waives the area fee from Rp 250.000, caps the promo and adds the bag fee, and checkout disables cash on delivery when the total passes Rp 500.000.

### Static pages, live tools

Astro renders all 102 pages at build time. Small TypeScript modules add the area checker, a fuzzy search over a compact JSON index loaded on first focus, the recipe scaler and a cart and order history kept in localStorage that stay in sync across tabs.

### A tracker driven by time

The tracker derives each stage from the clock: packing finishes 30 minutes before the window, the rider leaves the dark store at the window start and arrives about 40 minutes in, and a play control runs the journey for the demo.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant read the same areas, slots and prices.

- **Fuzzy search with an early exit.** Each query word scores an exact word, a prefix, a substring and then an optimal string alignment distance of 1, or 2 for words of eight letters, stopping as soon as the distance passes the limit
- **Recipes mapped to real packs.** Each ingredient links to a product and a need in grams or pieces; the scaler picks the smallest weight option that covers it or enough packs, and prices the list live
- **Per-kg prices in structured data.** schema.org has no unitPricingMeasure property, so each Offer carries a UnitPriceSpecification with a referenceQuantity of 1 kg, 100 g or a litre, plus one specification per weight option with its eligibleQuantity in grams
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with GroceryStore and WebSite with a SearchAction, ItemPage with Product, Brand, Offer and UnitPriceSpecification on product pages, Recipe with HowToStep and NutritionInformation, DeliveryChargeSpecification per area, CollectionPage, ItemList, FAQPage, SearchResultsPage, CheckoutPage and BreadcrumbList; the sitemap leaves out the cart, checkout and account pages, robots.txt names the search and AI crawlers and disallows them, llms.txt states areas, fees, windows, cut-offs, minimum order, promo, payment and the weighed-item and substitution policies, and llms-full.txt carries the full catalogue with unit prices, every recipe and the FAQ, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A bright market look in fresh green and tomato red, built to make prices and slots easy to scan.

- **Colour.** Warm grey surfaces with ink text, fresh green for the mark, icons and progress with a deeper green ink for buttons and links at AA contrast, forest for the top bar and footer, tomato for promos and errors and sunny yellow for the slot pill and the current tracker step
- **Typography.** Figtree Variable for everything, 800 to 900 for display, self-hosted through Fontsource on a fluid clamp() scale from 14 px labels to a 74 px hero
- **Layouts per device.** On a laptop aisle filters sit in a side panel beside the grid; on an iPad and a phone they open as a sheet with a focus trap, product pages add a sticky add bar on touch layouts and the cart gets a sticky checkout bar on the phone
- **Components.** A 24 px inline SVG icon set, drawn packshots in 18 shapes for products without a photo, steppers, slot grids, accordions and the tracker, on a 4 px spacing scale with radii from 6 to 32 px and motion from 150 to 400 ms that stops when the device asks for reduced motion

## Where this fits

Grocers, butchers, fishmongers, bakeries and any shop that delivers on a schedule can use the same pattern: coverage and slots stated up front, weighed items priced honestly and carts that follow real store rules. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work in [retail](/industries/retail), or [talk to us about your store](/contact).
