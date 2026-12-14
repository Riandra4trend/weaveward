---
title: "An activewear store that kits a whole team from one form."
slug: gerak-sportswear-activewear-store
project: "GERAK"
summary: "An online store concept for a Tasikmalaya activewear label that lets shoppers filter the catalogue in the URL, print a name and number on a jersey, pay through a simulated QRIS, virtual account, e-wallet or card flow, track the order and send a team order with a roster per player, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Archivo (variable width)", "Geist", "Inline SVG icon set", "Astro Image (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Bone"
    hex: "#F2EFE6"
    role: "Page ground"
  - name: "Cobalt"
    hex: "#1F3FD1"
    role: "Display type, wordmark, footer and primary accents"
  - name: "Ink"
    hex: "#141414"
    role: "Body text, buttons and dark bands"
  - name: "Signal lime"
    hex: "#C6F03A"
    role: "Sale badges, countdowns and highlights on dark"
  - name: "Bone deep"
    hex: "#E7E2D4"
    role: "Image grounds, low stock badges and quiet panels"
  - name: "Cobalt mist"
    hex: "#DDE3F8"
    role: "Selected options, filter chips and shipping progress"
  - name: "Paper"
    hex: "#FBFAF6"
    role: "Cards, forms and panels"
  - name: "Error"
    hex: "#B3261E"
    role: "Validation messages and low stock notes"
results:
  - value: "55"
    label: "Static pages generated: 32 products, eight category pages, shop, new arrivals, search, wishlist, bag, checkout, payment, confirmation, tracking, help, about, community, wholesale, home and a 404"
    source: "sites/gerak-sportswear build output"
  - value: "32"
    label: "Products in the catalogue: three training pants, five joggers, four running shorts, three track jackets, three windbreakers, five graphic tees, five jerseys and four accessories"
    source: "sites/gerak-sportswear/src/data/products.ts"
  - value: "87"
    label: "Page designs captured from the live build: 29 templates and states, each at laptop, iPad and phone sizes"
    source: "sites/gerak-sportswear/showcase.json"
