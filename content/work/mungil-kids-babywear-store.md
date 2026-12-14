---
title: "A babywear store that finds the size from age, height and weight."
slug: mungil-kids-babywear-store
project: "Mungil"
summary: "An online store concept for a babywear and kidswear label that sizes every piece by age, turns a child's age, height and weight into a size, builds wrapped gift boxes, keeps a newborn checklist and checks out with Indonesian couriers and payments, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Babywear and kidswear retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Fraunces", "Nunito", "Dancing Script", "Inline SVG drawings and icons", "Astro Image (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Milk"
    hex: "#fbf8f1"
    role: "Page ground"
  - name: "Soft ink"
    hex: "#2b3140"
    role: "Text"
  - name: "Dusty blue"
    hex: "#3c5a80"
    role: "Primary actions, links, wordmark and accents"
  - name: "Footer blue"
    hex: "#263a56"
    role: "Deep footer band and toasts"
  - name: "Butter"
    hex: "#f3d98b"
    role: "Badges, counts, highlights and the gift box"
  - name: "Butter soft"
    hex: "#fbefc8"
    role: "Helper bands, notices and the size result"
  - name: "Milk deep"
    hex: "#f3eee3"
    role: "Story sheets and quiet panels"
  - name: "Blue mist"
    hex: "#e3e9f1"
    role: "Selected states and info panels"
results:
  - value: "55"
    label: "Static pages generated: 31 products, six categories, two collaborations, the home, newborn, shop, gift box, size finder, checklist, help and about pages, the bag, checkout, payment, confirmation and tracking, plus search, wishlist and 404"
    source: "sites/mungil-kids build output"
  - value: "31"
    label: "Products in the catalogue: five swaddles, four sleepsuits, seven pajama sets, five rompers, four jumpers and overalls and six toddler sets"
    source: "sites/mungil-kids/src/data/products.ts"
  - value: "78"
    label: "Page designs captured from the live build: twenty-six templates and states, each at laptop, iPad and phone sizes"
    source: "sites/mungil-kids/showcase.json"
