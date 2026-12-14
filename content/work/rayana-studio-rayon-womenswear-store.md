---
title: "A rayon womenswear store that pays the way Indonesia pays."
slug: rayana-studio-rayon-womenswear-store
project: "Rayana"
summary: "An online store concept for a Bekasi womenswear label that lets shoppers filter rayon sets, kulot and blouses, shop a timed sale and two collaboration capsules, find their size, pay through simulated QRIS, virtual account, e-wallet, card or COD flows and track the order, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "qrcode-generator", "localStorage", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Fraunces", "Source Sans 3", "Inline SVG icons and store map", "Astro Image (AVIF and WebP)", "qrcode-generator"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Clay"
    hex: "#A4502F"
    role: "Brand accent, primary buttons and the sale banner"
  - name: "Clay deep"
    hex: "#7E3A20"
    role: "Hover states and sale prices"
  - name: "Cream"
    hex: "#FBF6EE"
    role: "Page ground"
  - name: "Linen"
    hex: "#F3E9DC"
    role: "Panels, photo grounds and summaries"
  - name: "Sand"
    hex: "#EADBC8"
    role: "Chips, table heads and bands"
  - name: "Espresso"
    hex: "#2B1D16"
    role: "Text, footer and dark panels"
  - name: "Sage"
    hex: "#4F6340"
    role: "Open status, success and delivered steps"
results:
  - value: "54"
    label: "Static pages generated: 31 products, six categories, two collaboration capsules, shop, sale, best selling, search, bag, checkout, payment, tracking, stores, help and about"
    source: "sites/rayana-studio build output"
  - value: "31"
    label: "Products in the catalogue: seven rayon sets, six kulot, three hommy pants, three one-sets, seven blouses and five tunics"
    source: "sites/rayana-studio/src/data/products.ts"
  - value: "69"
    label: "Page designs captured from the live build: twenty-three templates, each at laptop, iPad and phone sizes"
    source: "sites/rayana-studio/showcase.json"
