---
title: "A homewear store that turns a full bag into reseller prices."
slug: lelap-homewear-daster-reseller-store
project: "Lelap"
summary: "An online store concept for a Denpasar homewear label that sells daster, pajama sets and nursing wear to retail buyers and resellers, with tier prices that unlock as the bag grows, prices in rupiah, ringgit or Singapore dollars, a full simulated QRIS, virtual account, e-wallet and card payment flow, order tracking and a reseller programme, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Fraunces", "Nunito", "Inline SVG icon set and moon wordmark", "Astro Image (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Plum"
    hex: "#5b4a8b"
    role: "Primary buttons, links and reseller bands"
  - name: "Deep plum"
    hex: "#3d3163"
    role: "Headings, announcement bar and hover states"
  - name: "Lavender mist"
    hex: "#ece6f6"
    role: "Panels, filters, tier meter and card grounds"
  - name: "Blush"
    hex: "#f6dfda"
    role: "Accents, sale badges and the nursing campaign"
  - name: "Warm white"
    hex: "#fffbf6"
    role: "Page background"
  - name: "Ink"
    hex: "#2b2438"
    role: "Body text"
  - name: "Night plum"
    hex: "#251d38"
    role: "Footer and toasts"
  - name: "Success green"
    hex: "#2e6a4e"
    role: "Free shipping and paid states"
results:
  - value: "54"
    label: "Static pages generated: 32 products, five category pages, 16 store, checkout and reseller pages and the 404 page"
    source: "sites/lelap-homewear build output"
  - value: "32"
    label: "Products in the catalogue: twelve pajama sets, seven daster, six kulot and hot pants, five nursing pieces and two baby and matching sets"
    source: "sites/lelap-homewear/src/data/products.ts"
  - value: "87"
    label: "Page designs captured from the live build: 29 templates and states, each at laptop, iPad and phone sizes"
    source: "sites/lelap-homewear/showcase.json"