featured: false
order: 1
evidence: ["weaveward-showcase: sites/gerak-sportswear/README.md", "weaveward-showcase: sites/gerak-sportswear/showcase.json", "weaveward-showcase: sites/gerak-sportswear/package.json", "weaveward-showcase: sites/gerak-sportswear/astro.config.mjs", "weaveward-showcase: sites/gerak-sportswear/src/data/products.ts", "weaveward-showcase: sites/gerak-sportswear/src/data/site.ts", "weaveward-showcase: sites/gerak-sportswear/src/data/sizing.ts", "weaveward-showcase: sites/gerak-sportswear/src/data/community.ts", "weaveward-showcase: sites/gerak-sportswear/src/data/faq.ts", "weaveward-showcase: sites/gerak-sportswear/src/lib/store.ts", "weaveward-showcase: sites/gerak-sportswear/src/lib/shipping.ts", "weaveward-showcase: sites/gerak-sportswear/src/lib/payment.ts", "weaveward-showcase: sites/gerak-sportswear/src/lib/discovery.ts", "weaveward-showcase: sites/gerak-sportswear/src/lib/demo.ts", "weaveward-showcase: sites/gerak-sportswear/src/components/ShopView.astro", "weaveward-showcase: sites/gerak-sportswear/src/components/SizeGuide.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/products/[slug].astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/cart/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/checkout/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/track/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/wholesale/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/pages/community/index.astro", "weaveward-showcase: sites/gerak-sportswear/src/styles/global.css"]
liveUrl: "https://gerak.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/gerak-sportswear"
discovery:
  llmsTxt: "https://gerak.weaveward.com/llms.txt"
  llmsFullTxt: "https://gerak.weaveward.com/llms-full.txt"
  sitemap: "https://gerak.weaveward.com/sitemap-index.xml"
  robots: "https://gerak.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Edge-to-edge typographic hero with one pill call to action, shopping facts, new arrivals, a category index, the best-selling training pants and the run club teaser."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/home-laptop.webp", width: 1200, height: 4868 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/home-tablet.webp", width: 820, height: 5223 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/home-mobile.webp", width: 480, height: 7701 }
  - page: "All products"
    path: "/shop/"
    summary: "The full catalogue with a filter sidebar, sort, active chips, sale countdown badges and View more, turning into Filter and Sort pills on phones."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/shop-laptop.webp", width: 1200, height: 3148 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/shop-tablet.webp", width: 820, height: 3642 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/shop-mobile.webp", width: 480, height: 4778 }
  - page: "Filtered listing"
    path: "/shop/?size=XL&color=Black&sort=price-asc"
    summary: "A shareable URL that restores the size, colour and sort filters with their chips."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filtered-laptop.webp", width: 1200, height: 2686 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filtered-tablet.webp", width: 820, height: 3209 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filtered-mobile.webp", width: 480, height: 4358 }
  - page: "Filter sheet"
    path: "/shop/training-pants/"
    summary: "The filter panel as a sheet on the iPad and phone, a sidebar on the laptop."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filter-sheet-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filter-sheet-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/shop-filter-sheet-mobile.webp", width: 480, height: 1039 }
  - page: "Category"
    path: "/shop/training-pants/"
    summary: "Training pants with an answer-first intro, collection tabs and the category filter locked."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/category-laptop.webp", width: 1200, height: 1836 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/category-tablet.webp", width: 820, height: 2349 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/category-mobile.webp", width: 480, height: 3200 }
  - page: "Accessories"
    path: "/shop/accessories/"
    summary: "Caps, bucket hats and the gym sack, the secondary line in the main navigation."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/accessories-laptop.webp", width: 1200, height: 2119 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/accessories-tablet.webp", width: 820, height: 2699 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/accessories-mobile.webp", width: 480, height: 3090 }
  - page: "New arrivals"
    path: "/new-arrivals/"
    summary: "The November and December drops as a collection with the same filters."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/new-arrivals-laptop.webp", width: 1200, height: 2655 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/new-arrivals-tablet.webp", width: 820, height: 3172 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/new-arrivals-mobile.webp", width: 480, height: 4300 }
  - page: "Product with name and number print"
    path: "/products/tim-custom-football-jersey/"
    summary: "A team jersey with size chips, quantity information, an optional validated name and number print, delivery by city, accordions, reviews and a sticky add to bag on phones."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/product-laptop.webp", width: 1200, height: 3230 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/product-tablet.webp", width: 820, height: 4501 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/product-mobile.webp", width: 480, height: 6514 }
  - page: "Product with colour variants"
    path: "/products/angin-hooded-windbreaker/?colour=cobalt"
    summary: "A windbreaker whose red and cobalt colourways switch the gallery and the sold-out sizes, linked by ?colour=."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/product-variant-laptop.webp", width: 1200, height: 3191 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/product-variant-tablet.webp", width: 820, height: 4530 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/product-variant-mobile.webp", width: 480, height: 6486 }
  - page: "Product on flash sale"
    path: "/products/harian-training-pants/"
    summary: "The best-selling training pants in three colours with the flash sale countdown, low stock badge and struck-through price."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/product-sale-laptop.webp", width: 1200, height: 3278 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/product-sale-tablet.webp", width: 820, height: 4610 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/product-sale-mobile.webp", width: 480, height: 6654 }
  - page: "Size guide"
    path: "/products/harian-training-pants/"
    summary: "The size guide dialog with the chart and a converter that recommends and selects a size."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "Product"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/size-guide-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/size-guide-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/size-guide-mobile.webp", width: 480, height: 1039 }
  - page: "Search results"
    path: "/search/?q=jogger"
    summary: "Client-side search across names, colours, fabrics and categories with popular searches."
    jsonLd: ["ClothingStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/search-laptop.webp", width: 1200, height: 2060 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/search-tablet.webp", width: 820, height: 2629 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/search-mobile.webp", width: 480, height: 3590 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces kept on the device, with hearts to remove them and new-in picks."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/wishlist-laptop.webp", width: 1200, height: 2074 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/wishlist-tablet.webp", width: 820, height: 3404 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/wishlist-mobile.webp", width: 480, height: 3754 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag lines with steppers, remove with undo, printed names, the GERAKPAGI promo code, free-shipping progress and a sticky checkout bar on phones."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/cart-laptop.webp", width: 1200, height: 1984 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/cart-tablet.webp", width: 820, height: 3249 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/cart-mobile.webp", width: 480, height: 4122 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The empty bag with two actions and a popular-now carousel."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/cart-empty-laptop.webp", width: 1200, height: 1714 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/cart-empty-tablet.webp", width: 820, height: 2396 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/cart-empty-mobile.webp", width: 480, height: 2917 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact, address and courier priced by city, then payment method with QRIS, virtual account banks, e-wallets, a validated card form and COD rules."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/checkout-laptop.webp", width: 1200, height: 1816 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/checkout-tablet.webp", width: 820, height: 3074 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/checkout-mobile.webp", width: 480, height: 4082 }
  - page: "Payment, QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, a 15-minute countdown, how-to steps and the demo simulate button."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/payment-qris-laptop.webp", width: 1200, height: 1602 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/payment-qris-tablet.webp", width: 820, height: 2831 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/payment-qris-mobile.webp", width: 480, height: 3936 }
  - page: "Payment, virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number with copy buttons, a 24-hour countdown and ATM, mobile and internet banking accordions."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/payment-va-laptop.webp", width: 1200, height: 1738 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/payment-va-tablet.webp", width: 820, height: 3023 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/payment-va-mobile.webp", width: 480, height: 4017 }
  - page: "Payment, e-wallet"
    path: "/checkout/payment/"
    summary: "The GoPay deeplink step with instructions and a 15-minute countdown; OVO shows a push request instead."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/payment-ewallet-laptop.webp", width: 1200, height: 1655 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/payment-ewallet-tablet.webp", width: 820, height: 2895 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/payment-ewallet-mobile.webp", width: 480, height: 3892 }
  - page: "Payment, card 3-D Secure"
    path: "/checkout/payment/"
    summary: "A 3-D Secure style one-time code step for the card ending 4242, validated against the demo code."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/payment-card-laptop.webp", width: 1200, height: 1558 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/payment-card-tablet.webp", width: 820, height: 2774 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/payment-card-mobile.webp", width: 480, height: 3644 }
  - page: "Payment expired"
    path: "/checkout/payment/"
    summary: "The state shown when the payment window runs out, with a button to create a new payment."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/payment-expired-laptop.webp", width: 1200, height: 1547 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/payment-expired-tablet.webp", width: 820, height: 2543 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/payment-expired-mobile.webp", width: 480, height: 3399 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Order number, next steps, delivery and payment details, the items and the notice that nothing was ordered or paid."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/confirmation-laptop.webp", width: 1200, height: 1702 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/confirmation-tablet.webp", width: 820, height: 2940 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/confirmation-mobile.webp", width: 480, height: 4170 }
  - page: "Order tracking"
    path: "/track/"
    summary: "A lookup by order number and phone or email, and the status timeline of the last order from payment to delivery."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/track-laptop.webp", width: 1200, height: 2152 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/track-tablet.webp", width: 820, height: 3222 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/track-mobile.webp", width: 480, height: 4156 }
  - page: "Help, FAQ and size guide"
    path: "/help/"
    summary: "Key facts, FAQ accordions for orders, shipping, returns, sizing and wholesale, the size guide converter and the courier rate table by region."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/help-laptop.webp", width: 1200, height: 4040 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/help-tablet.webp", width: 820, height: 5679 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/help-mobile.webp", width: 480, height: 8111 }
  - page: "About"
    path: "/about/"
    summary: "The Tasikmalaya workshop story, numbers, the three steps from roll to parcel and four promises."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/about-laptop.webp", width: 1200, height: 3376 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/about-tablet.webp", width: 820, height: 4388 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/about-mobile.webp", width: 480, height: 6929 }
  - page: "Community"
    path: "/community/"
    summary: "Weekly run club sessions, upcoming events with places taken and sign-up, the photo wall and how team orders work."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "SportsEvent", "Place"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/community-laptop.webp", width: 1200, height: 5428 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/community-tablet.webp", width: 820, height: 6471 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/community-mobile.webp", width: 480, height: 9941 }
  - page: "Team orders and wholesale"
    path: "/wholesale/"
    summary: "Wholesale tiers and the team order form with a roster row per player and a live estimate."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "Offer"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-laptop.webp", width: 1200, height: 2691 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-tablet.webp", width: 820, height: 4076 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-mobile.webp", width: 480, height: 6502 }
  - page: "Team order with roster"
    path: "/wholesale/"
    summary: "A sample futsal team of 14 players with names, numbers, top and bottom sizes, the size breakdown and the team pack estimate."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "Offer"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-roster-laptop.webp", width: 1200, height: 3183 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-roster-tablet.webp", width: 820, height: 4733 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-roster-mobile.webp", width: 480, height: 8990 }
  - page: "Team order validation"
    path: "/wholesale/"
    summary: "The error summary and inline messages when the roster is short and the required details are missing."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "Offer"]
    laptop: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-errors-laptop.webp", width: 1200, height: 2988 }
    tablet: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-errors-tablet.webp", width: 820, height: 4449 }
    mobile: { src: "/work/gerak-sportswear-activewear-store/pages/wholesale-errors-mobile.webp", width: 480, height: 7066 }