featured: false
order: 5
evidence: ["weaveward-showcase: sites/mungil-kids/README.md", "weaveward-showcase: sites/mungil-kids/showcase.json", "weaveward-showcase: sites/mungil-kids/package.json", "weaveward-showcase: sites/mungil-kids/astro.config.mjs", "weaveward-showcase: sites/mungil-kids/src/data/products.ts", "weaveward-showcase: sites/mungil-kids/src/data/site.ts", "weaveward-showcase: sites/mungil-kids/src/data/sizing.ts", "weaveward-showcase: sites/mungil-kids/src/data/checklist.ts", "weaveward-showcase: sites/mungil-kids/src/data/stories.ts", "weaveward-showcase: sites/mungil-kids/src/lib/store.ts", "weaveward-showcase: sites/mungil-kids/src/lib/shipping.ts", "weaveward-showcase: sites/mungil-kids/src/lib/payment.ts", "weaveward-showcase: sites/mungil-kids/src/lib/tracking.ts", "weaveward-showcase: sites/mungil-kids/src/lib/search.ts", "weaveward-showcase: sites/mungil-kids/src/components/SizeFinder.astro", "weaveward-showcase: sites/mungil-kids/src/components/ShopView.astro", "weaveward-showcase: sites/mungil-kids/src/layouts/BaseLayout.astro", "weaveward-showcase: sites/mungil-kids/src/pages/gift-box/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/newborn-checklist/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/cart/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/checkout/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/track/index.astro", "weaveward-showcase: sites/mungil-kids/src/pages/llms.txt.ts", "weaveward-showcase: sites/mungil-kids/src/pages/llms-full.txt.ts", "weaveward-showcase: sites/mungil-kids/src/pages/robots.txt.ts", "weaveward-showcase: sites/mungil-kids/src/styles/global.css"]
liveUrl: "https://mungil.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/mungil-kids"
discovery:
  llmsTxt: "https://mungil.weaveward.com/llms.txt"
  llmsFullTxt: "https://mungil.weaveward.com/llms-full.txt"
  sitemap: "https://mungil.weaveward.com/sitemap-index.xml"
  robots: "https://mungil.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Script wordmark and collection intro, a four-panel photo strip, four editorial collection stories with big serif names and three pieces each, category tiles, the three shopping helpers and the studio story."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Newborn line"
    path: "/newborn/"
    summary: "The 0 to 6 months line with a two-photo hero, three reasons parents choose it and the filterable newborn listing."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/newborn-laptop.webp", width: 1200, height: 3258 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/newborn-tablet.webp", width: 820, height: 4022 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/newborn-mobile.webp", width: 480, height: 6255 }
  - page: "Shop all"
    path: "/shop/"
    summary: "All 31 pieces with a sidebar of search, category, age size, availability, price, colour and fabric filters and a sort menu, all kept in the URL, with a full-screen filter sheet on phones."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/shop-laptop.webp", width: 1200, height: 2935 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/shop-tablet.webp", width: 820, height: 3486 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/shop-mobile.webp", width: 480, height: 5569 }
  - page: "Shop, filtered"
    path: "/shop/?size=3Y&color=Dusty%20blue&sort=price-asc"
    summary: "The collection filtered to size 3Y in dusty blue and sorted by price, with removable filter chips."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/shop-filtered-laptop.webp", width: 1200, height: 2022 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/shop-filtered-tablet.webp", width: 820, height: 2571 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/shop-filtered-mobile.webp", width: 480, height: 4252 }
  - page: "Category"
    path: "/category/pajamas/"
    summary: "Kids' pajamas with a category hero, ages, price range and piece count in plain text, the filterable listing and links to the other categories."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/category-laptop.webp", width: 1200, height: 2730 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/category-tablet.webp", width: 820, height: 3295 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/category-mobile.webp", width: 480, height: 5332 }
  - page: "Product with age sizes"
    path: "/products/kebun-binatang-long-pajama-set/"
    summary: "Gallery with thumbnails (a swipe gallery with dots on phones), age size buttons with a sold-out size, the size finder dialog, quantity, Add to bag and Buy now, delivery estimate by city, accordions, reviews and pairings, with a sticky add to bag bar on phones."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/product-laptop.webp", width: 1200, height: 3309 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/product-tablet.webp", width: 820, height: 4369 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/product-mobile.webp", width: 480, height: 7270 }
  - page: "Product with colour variants"
    path: "/products/embun-bamboo-stretch-swaddle/"
    summary: "A one-size swaddle whose milk, sage and cocoa variants are photo tiles that switch the gallery."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/product-variant-laptop.webp", width: 1200, height: 3341 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/product-variant-tablet.webp", width: 820, height: 4363 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/product-variant-mobile.webp", width: 480, height: 7163 }
  - page: "Size finder dialog"
    path: "/products/kelinci-bamboo-pajama-set/"
    summary: "The product page size finder opened as a dialog (a bottom sheet on phones) with a result for a 2 year old."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/size-dialog-laptop.webp", width: 1200, height: 3492 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/size-dialog-tablet.webp", width: 820, height: 4491 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/size-dialog-mobile.webp", width: 480, height: 7354 }
  - page: "Collaboration"
    path: "/collaboration/kancil-biru/"
    summary: "The Kancil Biru illustration collaboration: partner story, how the prints were made and the four pieces."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/collaboration-laptop.webp", width: 1200, height: 2591 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/collaboration-tablet.webp", width: 820, height: 3740 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/collaboration-mobile.webp", width: 480, height: 5612 }
  - page: "Search results"
    path: "/search/?q=bamboo"
    summary: "Search results for bamboo with Indonesian and English synonyms, popular searches and category shortcuts."
    jsonLd: ["ClothingStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/search-laptop.webp", width: 1200, height: 2029 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/search-tablet.webp", width: 820, height: 2665 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/search-mobile.webp", width: 480, height: 4384 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces with a size picker and Add button on each, and a copy-to-WhatsApp list for family."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/wishlist-laptop.webp", width: 1200, height: 1938 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/wishlist-tablet.webp", width: 820, height: 2478 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/wishlist-mobile.webp", width: 480, height: 4155 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with size edit, quantity steppers, remove with undo, a gift box, gift wrap with a card, the MUNGILPERTAMA promo code, free-shipping progress and a sticky checkout bar on phones."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/cart-laptop.webp", width: 1200, height: 1927 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/cart-tablet.webp", width: 820, height: 2932 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/cart-mobile.webp", width: 480, height: 5568 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The empty bag with Continue shopping and Find a size, and the most loved pieces."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/cart-empty-laptop.webp", width: 1200, height: 1643 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/cart-empty-tablet.webp", width: 820, height: 2142 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/cart-empty-mobile.webp", width: 480, height: 3947 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Three-step checkout: contact, address with couriers priced by city, and payment by QRIS, virtual account, e-wallet, card with Luhn and expiry checks, or cash on delivery around Jakarta."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/checkout-laptop.webp", width: 1200, height: 1690 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/checkout-tablet.webp", width: 820, height: 2425 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/checkout-mobile.webp", width: 480, height: 4054 }
  - page: "Payment, QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, a live 15 minute countdown, how-to steps and the demo payment buttons."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/payment-qris-laptop.webp", width: 1200, height: 1656 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/payment-qris-tablet.webp", width: 820, height: 2852 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/payment-qris-mobile.webp", width: 480, height: 5196 }
  - page: "Payment, virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number with copy buttons, a 24 hour countdown and ATM, mobile and internet banking steps in accordions."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/payment-va-laptop.webp", width: 1200, height: 1878 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/payment-va-tablet.webp", width: 820, height: 3106 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/payment-va-mobile.webp", width: 480, height: 5174 }
  - page: "Payment, e-wallet"
    path: "/checkout/payment/"
    summary: "A GoPay payment step with the Open GoPay deeplink, the steps in the app and a 10 minute countdown."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/payment-ewallet-laptop.webp", width: 1200, height: 1503 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/payment-ewallet-tablet.webp", width: 820, height: 2673 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/payment-ewallet-mobile.webp", width: 480, height: 4809 }
  - page: "Payment, card"
    path: "/checkout/payment/"
    summary: "A 3-D Secure style one-time code step for a Visa card, with validation and a resend option."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/payment-card-laptop.webp", width: 1200, height: 1641 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/payment-card-tablet.webp", width: 820, height: 2807 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/payment-card-mobile.webp", width: 480, height: 4782 }
  - page: "Payment expired"
    path: "/checkout/payment/"
    summary: "The expired state after the countdown runs out, with a new code and a switch to another method."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/payment-expired-laptop.webp", width: 1200, height: 1426 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/payment-expired-tablet.webp", width: 820, height: 2579 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/payment-expired-mobile.webp", width: 480, height: 4366 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Payment received: order number, delivery, contact, courier and payment details, the status timeline, the items and a plain statement that nothing was ordered or paid."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/confirmation-laptop.webp", width: 1200, height: 2021 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/confirmation-tablet.webp", width: 820, height: 3129 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/confirmation-mobile.webp", width: 480, height: 5057 }
  - page: "Order tracking"
    path: "/track/"
    summary: "Order lookup by number and email with the courier tracking number and a status timeline read from the last order, plus a demo button to advance it."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/track-laptop.webp", width: 1200, height: 1708 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/track-tablet.webp", width: 820, height: 2437 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/track-mobile.webp", width: 480, height: 4432 }
  - page: "Size finder"
    path: "/size-finder/"
    summary: "Age, height and weight to a Mungil size, with the reasoning, a size-up note, the highlighted size chart and shop-by-size tiles."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/size-finder-laptop.webp", width: 1200, height: 2081 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/size-finder-tablet.webp", width: 820, height: 2850 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/size-finder-mobile.webp", width: 480, height: 5578 }
  - page: "Gift box builder"
    path: "/gift-box/"
    summary: "Pick three giftable pieces with sizes, choose one of three wraps, write a card with a live preview and add the box to the bag at 10% off."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/gift-box-laptop.webp", width: 1200, height: 3563 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/gift-box-tablet.webp", width: 820, height: 5789 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/gift-box-mobile.webp", width: 480, height: 10837 }
  - page: "Newborn checklist"
    path: "/newborn-checklist/"
    summary: "Nineteen things to have ready, grouped by hospital bag, sleep, clothes and bath, with quantities, saved ticks, progress, a due date planner and print."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/newborn-checklist-laptop.webp", width: 1200, height: 2966 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/newborn-checklist-tablet.webp", width: 820, height: 4164 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/newborn-checklist-mobile.webp", width: 480, height: 7813 }
  - page: "Help and size guide"
    path: "/help/"
    summary: "Quick answers, the full age size guide with a how-to-measure drawing, shipping rates by region and FAQ accordions for sizing, shipping, payment, returns, care and gifts."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/help-laptop.webp", width: 1200, height: 3697 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/help-tablet.webp", width: 820, height: 5796 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/help-mobile.webp", width: 480, height: 9577 }
  - page: "About"
    path: "/about/"
    summary: "The Kembangan studio story, numbers, how a piece is made, four principles, the collaborations and contact details."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/mungil-kids-babywear-store/pages/about-laptop.webp", width: 1200, height: 3123 }
    tablet: { src: "/work/mungil-kids-babywear-store/pages/about-tablet.webp", width: 820, height: 4430 }
    mobile: { src: "/work/mungil-kids-babywear-store/pages/about-mobile.webp", width: 480, height: 7835 }