featured: false
order: 3
evidence: ["weaveward-showcase: sites/lelap-homewear/README.md", "weaveward-showcase: sites/lelap-homewear/showcase.json", "weaveward-showcase: sites/lelap-homewear/package.json", "weaveward-showcase: sites/lelap-homewear/astro.config.mjs", "weaveward-showcase: sites/lelap-homewear/src/data/products.ts", "weaveward-showcase: sites/lelap-homewear/src/data/site.ts", "weaveward-showcase: sites/lelap-homewear/src/data/sizing.ts", "weaveward-showcase: sites/lelap-homewear/src/data/resellers.ts", "weaveward-showcase: sites/lelap-homewear/src/lib/pricing.ts", "weaveward-showcase: sites/lelap-homewear/src/lib/shipping.ts", "weaveward-showcase: sites/lelap-homewear/src/lib/store.ts", "weaveward-showcase: sites/lelap-homewear/src/lib/orders.ts", "weaveward-showcase: sites/lelap-homewear/src/lib/discovery.ts", "weaveward-showcase: sites/lelap-homewear/src/components/ShopView.astro", "weaveward-showcase: sites/lelap-homewear/src/components/SizeGuide.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/cart/index.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/checkout/index.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/track/index.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/resellers/index.astro", "weaveward-showcase: sites/lelap-homewear/src/pages/reseller-programme/index.astro", "weaveward-showcase: sites/lelap-homewear/src/styles/global.css"]
liveUrl: "https://lelap.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/lelap-homewear"
discovery:
  llmsTxt: "https://lelap.weaveward.com/llms.txt"
  llmsFullTxt: "https://lelap.weaveward.com/llms-full.txt"
  sitemap: "https://lelap.weaveward.com/sitemap-index.xml"
  robots: "https://lelap.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Split two-panel hero, a scrolling category rail with label overlays, three campaign splits each followed by a product row, the reseller tier band, the Last Chance countdown and shopping facts."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/home-laptop.webp", width: 1200, height: 6123 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/home-tablet.webp", width: 820, height: 7052 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/home-mobile.webp", width: 480, height: 10586 }
  - page: "Available items"
    path: "/shop/"
    summary: "All products with filters for category, product type, price, colour, size and fabric that live in the URL, sort, active filter chips and wishlist hearts."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-laptop.webp", width: 1200, height: 5628 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-tablet.webp", width: 820, height: 6118 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-mobile.webp", width: 480, height: 9046 }
  - page: "Filtered listing and filter sheet"
    path: "/shop/?category=piyama&size=L&sort=price-asc"
    summary: "The listing filtered to pajama sets in size L sorted by price, with the filter sheet open on iPad and phone."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-filtered-laptop.webp", width: 1200, height: 2645 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-filtered-tablet.webp", width: 820, height: 3073 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/shop-filtered-mobile.webp", width: 480, height: 4831 }
  - page: "Category"
    path: "/category/daster/"
    summary: "The daster category with a header panel of key facts, prices and filters for the category."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/category-laptop.webp", width: 1200, height: 2413 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/category-tablet.webp", width: 820, height: 2868 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/category-mobile.webp", width: 480, height: 4491 }
  - page: "Best selling"
    path: "/best-selling/"
    summary: "The sixteen best sellers ranked by pieces sold, with the top three called out."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/best-selling-laptop.webp", width: 1200, height: 3522 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/best-selling-tablet.webp", width: 820, height: 4147 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/best-selling-mobile.webp", width: 480, height: 5886 }
  - page: "Last chance to buy"
    path: "/last-chance/"
    summary: "Final sizes at 26% to 34% off with a live countdown to the end of the offer."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/last-chance-laptop.webp", width: 1200, height: 1862 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/last-chance-tablet.webp", width: 820, height: 2309 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/last-chance-mobile.webp", width: 480, height: 3727 }
  - page: "Ibu dan Si Kecil capsule"
    path: "/collaboration/ibu-si-kecil/"
    summary: "The mother-and-baby collaboration capsule: split hero, the midwife's note, design details, the four pieces and a pairing story."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/capsule-laptop.webp", width: 1200, height: 2965 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/capsule-tablet.webp", width: 820, height: 4637 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/capsule-mobile.webp", width: 480, height: 6172 }
  - page: "Product"
    path: "/products/piyama-katun-lavender/"
    summary: "Gallery with thumbnails, tier prices, size buttons with a sold-out size, quantity, add to bag and buy now, delivery quotes by city, a collapsible description with the size chart, accordions, reviews and related pieces; sticky add to bag on phones."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "UnitPriceSpecification", "MerchantReturnPolicy", "OfferShippingDetails"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-laptop.webp", width: 1200, height: 3224 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-tablet.webp", width: 820, height: 4298 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-mobile.webp", width: 480, height: 7220 }
  - page: "Product with colour variants"
    path: "/products/piyama-rayon-lembut/?color=Blush"
    summary: "A pajama set in Sky and Blush whose photo swatches switch the gallery, opened on the Blush colour from the URL."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-variant-laptop.webp", width: 1200, height: 3208 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-variant-tablet.webp", width: 820, height: 4324 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-variant-mobile.webp", width: 480, height: 7250 }
  - page: "All size product"
    path: "/products/daster-kenanga-paisley/"
    summary: "A one-size daster: the size is preselected, the chart shows the all size fit and the delivery box quotes couriers."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-allsize-laptop.webp", width: 1200, height: 3202 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-allsize-tablet.webp", width: 820, height: 4298 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/product-allsize-mobile.webp", width: 480, height: 7196 }
  - page: "Size guide dialog"
    path: "/products/piyama-katun-lavender/"
    summary: "The size guide dialog with the pajama chart and a calculator that recommends and selects a size."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/size-guide-laptop.webp", width: 1200, height: 750 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/size-guide-tablet.webp", width: 820, height: 1180 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/size-guide-mobile.webp", width: 480, height: 1039 }
  - page: "Search results"
    path: "/search/?q=satin"
    summary: "Search results for satin with the query in the heading and every listing filter available."
    jsonLd: ["ClothingStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/search-laptop.webp", width: 1200, height: 2624 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/search-tablet.webp", width: 820, height: 3049 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/search-mobile.webp", width: 480, height: 4402 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Pieces saved with the heart button on this device, in the order they were saved."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/wishlist-laptop.webp", width: 1200, height: 1648 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/wishlist-tablet.webp", width: 820, height: 1888 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/wishlist-mobile.webp", width: 480, height: 3302 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with seven pieces at Reseller prices, the tier meter, quantity steppers, remove with undo, promo code, shipping estimate by city and the free-shipping bar."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-laptop.webp", width: 1200, height: 1929 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-tablet.webp", width: 820, height: 3077 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-mobile.webp", width: 480, height: 4580 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The empty bag with two actions and the most-ordered rail."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-empty-laptop.webp", width: 1200, height: 1560 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-empty-tablet.webp", width: 820, height: 2001 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/cart-empty-mobile.webp", width: 480, height: 3127 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact, address with country and city, courier quotes priced by weight, payment method choice and the order summary, filled in."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/checkout-laptop.webp", width: 1200, height: 2445 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/checkout-tablet.webp", width: 820, height: 3780 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/checkout-mobile.webp", width: 480, height: 5748 }
  - page: "Payment: QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, merchant name, steps and a live countdown, plus the demo payment button."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-qris-laptop.webp", width: 1200, height: 1703 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-qris-tablet.webp", width: 820, height: 2211 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-qris-mobile.webp", width: 480, height: 3521 }
  - page: "Payment: virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number and amount with copy buttons and ATM, mobile and internet banking steps in accordions."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-va-laptop.webp", width: 1200, height: 1741 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-va-tablet.webp", width: 820, height: 2235 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-va-mobile.webp", width: 480, height: 3707 }
  - page: "Payment: e-wallet"
    path: "/checkout/payment/"
    summary: "A GoPay payment step with the open-app button, a code for another phone and the approval steps."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-ewallet-laptop.webp", width: 1200, height: 1674 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-ewallet-tablet.webp", width: 820, height: 2181 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-ewallet-mobile.webp", width: 480, height: 3426 }
  - page: "Payment: card"
    path: "/checkout/payment/"
    summary: "Card form with number formatting, brand detection, Luhn and expiry validation."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-laptop.webp", width: 1200, height: 1454 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-tablet.webp", width: 820, height: 1918 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-mobile.webp", width: 480, height: 3071 }
  - page: "Payment: card verification"
    path: "/checkout/payment/"
    summary: "The 3-D Secure style one-time code step after valid card details."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-otp-laptop.webp", width: 1200, height: 1416 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-otp-tablet.webp", width: 820, height: 1872 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-card-otp-mobile.webp", width: 480, height: 2905 }
  - page: "Payment: expired"
    path: "/checkout/payment/"
    summary: "The expired state after the QRIS countdown runs out, with a new code button and the method switcher open."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-expired-laptop.webp", width: 1200, height: 1536 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-expired-tablet.webp", width: 820, height: 2011 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/payment-expired-mobile.webp", width: 480, height: 3317 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Paid order with delivery and payment details, items, totals and the plain statement that nothing was ordered or paid."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/confirmation-laptop.webp", width: 1200, height: 1780 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/confirmation-tablet.webp", width: 820, height: 2275 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/confirmation-mobile.webp", width: 480, height: 3964 }
  - page: "Order tracking"
    path: "/track/"
    summary: "The last order's delivery timeline with waybill number, done and expected steps, and a lookup form."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/tracking-laptop.webp", width: 1200, height: 1576 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/tracking-tablet.webp", width: 820, height: 2466 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/tracking-mobile.webp", width: 480, height: 4124 }
  - page: "Help and FAQ"
    path: "/help/"
    summary: "FAQ accordions for payment, shipping, exchanges, sizing, nursing wear and resellers, the shipping rate table and every size chart with a calculator."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/help-laptop.webp", width: 1200, height: 4162 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/help-tablet.webp", width: 820, height: 6431 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/help-mobile.webp", width: 480, height: 9114 }
  - page: "About"
    path: "/about/"
    summary: "The Denpasar story, numbers, how the Solo workshops work, four principles and the team."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/about-laptop.webp", width: 1200, height: 3075 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/about-tablet.webp", width: 820, height: 3294 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/about-mobile.webp", width: 480, height: 7001 }
  - page: "Reseller locator"
    path: "/resellers/"
    summary: "Independent resellers grouped by country and region, filterable by city, country and COD, with WhatsApp buttons."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList", "LocalBusiness"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/resellers-laptop.webp", width: 1200, height: 3128 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/resellers-tablet.webp", width: 820, height: 4918 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/resellers-mobile.webp", width: 480, height: 9834 }
  - page: "Reseller programme"
    path: "/reseller-programme/"
    summary: "Tier cards, a price table per tier, how it works, a margin calculator, the validated application form and reseller FAQ."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-programme-laptop.webp", width: 1200, height: 3633 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-programme-tablet.webp", width: 820, height: 4821 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-programme-mobile.webp", width: 480, height: 8830 }
  - page: "Reseller application sent"
    path: "/reseller-programme/"
    summary: "The application form after a valid submission, with the reference number and the demo notice."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-applied-laptop.webp", width: 1200, height: 3082 }
    tablet: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-applied-tablet.webp", width: 820, height: 4159 }
    mobile: { src: "/work/lelap-homewear-daster-reseller-store/pages/reseller-applied-mobile.webp", width: 480, height: 7547 }