galleryLayout: landscape
cover: "/work/gerak-sportswear-activewear-store/interface-preview.png"
coverAlt: "GERAK on a laptop, an iPad and a phone: the home page with the headline Made in Tasik to move in huge cobalt letters on a bone background, a small Shop now pill and a line about training pants, joggers and jerseys from Rp 49.000 sewn in the Tasikmalaya workshop."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/gerak-sportswear-activewear-store/interface-preview.png"
---

## The challenge

Activewear makers in Indonesia often sell through marketplace listings and chat, where a shopper has to ask which sizes are left in which colour, what shipping to their city costs and whether a jersey can carry their name. Team orders are the hardest part: a coach sends a list of names, numbers and sizes over chat, and someone retypes it into an invoice by hand.

A good activewear store has to let people narrow a large catalogue quickly, show stock per colour and size, take the payments Indonesians actually use (QRIS, virtual accounts, e-wallets, cards and cash on delivery) and turn a team order into a form that checks itself. It also has to be readable by search engines and AI assistants.

## What we built

GERAK is a concept store for an activewear and streetwear label from Tasikmalaya, West Java, that makes training pants, joggers, running shorts, track jackets, windbreakers, graphic tees and jerseys in its own workshop. The brand, people, teams, events, products, prices and reviews are fictional, and no order is ever placed or paid.