galleryLayout: landscape
cover: "/work/mungil-kids-babywear-store/interface-preview.png"
coverAlt: "Mungil on a laptop, an iPad and a phone: the home page with the script wordmark Mungil above a short collection intro and four plain facts, then a strip of four photos of toddlers in banana print pajamas, a yellow knit jumper, a pineapple print romper with a knitted hat and a denim overall."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/mungil-kids-babywear-store/interface-preview.png"
---

## The challenge

Parents buying babywear in Indonesia mostly shop through marketplace listings and chat, where every label sizes differently and a newborn can outgrow a piece before it arrives. The questions are always the same: which size fits a baby of this age and weight, what will shipping cost, and can it be sent as a gift.

A good babywear store has to answer those before checkout. It needs sizes that come from the child rather than the label, gifts that are easy to put together for someone else's baby, delivery prices stated by city, and the payments Indonesians actually use: QRIS, virtual accounts, e-wallets and cash on delivery. It also has to be readable by search engines and AI assistants.

## What we built

Mungil is a concept store for a babywear and kidswear label in Kembangan, Jakarta Barat, making swaddles, sleepwear, pajamas, rompers, jumpers and toddler sets in cotton and bamboo, sized by age from newborn to 6 years. The brand, people, products, prices and reviews are fictional, and no order is ever placed or paid.