galleryLayout: landscape
cover: "/work/lelap-homewear-daster-reseller-store/interface-preview.png"
coverAlt: "Lelap on a laptop, an iPad and a phone: the home page with the headline Daster and pajamas, up to 34% off and a Shop the offer button over a split hero of a woman stretching in a lavender pajama set beside three women in white and lilac daster, under a plum announcement bar with reseller prices from 6 pieces."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/lelap-homewear-daster-reseller-store/interface-preview.png"
---

## The challenge

Homewear labels in Indonesia sell to two kinds of buyer at once. A mother buys one nursing daster for herself, while a reseller buys two dozen mixed pieces to sell on to her neighbourhood, and both usually have to ask in chat for the reseller price, the shipping cost to their city and whether a size is still in stock. Nursing wear adds its own questions: where the zips sit, and whether the fabric survives daily washing.

A good homewear store has to show the retail and reseller price side by side, let the bag apply the right tier by itself, quote shipping by weight before checkout, take the payments buyers actually use, including QRIS, virtual accounts, e-wallets and cash on delivery, and give resellers a clear way to apply. Buyers in Malaysia and Singapore also want to read prices in their own currency.

## What we built

Lelap is a concept store for a Denpasar homewear label whose pieces are sewn in partner workshops in Solo: rayon and cotton daster, pajama sets, nursing daster and pajamas with hidden zips, kulot and hot pants, sold at retail and reseller prices and shipped across Indonesia, Malaysia and Singapore. The brand, people, resellers, products, prices and reviews are fictional, and no order is ever placed or paid.