featured: false
order: 2
evidence: ["weaveward-showcase: sites/rayana-studio/README.md", "weaveward-showcase: sites/rayana-studio/showcase.json", "weaveward-showcase: sites/rayana-studio/package.json", "weaveward-showcase: sites/rayana-studio/astro.config.mjs", "weaveward-showcase: sites/rayana-studio/src/data/products.ts", "weaveward-showcase: sites/rayana-studio/src/data/site.ts", "weaveward-showcase: sites/rayana-studio/src/data/sizing.ts", "weaveward-showcase: sites/rayana-studio/src/lib/store.ts", "weaveward-showcase: sites/rayana-studio/src/lib/shipping.ts", "weaveward-showcase: sites/rayana-studio/src/lib/payment.ts", "weaveward-showcase: sites/rayana-studio/src/lib/tracking.ts", "weaveward-showcase: sites/rayana-studio/src/lib/hours.ts", "weaveward-showcase: sites/rayana-studio/src/lib/discovery.ts", "weaveward-showcase: sites/rayana-studio/src/components/Listing.astro", "weaveward-showcase: sites/rayana-studio/src/components/SizeGuide.astro", "weaveward-showcase: sites/rayana-studio/src/pages/products/[slug].astro", "weaveward-showcase: sites/rayana-studio/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/rayana-studio/src/pages/track/index.astro", "weaveward-showcase: sites/rayana-studio/src/pages/llms.txt.ts"]
liveUrl: "https://rayana.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/rayana-studio"
discovery:
  llmsTxt: "https://rayana.weaveward.com/llms.txt"
  llmsFullTxt: "https://rayana.weaveward.com/llms-full.txt"
  sitemap: "https://rayana.weaveward.com/sitemap-index.xml"
  robots: "https://rayana.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Split hero with a model photo and the Last Chance To Buy campaign panel with offer, dates and countdown, scrolling category cards, two collaboration capsules with product rows, a best-selling rail, the workshop, store status and service promises."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/home-laptop.webp", width: 1200, height: 5864 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/home-tablet.webp", width: 820, height: 8841 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/home-mobile.webp", width: 480, height: 10905 }
  - page: "Available Items"
    path: "/shop/"
    summary: "Every piece with a filter sidebar (search, category, product type, availability, price, colour family, size) that lives in the URL, sort, active chips, load more and a filter sheet on phones and iPads."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/shop-laptop.webp", width: 1200, height: 2991 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/shop-tablet.webp", width: 820, height: 3508 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/shop-mobile.webp", width: 480, height: 5263 }
  - page: "Category"
    path: "/category/kulot/"
    summary: "A category listing with its own intro, price range, category switcher and the same URL filters."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/category-laptop.webp", width: 1200, height: 2019 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/category-tablet.webp", width: 820, height: 2547 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/category-mobile.webp", width: 480, height: 3871 }
  - page: "Best Selling"
    path: "/best-selling/"
    summary: "Styles ranked by units sold with rank badges and sold counts."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/best-selling-laptop.webp", width: 1200, height: 2964 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/best-selling-tablet.webp", width: 820, height: 3478 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/best-selling-mobile.webp", width: 480, height: 5263 }
  - page: "Last Chance To Buy"
    path: "/sale/"
    summary: "The 12 to 14 December sale with a live countdown banner and per-card discount badges and timers."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/sale-laptop.webp", width: 1200, height: 2003 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/sale-tablet.webp", width: 820, height: 2674 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/sale-mobile.webp", width: 480, height: 4133 }
  - page: "Collaboration capsule"
    path: "/collaboration/lintang-ayu/"
    summary: "A capsule collection page: partner hero, the story, a pull quote, the capsule pieces and a link to the other collaboration."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/collaboration-laptop.webp", width: 1200, height: 2848 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/collaboration-tablet.webp", width: 820, height: 4702 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/collaboration-mobile.webp", width: 480, height: 5978 }
  - page: "Product"
    path: "/products/senja-rayon-blazer-set/"
    summary: "Gallery with thumbnails (swipe and dots on phones), stock and category chips, voucher banner, colour and size pickers with a size guide dialog, quantity, Add to bag and Buy now, delivery estimate by city, collapsible description, reviews, recommendations and a sticky Add to bag bar on phones."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-laptop.webp", width: 1200, height: 3230 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-tablet.webp", width: 820, height: 4670 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-mobile.webp", width: 480, height: 6944 }
  - page: "Product with colour variants"
    path: "/products/kinanti-lounge-one-set/"
    summary: "A one-set whose Terracotta and Sky colours switch the gallery and have different sizes sold out."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-variant-laptop.webp", width: 1200, height: 3166 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-variant-tablet.webp", width: 820, height: 4379 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/product-variant-mobile.webp", width: 480, height: 6591 }
  - page: "Search results"
    path: "/search/?q=kulot"
    summary: "Results for a query with suggested searches and the full filter set."
    jsonLd: ["ClothingStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/search-laptop.webp", width: 1200, height: 2445 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/search-tablet.webp", width: 820, height: 2960 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/search-mobile.webp", width: 480, height: 4242 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces with current prices, a size picker to move each to the bag, and remove."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/wishlist-laptop.webp", width: 1200, height: 2689 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/wishlist-tablet.webp", width: 820, height: 3440 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/wishlist-mobile.webp", width: 480, height: 5054 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with quantity steppers, remove with undo, the RAYANA10 voucher, free-shipping progress and a sticky checkout bar on phones."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-laptop.webp", width: 1200, height: 2076 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-tablet.webp", width: 820, height: 3386 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-mobile.webp", width: 480, height: 4687 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The empty bag with links to shop and the wishlist and a popular-this-week rail."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-empty-laptop.webp", width: 1200, height: 1844 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-empty-tablet.webp", width: 820, height: 2451 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/cart-empty-mobile.webp", width: 480, height: 3388 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "One-page checkout: contact, address with couriers priced by city (JNE, J&T, SiCepat, AnterAja, JNE YES, GoSend and GrabExpress same day), and QRIS, virtual account, e-wallet, card or COD with validation."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/checkout-laptop.webp", width: 1200, height: 2454 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/checkout-tablet.webp", width: 820, height: 3984 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/checkout-mobile.webp", width: 480, height: 5943 }
  - page: "Payment: QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, a 15-minute countdown, steps and a demo payment button."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-qris-laptop.webp", width: 1200, height: 1626 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-qris-tablet.webp", width: 820, height: 2846 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-qris-mobile.webp", width: 480, height: 4607 }
  - page: "Payment: virtual account"
    path: "/checkout/payment/"
    summary: "BCA virtual account number and amount with copy buttons and ATM, mobile and internet banking steps."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-va-laptop.webp", width: 1200, height: 1811 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-va-tablet.webp", width: 820, height: 3055 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-va-mobile.webp", width: 480, height: 4630 }
  - page: "Payment: e-wallet"
    path: "/checkout/payment/"
    summary: "GoPay deeplink step (OVO uses a push request) with a 10-minute countdown."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-ewallet-laptop.webp", width: 1200, height: 1426 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-ewallet-tablet.webp", width: 820, height: 2589 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-ewallet-mobile.webp", width: 480, height: 3879 }
  - page: "Payment: card"
    path: "/checkout/payment/"
    summary: "3-D Secure style one-time code step with attempts and validation."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-card-laptop.webp", width: 1200, height: 1623 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-card-tablet.webp", width: 820, height: 2843 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-card-mobile.webp", width: 480, height: 4161 }
  - page: "Payment expired"
    path: "/checkout/payment/"
    summary: "The expired state when the countdown runs out, with retry and change-method actions."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-expired-laptop.webp", width: 1200, height: 1426 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-expired-tablet.webp", width: 820, height: 2472 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/payment-expired-mobile.webp", width: 480, height: 3782 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Payment received, order details, pieces and totals, and the notice that nothing was ordered or paid."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/confirmation-laptop.webp", width: 1200, height: 1690 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/confirmation-tablet.webp", width: 820, height: 2711 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/confirmation-mobile.webp", width: 480, height: 4086 }
  - page: "Order tracking"
    path: "/track/"
    summary: "Lookup form and the last order's status timeline with tracking number, from payment to delivery."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/tracking-laptop.webp", width: 1200, height: 1841 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/tracking-tablet.webp", width: 820, height: 2907 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/tracking-mobile.webp", width: 480, height: 4252 }
  - page: "Store Locator"
    path: "/stores/"
    summary: "Bekasi, Jakarta and Bandung stores with live open status, hours, services, directions, a city filter and an illustrated map."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "OpeningHoursSpecification"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/stores-laptop.webp", width: 1200, height: 2516 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/stores-tablet.webp", width: 820, height: 3739 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/stores-mobile.webp", width: 480, height: 6135 }
  - page: "Help and size guide"
    path: "/help/"
    summary: "FAQ in six groups, the size guide with a size finder and garment charts, and courier rates by zone."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/help-laptop.webp", width: 1200, height: 4839 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/help-tablet.webp", width: 820, height: 6685 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/help-mobile.webp", width: 480, height: 9407 }
  - page: "About"
    path: "/about/"
    summary: "The workshop story, numbers, how a piece is made, principles and the team."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/rayana-studio-rayon-womenswear-store/pages/about-laptop.webp", width: 1200, height: 2935 }
    tablet: { src: "/work/rayana-studio-rayon-womenswear-store/pages/about-tablet.webp", width: 820, height: 4383 }
    mobile: { src: "/work/rayana-studio-rayon-womenswear-store/pages/about-mobile.webp", width: 480, height: 6751 }
galleryLayout: landscape
cover: "/work/rayana-studio-rayon-womenswear-store/interface-preview.png"
coverAlt: "Rayana on a laptop, an iPad and a phone: the home page with the headline Rayon sets for the office and the weekend over a photo of a woman in a beige set and patterned hijab against warm wood, beside a clay panel announcing Last Chance To Buy with special offers up to 35% and a live countdown."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/rayana-studio-rayon-womenswear-store/interface-preview.png"
---

## The challenge

Small Indonesian womenswear labels usually sell rayon sets and kulot through marketplace listings and chat. Shoppers ask the same questions every day: which size fits, which colour is still in stock, how much shipping costs to their city, whether cash on delivery is allowed and where the parcel is now. Sales run as short campaigns, and a countdown in a story post is easy to miss.

A good store for this kind of label has to make a collection of everyday sets easy to narrow, show stock per colour and size, carry a sale and collaboration capsules without clutter, and take the payments Indonesians actually use: QRIS, bank virtual accounts, e-wallets, cards and COD. It also has to answer the tracking question after checkout, and be readable by search engines and AI assistants.

## What we built

Rayana is a concept store for a Bekasi label that cuts and sews rayon sets, kulot, hommy pants, one-sets, blouses and tunics in its own workshop. The brand, people, products, prices, stores and reviews are fictional, and no order is ever placed, charged or shipped.

- **Filters that live in the URL.** Category, product type, stock, price band, colour family and size are kept in the query string with sort, active chips and load more, in a sidebar on laptops and a sheet on iPads and phones
- **A timed sale.** Last Chance To Buy runs from 12 to 14 December 2026 with a live countdown banner and a discount badge and timer on every sale card
- **Stock per colour.** Colour swatches switch the gallery and grey out the sizes sold out in that colour
- **A size finder.** Bust and hip measurements turn into a Rayana size that is selected on the product page, next to garment charts in the size guide
- **Collaboration capsules.** Two capsule pages, Rayana x Lintang Ayu and Rayana x Studio Nara, each with its own story and pieces
- **Indonesian payments, simulated end to end.** A generated QRIS code with a 15-minute countdown, BCA, Mandiri, BNI and BRI virtual accounts with copy buttons and banking steps, GoPay, DANA and ShopeePay deeplinks or an OVO push request, a card one-time code step, an expired state with retry, and COD rules
- **Tracking and stores.** An order timeline worked out from payment time and the courier's delivery days, and a store locator for Bekasi, Jakarta and Bandung with live open status in Jakarta time

## How it works

### One catalogue, embedded

All 31 products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and bag lines hold only SKU, size, colour and quantity, so names and prices always come from the catalogue and match the JSON-LD and llms.txt.

### Shared shipping and payment rules

One shipping module prices JNE REG and YES, J&T Express, SiCepat, AnterAja, and GoSend or GrabExpress same day for Jakarta and Bekasi by destination zone, with free standard shipping from Rp 250.000. One payment module holds time limits per method, virtual account numbers, bank instructions, Luhn and expiry checks, and the rule that COD is offered only with J&T or SiCepat up to Rp 1.000.000.

### Static pages, live state

Astro renders all 54 pages at build time. Small TypeScript modules add filters, search, the bag, the wishlist, checkout, the payment countdowns and the tracking timeline, and keep the bag, the wishlist and the last order in localStorage.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths, and the captures cover twenty-three templates, including the filled and empty bag, checkout, every payment method, the expired payment, the confirmation and order tracking.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; totals, the RAYANA10 voucher and the free-shipping progress are computed from the embedded catalogue
- **Payment states that behave.** Each method has its own time limit, the countdown moves the page to an expired state with retry or change method, and a clearly labelled demo button completes the payment
- **Tracking from real rules.** The timeline is derived from the payment time, the dispatch cut-off and the chosen courier's delivery days, so the dates agree with what checkout promised
- **Accessible interactions.** Dialogs use the native dialog element with focus returned on close, accordions use buttons with aria-expanded, and content revealed on scroll appears at once when the device asks for reduced motion
- **Search and AI discovery.** Every page has a title, description, canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite with a SearchAction, adding CollectionPage, ItemList, ItemPage with Product, Offer, AggregateRating, Review and MerchantReturnPolicy, SearchResultsPage, CheckoutPage, AboutPage, FAQPage and a store node per location with OpeningHoursSpecification; bag, checkout, payment, confirmation and wishlist are noindex and left out of the sitemap, and llms.txt and llms-full.txt are generated from the same data as the pages

## Design system

A warm, everyday fashion look on cream and clay, where model photography leads.

- **Colour.** Cream as the ground, clay for primary buttons and the sale banner, a deeper clay for hover and sale prices, linen and sand for panels and chips, espresso for text and the footer, and sage for open status and delivered steps
- **Typography.** Fraunces for display headings and Source Sans 3 for interface and body, self-hosted through Fontsource
- **Layouts per device.** On a laptop the listing filters sit in a sidebar beside the grid; on an iPad and a phone they open as a sheet, the product gallery swipes with dots and a quick add bar appears at the bottom once the main buttons scroll away
- **Components.** A split campaign hero, scrolling category cards with label overlays, product rails, a size guide dialog, accordions, steppers, an illustrated store map and a floating WhatsApp button that steps aside on pages with their own action bar

## Where this fits

Womenswear labels, modest fashion brands and small garment workshops can use the same pattern: a collection that is easy to narrow, stock shown per colour and size, timed sales that are hard to miss, and the payments and tracking Indonesian shoppers expect. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