- **A size finder that explains itself.** Age, height and weight become a Mungil size across ten age sizes, with the reasoning, a size-up note near the top of a range, and a button that selects the size on the product
- **Filters that live in the URL.** Category, age size, availability, price, colour and fabric with eight sorts are kept in the query string, so a filtered view can be shared, with chips, counts and an empty state
- **A gift box builder.** Pick three giftable pieces in their sizes, choose a rose paper wrap, a dusty blue cloth wrap or a pandan basket, write a card with a live preview, and add the box to the bag at 10% off the pieces
- **A newborn checklist.** Nineteen things to have ready in four groups, with quantities, ticks saved on the device, progress, a due date planner that says when to pack the hospital bag, and a print view
- **Indonesian checkout.** Seven couriers priced by destination city, then QRIS, BCA, Mandiri, BNI or BRI virtual account, GoPay, OVO, DANA or ShopeePay, card with Luhn and expiry checks, or cash on delivery around Jakarta
- **Payment you can watch.** A simulated payment page per method: a generated QRIS code with a countdown, a virtual account number with copy buttons and banking steps, an e-wallet approval step, a card code step, and an expired state
- **After the order.** A confirmation with a status timeline and an order tracking page that reads the last order and can step it forward for the demo
- **Editorial stories.** Four collection stories on the home page, two collaboration pages and a studio story with how a piece is made