- **Tier prices in the bag.** Eceran from 1 piece, Reseller at 12% off from 6 and Grosir at 20% off from 24, mixed freely across products, with a meter showing how many pieces to the next tier and a City agent tier by application
- **Prices in three currencies.** A header switch converts every displayed price to rupiah, ringgit or Singapore dollars from one rate table, while checkout always charges rupiah
- **Filters that live in the URL.** Category, nursing or discounted type, price band, colour, size and fabric are kept in the query string, with sort, active filter chips, a sidebar on laptops and a filter sheet on the iPad and phones
- **A size guide that answers.** Charts for every category plus a calculator that turns bust, waist or height into a size and selects it on the product page
- **A full payment flow.** QRIS with a generated QR code and countdown, BCA, Mandiri, BNI and BRI virtual accounts with copy buttons and banking steps, GoPay, OVO, DANA and ShopeePay requests, a card form with Luhn, brand and expiry checks followed by a one-time code step, cash on delivery in Indonesia and an expired state
- **After the order.** A confirmation that states nothing was ordered or paid, and a tracking page with a waybill number and a delivery timeline
- **A reseller programme.** Tier cards, a price-per-tier table, a margin calculator, a validated application form and a locator of 20 resellers in 20 cities across Indonesia, Malaysia and Singapore, filterable by city, country and cash on delivery

