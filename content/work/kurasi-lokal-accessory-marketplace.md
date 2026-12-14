---
title: "A marketplace for Indonesian labels that pays you back in points."
slug: kurasi-lokal-accessory-marketplace
project: "Kurasi"
summary: "An online marketplace concept for premium Indonesian accessory labels that lets shoppers browse nine label pages, reserve pre-order pieces with a ship date, collect and spend cashback points by member tier and pay with QRIS, virtual accounts, e-wallets, cards or COD, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Bodoni Moda", "Jost", "Inline SVG icons", "Astro Image (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Navy"
    hex: "#1b2b4b"
    role: "Header, primary buttons, headings and the footer"
  - name: "Navy deep"
    hex: "#12203a"
    role: "Category bar and button hover states"
  - name: "Brass"
    hex: "#b08a4f"
    role: "Promo bar, Register and simulate-payment buttons, accents"
  - name: "Brass text"
    hex: "#7a5c2c"
    role: "Brass-coloured text on light grounds, pre-order notes"
  - name: "Brass pale"
    hex: "#f1e6d0"
    role: "Points panels, the size finder result and soft hero slides"
  - name: "Ivory"
    hex: "#f7f3ea"
    role: "Page ground"
  - name: "Ink"
    hex: "#161a22"
    role: "Body text"
  - name: "Sale red"
    hex: "#a3302a"
    role: "Discount chips, sale prices and errors"
results:
  - value: "76"
    label: "Static pages generated: 38 products, nine label pages, five categories, four collections, four journal articles, shop, search, bag, checkout, payment, tracking, membership, help and about"
    source: "sites/kurasi-lokal build output"
  - value: "38"
    label: "Products in the catalogue: 17 bags, eight sandals and flats, five heels and wedges, three mukena and five scarves and hijab from nine labels"
    source: "sites/kurasi-lokal/src/data/products.ts"
  - value: "93"
    label: "Page designs captured from the live build: 31 templates and states, each at laptop, iPad and phone sizes"
    source: "sites/kurasi-lokal/showcase.json"