## How it works

### One catalogue, embedded

Products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and the bag stores only SKU, size, variant and quantity, plus gift boxes with their three pieces, wrap and card, so names and prices always come from the catalogue.

### Shared size and shipping rules

The size chart and the finder logic sit in one sizing module used by the size finder page, the product dialog, the help page and llms.txt. Cities, zones, couriers, rates and the free shipping allowance sit in one shipping module used by the product page, the bag, checkout and the help page.

### Static pages, live state

Astro renders all 55 pages at build time. Small TypeScript modules add filters, the mini bag, the size finder, search with Indonesian synonyms, the gift box, the checklist, checkout, payment and tracking, and keep the bag, wishlist, last order, chosen city, measurements, gift box draft and checklist in localStorage.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths and checks accessibility, horizontal overflow and page metadata; the captures cover twenty-six templates and states, including the filled and empty bag, every payment method and the expired payment.

## Engineering insights

The store is built so that a parent, a search engine and an AI assistant read the same sizes, prices and policies.

- **Prices from one place.** The bag never stores a price; totals, the gift box saving, the MUNGILPERTAMA discount and the free shipping progress are computed from the embedded catalogue and the shared policy values
- **State across tabs.** Pages listen for storage events, so a piece added in one tab updates the mini bag and the checkout open in another
- **Express is never free.** Regular couriers ship free up to Rp 30.000 once the order reaches Rp 299.000, while express and same day services stay charged, and GoSend and GrabExpress same day are offered only in Jakarta
- **Search in two languages.** Bedong, piyama, rajut, kado and other Indonesian words map to the catalogue terms, so a parent can search the way they speak
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite with a SearchAction, adding CollectionPage, ItemList, ItemPage, Product with Offer, MerchantReturnPolicy, AggregateRating and Review, SearchResultsPage, CheckoutPage, AboutPage and FAQPage where they apply; the sitemap leaves out the bag, checkout, tracking, wishlist and search, robots.txt names the search and AI crawlers and disallows those pages, llms.txt lists sizes, shipping rates, payment windows, exchanges and gift box pricing with a link to every product, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A soft, warm babywear look on milk tones, where photos of children in the clothes lead and dusty blue does the work.

- **Colour.** Milk as the ground, soft ink for text, dusty blue for actions, links and the wordmark, a deep footer blue, and butter yellow for badges, counts and the gift box, with every text pair checked for AA contrast
- **Typography.** Fraunces on its soft axis for display, Nunito for interface and body and Dancing Script only for the wordmark, self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop the shop filters are a sidebar beside the grid and the navigation has Category and Collaboration dropdowns; on an iPad and a phone the filters open as a full-height sheet and the navigation becomes a drawer, while the product gallery turns into a swipe carousel and add to bag sticks to the bottom of the screen on phones
- **Components.** A slide-over mini bag, size finder dialog, accordions, steppers and toasts, one rounded line icon set, an inline SVG how-to-measure drawing, a 4 px spacing scale, 6, 12 and 20 px radii with pill buttons, and motion from 150 to 380 ms that switches off when the device asks for reduced motion

## Where this fits

Babywear labels, kidswear brands and gift shops can use the same pattern: sizes that come from the child, gifts that are easy to send, and delivery and payment stated before checkout. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