## How it works

### One catalogue, embedded

Products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and the bag stores only SKU, size, colour and quantity, so names, prices and tier discounts always come from the catalogue and can never go stale.

### Shipping priced by weight

Cities, zones and couriers sit in one shipping module: JNE, J&T, SiCepat and AnterAja for Indonesia, JNE YES for next day, GrabExpress same day in Denpasar and Badung, GoSend same day in Jakarta, and international couriers to Malaysia and Singapore. Each courier has a per-kilogram rate and delivery days per zone, so the product page, the bag, checkout and the help page quote the same price for 33 cities.

### Static pages, live state

Astro renders all 54 pages at build time. Small TypeScript modules add filters, search, the wishlist, the size calculator, checkout and the payment steps, and keep the bag, the wishlist, the display currency, the last order and the chosen city in localStorage.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths and the captures cover 29 templates and states, including the filled and empty bag, checkout, every payment method, the expired payment, the confirmation, tracking and the reseller application.

## Engineering insights

The store is built so that a retail buyer, a reseller, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; the tier discount, the LELAP10 promo for retail bags, shipping and the free-shipping progress are computed from the embedded catalogue and the shared policy values
- **Currency is display only.** Prices are converted at render time from a single rupiah amount, so switching currency can never change what checkout charges
- **State across tabs.** Every page listens for storage events, so a quantity changed in one tab updates the bag count in the header and the bag open in another
- **Free shipping that stays honest.** Standard domestic couriers ship free over Rp 350.000 while next-day, same-day and international couriers stay charged, and same-day services are offered only in the cities they serve
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite with a SearchAction, adding CollectionPage, ItemList, Product with Offer, tier UnitPriceSpecification, MerchantReturnPolicy and OfferShippingDetails, AggregateRating and Review, SearchResultsPage, AboutPage, FAQPage and LocalBusiness resellers where they apply; the sitemap leaves out the bag, checkout, wishlist and tracking, robots.txt names the search and AI crawlers and disallows them, llms.txt lists tiers, shipping, payment, currencies, exchanges and contact with a link to every product, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A soft night-time look in plum and lavender on warm white, where photography of homewear worn at home leads.

- **Colour.** Warm white as the ground, ink for text, plum for buttons and links, lavender mist for panels and the tier meter, blush for sale badges and the nursing campaign, a night plum footer and a quiet green for paid states, with text pairs checked for AA contrast
- **Typography.** Fraunces with its soft axis for display and Nunito for interface and body, self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop the shop filters are a sidebar beside the grid; on the iPad and phones they open as a sheet, the product gallery turns into a swipe carousel with dots and add to bag sticks to the bottom of the screen on phones
- **Components.** A split two-panel hero, a scrolling category rail, campaign splits, a tier meter, quantity steppers, accordions, a size guide dialog, a Last Chance countdown, toasts and a floating WhatsApp button, with soft 8, 14 and 22 px radii, pill buttons and motion that switches off when the device asks for reduced motion

## Where this fits

Homewear, modest fashion and other labels that sell through resellers can use the same pattern: retail and reseller prices in one bag, shipping stated by weight before checkout, and a clear path for a buyer to become a reseller. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