- **Filters that live in the URL.** Category, product type, availability, price band, colour and size are kept in the query string, with chips, a result count, sort and View more paging; a sidebar on laptops, a side sheet on the iPad and a bottom sheet on phones
- **Stock per colour and size.** Colour variants switch the gallery, sold-out sizes are disabled, and a `?colour=` link opens the product on the right variant
- **Name and number print.** The team jersey takes a validated name and number for Rp 15.000 per piece, carried through the bag, checkout and confirmation
- **A full simulated payment.** QRIS with a generated code, BCA, Mandiri, BNI and BRI virtual accounts with ATM, mobile and internet banking steps, an e-wallet push or deeplink and a card 3-D Secure code, each with a live countdown, an expired state and a clearly labelled demo button
- **Order tracking.** A status timeline for the last order from payment to delivery, built from the courier and dispatch rules
- **Team orders in one form.** A roster row per player with a unique number check, top and bottom sizes, print options, a live size breakdown, the wholesale tier estimate and an error summary that links to each field
- **Run club and community.** Weekly sessions, upcoming events with places taken and sign-up, and a photo wall of kitted teams

## How it works

### One catalogue, embedded

Products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and the bag stores only SKU, colour, size, quantity and print, so names, prices and thumbnails always come from the catalogue and can never go stale.

### Shared shipping and payment rules

Cities, zones, couriers, rates and delivery days sit in one shipping module used by the product page, the bag, checkout, tracking, the help page and llms.txt. Payment windows (15 minutes for QRIS and e-wallets, 10 for cards, 24 hours for virtual accounts) sit in one payment module used by checkout and the payment page.

### Static pages, live state

Astro renders all 55 pages at build time. Small TypeScript modules add filters, the mini bag, the wishlist, the size helper, search, checkout, payment and the team form, and keep the bag, wishlist, last order, event sign-ups, delivery city and last team quote in localStorage.

### Checked at three sizes

A QA script opens every template and state on laptop, iPad and phone widths, including the filled and empty bag, each payment method, the expired payment, the confirmation, tracking and the team form with and without errors.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; totals, the GERAKPAGI promo, the print fee and the free-shipping progress are computed from the embedded catalogue and the shared policy values
- **State across tabs.** Pages listen for storage events, so a bag changed in one tab updates the mini bag and checkout open in another
- **Rules a courier would enforce.** Regular couriers ship free from Rp 300.000 while express stays charged, same-day GoSend and GrabExpress are offered only for Jakarta, and cash on delivery is capped at Rp 1.000.000
- **A form that checks itself.** The team roster rejects duplicate numbers and names longer than 12 letters, needs 12 players and 14 days of lead time, and recomputes the tier discount as rows are added
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite with a SearchAction, adding CollectionPage, ItemList, Product with Offer, MerchantReturnPolicy, AggregateRating and Review, SearchResultsPage, SportsEvent with Place, AboutPage and FAQPage where they apply; the sitemap leaves out the bag, checkout and tracking, robots.txt names the search and AI crawlers, llms.txt lists shipping, returns, payment windows, COD, wholesale tiers and service hours with a link to every page and product, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A loud sportswear look: oversized cobalt type on a bone ground, with product photography doing the rest.

- **Colour.** Bone as the ground, cobalt for display type, the wordmark and the footer, near-black ink for text and buttons, and signal lime for sale badges and countdowns, with every text pair checked for AA contrast
- **Typography.** Archivo, a variable font with a width axis, set extended and black for the hero, headings and wordmark and condensed for navigation, labels and product names; Geist for interface and body; both self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop the shop filters are a sidebar beside the grid; on an iPad they open as a side sheet; on a phone they become Filter and Sort pills with a bottom sheet, the product gallery turns into a swipe carousel with a counter and Add to bag sticks to the bottom of the screen
- **Components.** A slide-over mini bag, size guide dialog with a measurement converter, accordions, steppers, countdown badges, an inline SVG icon set, a 4 px spacing scale, 4 and 10 px radii and short ease-out motion that switches off when the device asks for reduced motion

## Where this fits

Activewear labels, team kit makers and garment workshops can use the same pattern: stock that is clear per colour and size, payment and delivery stated before checkout, and wholesale orders that arrive complete. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