featured: false
order: 7
evidence: ["weaveward-showcase: sites/kurasi-lokal/README.md", "weaveward-showcase: sites/kurasi-lokal/showcase.json", "weaveward-showcase: sites/kurasi-lokal/package.json", "weaveward-showcase: sites/kurasi-lokal/astro.config.mjs", "weaveward-showcase: sites/kurasi-lokal/src/data/products.ts", "weaveward-showcase: sites/kurasi-lokal/src/data/brands.ts", "weaveward-showcase: sites/kurasi-lokal/src/data/site.ts", "weaveward-showcase: sites/kurasi-lokal/src/data/sizing.ts", "weaveward-showcase: sites/kurasi-lokal/src/lib/store.ts", "weaveward-showcase: sites/kurasi-lokal/src/lib/shipping.ts", "weaveward-showcase: sites/kurasi-lokal/src/lib/payment.ts", "weaveward-showcase: sites/kurasi-lokal/src/lib/discovery.ts", "weaveward-showcase: sites/kurasi-lokal/src/components/Listing.astro", "weaveward-showcase: sites/kurasi-lokal/src/components/SizeGuide.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/cart/index.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/checkout/index.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/orders/track/index.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/membership/index.astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/brands/[slug].astro", "weaveward-showcase: sites/kurasi-lokal/src/pages/llms.txt.ts", "weaveward-showcase: sites/kurasi-lokal/src/pages/llms-full.txt.ts", "weaveward-showcase: sites/kurasi-lokal/src/styles/global.css"]
liveUrl: "https://kurasi.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/kurasi-lokal"
discovery:
  llmsTxt: "https://kurasi.weaveward.com/llms.txt"
  llmsFullTxt: "https://kurasi.weaveward.com/llms-full.txt"
  sitemap: "https://kurasi.weaveward.com/sitemap-index.xml"
  robots: "https://kurasi.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Promo bar, navy header with department tabs, a three-slide hero carousel, category cards, a live-prices rail on a tinted band, product rails for deals, new arrivals, pre-order and members-first drops, a label spotlight, the trend report row, why-shop points, member reviews and a points band."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop all"
    path: "/shop/"
    summary: "All 38 pieces with department, category, label, type, price and availability filters, sort and active chips, all kept in the URL."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-laptop.webp", width: 1200, height: 5854 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-tablet.webp", width: 820, height: 7945 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-mobile.webp", width: 480, height: 11077 }
  - page: "Shop with filter sheet"
    path: "/shop/?category=bags&avail=sale&sort=price-asc"
    summary: "A filtered and sorted listing read from the URL; on iPad and phones the full filter set opens in a sheet with a live result button."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-filters-laptop.webp", width: 1200, height: 2189 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-filters-tablet.webp", width: 820, height: 2730 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/shop-filters-mobile.webp", width: 480, height: 4617 }
  - page: "Category"
    path: "/category/bags/"
    summary: "The bags category with a photo header, type shortcuts and the filterable grid without the category facet."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/category-laptop.webp", width: 1200, height: 3761 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/category-tablet.webp", width: 820, height: 4930 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/category-mobile.webp", width: 480, height: 7935 }
  - page: "Pre-order collection"
    path: "/collections/pre-order/"
    summary: "Every pre-order piece with its batch and estimated ship date listed above the grid."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/preorder-laptop.webp", width: 1200, height: 1893 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/preorder-tablet.webp", width: 820, height: 3133 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/preorder-mobile.webp", width: 480, height: 4548 }
  - page: "Kurasi Live"
    path: "/collections/live/"
    summary: "The live-shopping collection: pieces shown in the Thursday studio session at their session prices."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/live-laptop.webp", width: 1200, height: 2174 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/live-tablet.webp", width: 820, height: 3185 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/live-mobile.webp", width: 480, height: 5051 }
  - page: "Product with sizes"
    path: "/products/salaka-buckle-wedge/"
    summary: "Gallery with thumbnails, label link, price with strike price and discount, colour and EU size choice with a sold-out size, stock note, quantity, delivery estimate by city, points earned, accordions, reviews and label and related rails."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-laptop.webp", width: 1200, height: 4188 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-tablet.webp", width: 820, height: 5434 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-mobile.webp", width: 480, height: 8055 }
  - page: "Size guide dialog"
    path: "/products/salaka-buckle-wedge/"
    summary: "The size guide opened from the product: a foot-length table in centimetres and a finder that suggests the EU size."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-size-guide-laptop.webp", width: 1200, height: 4188 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-size-guide-tablet.webp", width: 820, height: 5434 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-size-guide-mobile.webp", width: 480, height: 8055 }
  - page: "Pre-order product with colour variants"
    path: "/products/danu-barrel-bag/"
    summary: "A pre-order bag whose maroon and dusty rose colourways switch the gallery photo, with the batch and estimated ship date; captured with dusty rose chosen."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-variant-laptop.webp", width: 1200, height: 4148 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-variant-tablet.webp", width: 820, height: 5474 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-variant-mobile.webp", width: 480, height: 8074 }
  - page: "Members-first product"
    path: "/products/saka-suede-shopper/"
    summary: "An early-access drop: guests see the date it opens to everyone and a sign-in button in place of Add to bag."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-early-laptop.webp", width: 1200, height: 4136 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-early-tablet.webp", width: 820, height: 5395 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/product-early-mobile.webp", width: 480, height: 7956 }
  - page: "Search results"
    path: "/search/?q=tote"
    summary: "Search results for a query with matching labels, result count and the same filters and sort as the shop."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/search-laptop.webp", width: 1200, height: 2291 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/search-tablet.webp", width: 820, height: 3329 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/search-mobile.webp", width: 480, height: 5275 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces kept on the device as product cards with a count, suggestions to save more and an empty state."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/wishlist-laptop.webp", width: 1200, height: 2118 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/wishlist-tablet.webp", width: 820, height: 3105 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/wishlist-mobile.webp", width: 480, height: 4913 }
  - page: "Bag"
    path: "/cart/"
    summary: "Items grouped by label with quantity steppers, move to wishlist, remove with undo, the free shipping bar, the KURASI12 promo, points to earn and the pre-order ship note."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-laptop.webp", width: 1200, height: 1913 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-tablet.webp", width: 820, height: 3182 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-mobile.webp", width: 480, height: 5034 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The designed empty state of the bag with the most loved pieces."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-empty-laptop.webp", width: 1200, height: 1962 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-empty-tablet.webp", width: 820, height: 2584 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/cart-empty-mobile.webp", width: 480, height: 3959 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "One page in three steps for a signed-in Kerabat member: contact, address with courier prices and arrival dates by city, points redemption and payment by QRIS, virtual account, e-wallet, card with Luhn and expiry checks, or COD where eligible."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/checkout-laptop.webp", width: 1200, height: 2180 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/checkout-tablet.webp", width: 820, height: 2680 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/checkout-mobile.webp", width: 480, height: 4002 }
  - page: "Payment: QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, a live 15-minute countdown and a clearly labelled simulate-payment button."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-qris-laptop.webp", width: 1200, height: 973 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-qris-tablet.webp", width: 820, height: 1739 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-qris-mobile.webp", width: 480, height: 2693 }
  - page: "Payment: virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number with copy buttons and ATM, mobile and internet banking steps in accordions, with a 24-hour countdown."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-va-laptop.webp", width: 1200, height: 1117 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-va-tablet.webp", width: 820, height: 1895 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-va-mobile.webp", width: 480, height: 2706 }
  - page: "Payment: e-wallet"
    path: "/checkout/payment/"
    summary: "A GoPay push request to the masked phone number, the steps to approve in the app, an open-app button and a 15-minute countdown."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-ewallet-laptop.webp", width: 1200, height: 1105 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-ewallet-tablet.webp", width: 820, height: 1897 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-ewallet-mobile.webp", width: 480, height: 2794 }
  - page: "Payment: card"
    path: "/checkout/payment/"
    summary: "A 3-D Secure style one-time code step for the card, with tries left, resend and a 10-minute countdown."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-card-laptop.webp", width: 1200, height: 859 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-card-tablet.webp", width: 820, height: 1600 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-card-mobile.webp", width: 480, height: 2206 }
  - page: "Payment expired"
    path: "/checkout/payment/"
    summary: "The state after the countdown runs out: nothing charged, a button for a new payment code and the option to switch method."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-expired-laptop.webp", width: 1200, height: 852 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-expired-tablet.webp", width: 820, height: 1516 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/payment-expired-mobile.webp", width: 480, height: 2032 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Order number, payment, courier, pre-order ship window, points on the way and the plain statement that nothing was ordered or paid."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/confirmation-laptop.webp", width: 1200, height: 1808 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/confirmation-tablet.webp", width: 820, height: 2885 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/confirmation-mobile.webp", width: 480, height: 4809 }
  - page: "Order tracking"
    path: "/orders/track/"
    summary: "The last order read from localStorage with courier, tracking number and a six-step status timeline, plus a lookup by order number and email."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/tracking-laptop.webp", width: 1200, height: 2085 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/tracking-tablet.webp", width: 820, height: 3138 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/tracking-mobile.webp", width: 480, height: 4768 }
  - page: "Brand directory"
    path: "/brands/"
    summary: "All nine labels in an A to Z index with a search by name, city or craft, each with its craft, city and piece count."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brands-laptop.webp", width: 1200, height: 2072 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brands-tablet.webp", width: 820, height: 2888 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brands-mobile.webp", width: 480, height: 4618 }
  - page: "Brand page"
    path: "/brands/saka/"
    summary: "A label page with banner, city, founding year and craft, a story that expands, workshop facts and the label's own filterable product grid."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brand-laptop.webp", width: 1200, height: 2498 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brand-tablet.webp", width: 820, height: 3559 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/brand-mobile.webp", width: 480, height: 5334 }
  - page: "The Kurasi Edit"
    path: "/journal/"
    summary: "The journal list with the trend report as lead story and three more articles."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/journal-laptop.webp", width: 1200, height: 2013 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/journal-tablet.webp", width: 820, height: 2933 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/journal-mobile.webp", width: 480, height: 5339 }
  - page: "Trend report article"
    path: "/journal/trend-report-structured-totes-2027/"
    summary: "The structured tote trend report with sections, colour notes and the pieces it mentions."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList", "Article", "Person", "Product"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/article-laptop.webp", width: 1200, height: 3467 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/article-tablet.webp", width: 820, height: 4096 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/article-mobile.webp", width: 480, height: 6929 }
  - page: "Kurasi Points and tiers"
    path: "/membership/"
    summary: "How points work, the Sahabat, Kerabat and Kurator tiers by 12-month spend, a points calculator and points FAQs."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/membership-laptop.webp", width: 1200, height: 2783 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/membership-tablet.webp", width: 820, height: 3812 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/membership-mobile.webp", width: 480, height: 6188 }
  - page: "Sign in and register"
    path: "/account/"
    summary: "Sign in and register tabs with inline validation and the welcome points offer."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-laptop.webp", width: 1200, height: 1516 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-tablet.webp", width: 820, height: 2384 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-mobile.webp", width: 480, height: 3870 }
  - page: "Member account"
    path: "/account/"
    summary: "A signed-in Kerabat member: points card, progress to the next tier, perks and the latest order."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-member-laptop.webp", width: 1200, height: 1548 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-member-tablet.webp", width: 820, height: 2344 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/account-member-mobile.webp", width: 480, height: 3920 }
  - page: "Help, FAQ and size guide"
    path: "/help/"
    summary: "FAQ accordions for orders, shipping, pre-orders, returns and points, size guides with a finder, courier rates by region and contact details."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/help-laptop.webp", width: 1200, height: 3513 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/help-tablet.webp", width: 820, height: 5075 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/help-mobile.webp", width: 480, height: 7504 }
  - page: "About"
    path: "/about/"
    summary: "The Kurasi story, five checks before a label goes live, the nine labels and their cities, and the team."
    jsonLd: ["OnlineStore", "WebSite", "Brand", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/kurasi-lokal-accessory-marketplace/pages/about-laptop.webp", width: 1200, height: 3001 }
    tablet: { src: "/work/kurasi-lokal-accessory-marketplace/pages/about-tablet.webp", width: 820, height: 4360 }
    mobile: { src: "/work/kurasi-lokal-accessory-marketplace/pages/about-mobile.webp", width: 480, height: 7904 }
galleryLayout: landscape
cover: "/work/kurasi-lokal-accessory-marketplace/interface-preview.png"
coverAlt: "Kurasi on a laptop, an iPad and a phone: the home page under a brass promo bar and a navy header with Women, Men, Kids and Brands tabs, a hero carousel slide for a pre-order lace mukena or the year-end sale with a Shop button, and Shop by category cards for bags, sandals, heels and wedges and mukena."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/kurasi-lokal-accessory-marketplace/interface-preview.png"
---

## The challenge

Indonesia has many small workshops making leather bags in Garut, sandal heels and wedges in Bogor and embroidered mukena in Tasikmalaya, but most sell through marketplace listings where the maker's name disappears and pieces made in batches look the same as ready stock. Shoppers have to ask in chat when a pre-order will ship, which size fits and what delivery will cost.

A curated marketplace has to give every label its own page, say plainly which pieces are made to order and when they ship, reward the shoppers who come back, and take the payments Indonesians actually use: QRIS, bank virtual accounts, e-wallets, cards and cash on delivery. It also has to read well to search engines and AI assistants.

## What we built

Kurasi is a concept marketplace in Jakarta for nine fictional Indonesian accessory labels: women's bags, sandals, heels and wedges, mukena and scarves, with a few men's and children's pieces. The brand, labels, people, products, prices and reviews are fictional, and no order is ever placed or paid.

- **A page for every label.** A brand directory with an A to Z index and a search by city or craft, and a page per label with its story, workshop facts and its own filterable grid; the label is named on every card, product and bag group
- **Pre-orders with a date.** Batch pieces carry their batch and estimated ship date on the card, the product, the bag, checkout, the confirmation and the tracking timeline, and a pre-order collection lists every date in one table
- **Points that pay back.** Kurasi Points return 1%, 2% or 3% of each order by member tier, are shown on the product, in the bag and at checkout, and can pay for up to half of a later order
- **Members-first drops.** Early access pieces ask guests to sign in until the date they open to everyone
- **Filters in the URL.** Department, category, label, type, price band and availability are kept in the query string with six sorts and active chips, and open as a full-height sheet on iPad and phones
- **A full payment step.** QRIS with a generated code, BCA, Mandiri, BNI and BRI virtual accounts with banking steps, GoPay, OVO, DANA and ShopeePay push requests and a 3-D Secure style card step, each with a live countdown, an expired state and a clearly labelled demo pay button
- **Tracking.** The last order shows a six-step timeline from order to delivery, with a lookup by order number and email

## How it works

### One catalogue, embedded

Products, labels and policies live in TypeScript data files. Every page embeds a compact catalogue JSON, and the bag stores only SKU, colour, size, quantity and the promo code, so names, prices, pre-order windows and early access dates always come from the catalogue.

### Member points in one module

The tier thresholds, cashback rates, welcome points and the share of an order that points can pay for sit in one place. The bag, checkout, payment and confirmation pages compute points from the same totals, and a paid order adds to the member's 12-month spend, which sets the tier.

### Shared shipping rules

Five zones from Jakarta, seven courier services, rates, delivery days and the free-shipping threshold sit in one shipping module used by the product page, the bag, checkout, the help page and llms.txt. Same-day couriers appear only for Jakarta, and cash on delivery only for ready-stock orders with a courier that collects.

### Static pages, live state

Astro renders all 76 pages at build time. Small TypeScript modules add the filters, search, wishlist, bag, checkout, payment countdowns and the demo member account, and keep the bag, wishlist, member and last order in localStorage, synced across tabs.

### Checked at three sizes

A QA script opens 31 templates and states on laptop, iPad and phone widths, including the filled and empty bag, checkout for a signed-in member, each payment method, the expired payment, the confirmation and tracking, and checks contrast, landmarks, JSON-LD and horizontal overflow.

## Engineering insights

The marketplace is built so that a shopper, a search engine and an AI assistant read the same prices, dates and policies.

- **Prices from one place.** The bag never stores a price; totals, the KURASI12 discount, points and the free-shipping progress are computed from the embedded catalogue and shared policy values
- **Honest dates.** A bag that mixes ready stock and pre-order pieces says which ships now and which ships with the batch, and the tracking timeline holds the courier steps until the batch date
- **Payments that expire.** Every method has its own validity window; when the countdown runs out the order is marked expired, nothing is charged and the shopper can get a new code or switch method
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on an OnlineStore with every label as a Brand and a WebSite with a SearchAction, adding CollectionPage, ItemList, Product with Offer, MerchantReturnPolicy, AggregateRating and Review, Article, AboutPage and FAQPage where they apply; the sitemap leaves out the bag, checkout, account and tracking, robots.txt names the search and AI crawlers, llms.txt lists the labels, pre-orders, points, shipping, payment and returns with a link to every product, label and article, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A quiet department-store look in navy and brass on ivory, where product photography leads.

- **Colour.** Navy for the header, buttons and footer, brass for the promo bar and accent buttons, a pale brass for points panels, ivory as the ground, ink for text and a sale red for discounts, with every pair checked for AA contrast and a lighter brass used for type on navy
- **Typography.** Bodoni Moda for the wordmark, page titles and rail titles and Jost for interface and body, self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop product rails show six cards with arrows and the product gallery sits beside the details; on an iPad rails swipe, filters open in a sheet and checkout folds the summary into a panel; on a phone a bottom tab bar and menu drawer take over navigation, and add to bag and the bag total stick to the bottom of the screen
- **Components.** Rails, product cards with label, badges, strike price and discount chip, a wordmark tile per label, size guide dialog with a finder, accordions, steppers, toasts and one stroke icon set, with 4, 8 and 14 px radii and motion from 160 to 420 ms that switches off when the device asks for reduced motion

## Where this fits

Curated marketplaces, multi-brand boutiques and craft collectives can use the same pattern: a page for every maker, made-to-order pieces with real dates, a loyalty programme that shows its value at checkout, and Indonesian payments with a clear expiry. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
