---
title: "A hijab label that sells its motifs, its stories and its live drops."
slug: sekar-label-hijab-motif-store
project: "Sekar Label"
summary: "An online store concept for a Bandung hijab label that draws its own motifs, letting shoppers browse collections and motif stories, filter the catalogue, find a bergo or girls' size, follow daily live drops and check out with QRIS, virtual accounts, e-wallets, cards or cash on delivery, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Bodoni Moda", "Figtree", "Pinyon Script", "Astro Image (WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Paper"
    hex: "#F6F1E9"
    role: "Page ground"
  - name: "Ink"
    hex: "#1D1F1E"
    role: "Text"
  - name: "Deep teal"
    hex: "#1E4D4A"
    role: "Buttons, links, live band and footer"
  - name: "Dusty rose"
    hex: "#C98B8B"
    role: "Accent fills, progress bars and footer buttons"
  - name: "Rose text"
    hex: "#8F4A50"
    role: "Prices, stars and small accents"
  - name: "Rose pale"
    hex: "#F2E0DC"
    role: "Sekar Kecil band and notices"
  - name: "Paper deep"
    hex: "#ECE4D6"
    role: "Bands and summary panels"
  - name: "Live red"
    hex: "#B8323B"
    role: "Live and on-air badges"
results:
  - value: "58"
    label: "Static pages generated: 29 products, five categories, three collections, three motif stories, shop, live, bag, checkout, payment, tracking and the 404"
    source: "sites/sekar-label build output"
  - value: "29"
    label: "Products in the catalogue: seven voal squares, six pashmina, five satin squares, five bergo, four girls' pieces and two inners"
    source: "sites/sekar-label/src/data/products.ts"
  - value: "84"
    label: "Page designs captured from the live build: 28 page states, each at laptop, iPad and phone sizes"
    source: "sites/sekar-label/showcase.json"
featured: false
order: 4
evidence: ["weaveward-showcase: sites/sekar-label/README.md", "weaveward-showcase: sites/sekar-label/showcase.json", "weaveward-showcase: sites/sekar-label/package.json", "weaveward-showcase: sites/sekar-label/src/data/products.ts", "weaveward-showcase: sites/sekar-label/src/data/site.ts", "weaveward-showcase: sites/sekar-label/src/lib/bag.ts", "weaveward-showcase: sites/sekar-label/src/lib/checkout.ts", "weaveward-showcase: sites/sekar-label/src/lib/payment.ts", "weaveward-showcase: sites/sekar-label/src/lib/shipping.ts", "weaveward-showcase: sites/sekar-label/src/lib/currency.ts", "weaveward-showcase: sites/sekar-label/src/lib/wishlist.ts", "weaveward-showcase: sites/sekar-label/src/lib/discovery.ts", "weaveward-showcase: sites/sekar-label/src/components/ShopView.astro", "weaveward-showcase: sites/sekar-label/src/components/SizeGuide.astro", "weaveward-showcase: sites/sekar-label/src/components/BagDrawer.astro", "weaveward-showcase: sites/sekar-label/src/pages/live/index.astro", "weaveward-showcase: sites/sekar-label/src/pages/checkout/index.astro", "weaveward-showcase: sites/sekar-label/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/sekar-label/src/pages/track/index.astro"]
liveUrl: "https://sekar.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/sekar-label"
discovery:
  llmsTxt: "https://sekar.weaveward.com/llms.txt"
  llmsFullTxt: "https://sekar.weaveward.com/llms-full.txt"
  sitemap: "https://sekar.weaveward.com/sitemap-index.xml"
  robots: "https://sekar.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Centred script wordmark and collection intro, a four-panel full-bleed photo strip with corner labels, shopping facts, three editorial collection stories with product cards, a live drop band with a countdown, category tiles, the Sekar Kecil band, customer quotes and an export band."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop all"
    path: "/shop/"
    summary: "All 29 pieces with a facet sidebar, URL-synced filters and sort, active filter chips, a filter sheet on iPad and a bottom sheet on phone."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/shop-laptop.webp", width: 1200, height: 6451 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/shop-tablet.webp", width: 820, height: 6748 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/shop-mobile.webp", width: 480, height: 9893 }
  - page: "Shop, filtered"
    path: "/shop/?category=voal&finish=Printed&sort=price-asc"
    summary: "The shop restored from the URL with printed voal squares sorted by price, showing active filter chips and live counts."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/shop-filtered-laptop.webp", width: 1200, height: 2400 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/shop-filtered-tablet.webp", width: 820, height: 2975 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/shop-filtered-mobile.webp", width: 480, height: 4453 }
  - page: "Category"
    path: "/category/voal/"
    summary: "An editorial category header with buying notes on sizes, fabric and care, followed by the listing locked to voal squares."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/category-laptop.webp", width: 1200, height: 3496 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/category-tablet.webp", width: 820, height: 4146 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/category-mobile.webp", width: 480, height: 6350 }
  - page: "Collections"
    path: "/collections/"
    summary: "Intro and index, then the three motif collections as editorial stories alternating layouts a and b, each with three product cards."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/collections-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/collections-tablet.webp", width: 820, height: 8649 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/collections-mobile.webp", width: 480, height: 10592 }
  - page: "Collection"
    path: "/collections/kebun-teh/"
    summary: "Huge Bodoni hero with season, intro and palette chips with hex names, the full story block, every piece in a grid, a motif story band and the other two collections."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/collection-laptop.webp", width: 1200, height: 5383 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/collection-tablet.webp", width: 820, height: 6959 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/collection-mobile.webp", width: 480, height: 8998 }
  - page: "Motif stories"
    path: "/motif-stories/"
    summary: "Index of the three motif stories with a lead feature, photos, deks, designers, seasons and motif tags."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/motif-stories-laptop.webp", width: 1200, height: 2979 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/motif-stories-tablet.webp", width: 820, height: 3899 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/motif-stories-mobile.webp", width: 480, height: 6928 }
  - page: "Motif story"
    path: "/motif-stories/kebun-teh/"
    summary: "Long-form article with dek, designer pull quote, fact panel, runs of 300 per colourway, a motif glossary with line drawings, numbered process, palette, photos and the printed pieces."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "Article"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/motif-story-laptop.webp", width: 1200, height: 6461 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/motif-story-tablet.webp", width: 820, height: 8038 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/motif-story-mobile.webp", width: 480, height: 10596 }
  - page: "Sekar Kecil"
    path: "/sekar-kecil/"
    summary: "The girls' hijab line with plain-text facts, an age size chart, a head-measurement size finder, the four styles and a parents' FAQ."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/sekar-kecil-laptop.webp", width: 1200, height: 4037 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/sekar-kecil-tablet.webp", width: 820, height: 5778 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/sekar-kecil-mobile.webp", width: 480, height: 8197 }
  - page: "Product"
    path: "/products/kebun-teh-printed-pashmina/"
    summary: "Printed pashmina whose colourway tiles switch the gallery photo, with a zoom view, per-colour stock, a delivery estimate by city, the motif strip, reviews with rating filters and wear-it-with picks."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy", "OfferShippingDetails"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/product-laptop.webp", width: 1200, height: 4964 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/product-tablet.webp", width: 820, height: 6280 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/product-mobile.webp", width: 480, height: 10958 }
  - page: "Product with required size"
    path: "/products/embun-jersey-bergo/"
    summary: "Instant jersey bergo where a size is required, with sold-out sizes crossed out, a size guide sheet with a face-measurement finder and a size chart table."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy", "OfferShippingDetails"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/product-variant-laptop.webp", width: 1200, height: 4978 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/product-variant-tablet.webp", width: 820, height: 6011 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/product-variant-mobile.webp", width: 480, height: 10615 }
  - page: "Size guide sheet"
    path: "/products/embun-jersey-bergo/"
    summary: "The bergo size guide open as a sheet: how to measure, the size table and a finder that selects the matching size on the page."
    jsonLd: ["ClothingStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review", "MerchantReturnPolicy", "OfferShippingDetails"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/product-size-guide-laptop.webp", width: 1200, height: 4978 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/product-size-guide-tablet.webp", width: 820, height: 6011 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/product-size-guide-mobile.webp", width: 480, height: 10615 }
  - page: "Search"
    path: "/search/?q=melati"
    summary: "Search results read from the query, with a live result subtitle, filters and sort, and popular searches when nothing matches."
    jsonLd: ["ClothingStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/search-laptop.webp", width: 1200, height: 2886 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/search-tablet.webp", width: 820, height: 3332 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/search-mobile.webp", width: 480, height: 5159 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces from this device with colour and size choice, add to bag, and remove with undo, plus a bestseller empty state."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/wishlist-laptop.webp", width: 1200, height: 1531 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/wishlist-tablet.webp", width: 820, height: 2702 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/wishlist-mobile.webp", width: 480, height: 4257 }
  - page: "Bag"
    path: "/cart/"
    summary: "The bag with colour and size changes, quantity steppers, undo on remove, the live code, a gift box, the free-shipping bar and a Just dropped rail."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/cart-laptop.webp", width: 1200, height: 2638 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/cart-tablet.webp", width: 820, height: 3937 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/cart-mobile.webp", width: 480, height: 5986 }
  - page: "Bag, empty"
    path: "/cart/"
    summary: "The empty bag with links to the shop and the live schedule, above the Just dropped rail."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/cart-empty-laptop.webp", width: 1200, height: 2098 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/cart-empty-tablet.webp", width: 820, height: 2833 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/cart-empty-mobile.webp", width: 480, height: 3998 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "One-page checkout in three numbered steps: contact, address with couriers and arrival dates, and payment by QRIS, virtual account, e-wallet, card or cash on delivery."
    jsonLd: ["ClothingStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/checkout-laptop.webp", width: 1200, height: 3392 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/checkout-tablet.webp", width: 820, height: 4510 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/checkout-mobile.webp", width: 480, height: 6654 }
  - page: "Payment, QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, scan steps and a live payment countdown."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/payment-qris-laptop.webp", width: 1200, height: 1913 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/payment-qris-tablet.webp", width: 820, height: 2850 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/payment-qris-mobile.webp", width: 480, height: 4425 }
  - page: "Payment, virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number with a Copy button, ATM, mobile and internet banking steps, and the payment countdown."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/payment-va-laptop.webp", width: 1200, height: 2075 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/payment-va-tablet.webp", width: 820, height: 3038 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/payment-va-mobile.webp", width: 480, height: 4683 }
  - page: "Payment, e-wallet"
    path: "/checkout/payment/"
    summary: "GoPay approval step with an Open GoPay demo button and a waiting-for-confirmation spinner."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/payment-ewallet-laptop.webp", width: 1200, height: 1728 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/payment-ewallet-tablet.webp", width: 820, height: 2636 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/payment-ewallet-mobile.webp", width: 480, height: 3925 }
  - page: "Payment, card 3-D Secure"
    path: "/checkout/payment/"
    summary: "A 3-D Secure style one-time code step with the demo code hint, validation and a resend timer."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/payment-card-laptop.webp", width: 1200, height: 1883 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/payment-card-tablet.webp", width: 820, height: 2816 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/payment-card-mobile.webp", width: 480, height: 4149 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Thank-you page with the order number, payment status, the plain demo notice, delivery details, pieces and totals."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/confirmation-laptop.webp", width: 1200, height: 1974 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/confirmation-tablet.webp", width: 820, height: 3174 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/confirmation-mobile.webp", width: 480, height: 4757 }
  - page: "Order tracking"
    path: "/track/"
    summary: "Order lookup by order number and WhatsApp number, with a timestamped parcel timeline from payment to delivery and the parcel summary."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/track-laptop.webp", width: 1200, height: 2708 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/track-tablet.webp", width: 820, height: 3853 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/track-mobile.webp", width: 480, height: 5803 }
  - page: "Live drops"
    path: "/live/"
    summary: "Live schedule with a browser countdown to the next live, day tabs on phone and iPad and a day-by-slot grid on laptop, remind-me toggles saved in localStorage with .ics download, hosts and how buying during a live works."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "ItemList", "Event"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/live-laptop.webp", width: 1200, height: 5503 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/live-tablet.webp", width: 820, height: 5547 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/live-mobile.webp", width: 480, height: 8910 }
  - page: "Collaboration"
    path: "/collaboration/"
    summary: "Three partner capsules, each with status badge, date, story, photo and products, a validated reminder form for the coming capsule and a wholesale band."
    jsonLd: ["ClothingStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/collaboration-laptop.webp", width: 1200, height: 5296 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/collaboration-tablet.webp", width: 820, height: 6387 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/collaboration-mobile.webp", width: 480, height: 10027 }
  - page: "Export and reseller"
    path: "/wholesale/"
    summary: "Trade tiers, example prices in IDR with SAR and QAR guides, lead times, air cargo to Riyadh, Jeddah and Doha, packaging, a validated enquiry form ending on a demo confirmation, and a trade FAQ."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/wholesale-laptop.webp", width: 1200, height: 4558 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/wholesale-tablet.webp", width: 820, height: 6649 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/wholesale-mobile.webp", width: 480, height: 10639 }
  - page: "About"
    path: "/about/"
    summary: "The studio story from a Cihapit kitchen to fourteen people, a timeline, numbers band, team, how a print is made in five steps and five principles."
    jsonLd: ["ClothingStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/about-laptop.webp", width: 1200, height: 5425 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/about-tablet.webp", width: 820, height: 7826 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/about-mobile.webp", width: 480, height: 11077 }
  - page: "Help and FAQ"
    path: "/help/"
    summary: "Help hub with quick links, a courier rate table by zone, dispatch, returns and unboxing-video claims, payment methods, grouped FAQ accordions, the inline size guide and contact details."
    jsonLd: ["ClothingStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/sekar-label-hijab-motif-store/pages/help-laptop.webp", width: 1200, height: 5925 }
    tablet: { src: "/work/sekar-label-hijab-motif-store/pages/help-tablet.webp", width: 820, height: 7735 }
    mobile: { src: "/work/sekar-label-hijab-motif-store/pages/help-mobile.webp", width: 480, height: 11077 }
galleryLayout: landscape
cover: "/work/sekar-label-hijab-motif-store/interface-preview.png"
coverAlt: "Sekar Label on a laptop, an iPad and a phone: the home page with the script Sekar Label wordmark centred over the December collection intro, above a strip of full-bleed hijab photos with small corner labels."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/sekar-label-hijab-motif-store/interface-preview.png"
---

## The challenge

Hijab labels in Indonesia often sell through live streams and chat, where a new motif is announced on camera, sizes are asked in comments and payment instructions are typed by hand. The story behind a print is lost, export buyers have to convert prices themselves, and bergo and girls' sizes lead to returns.

A good hijab store has to make the seasonal motif the hero, let shoppers narrow a catalogue by fabric, colour and size, tell them their size from a measurement, show the live schedule, and take the payments Indonesians actually use: QRIS, virtual accounts, e-wallets and cash on delivery. It also has to be readable by search engines and AI assistants.

## What we built

Sekar Label is a concept store for a Bandung hijab label that draws its own seasonal motifs and prints them in runs of 300 per colourway. The brand, team, partners, products, prices and reviews are fictional, and no order is ever placed or paid.

- **Collections as editorial stories.** Three motif collections, each with a hero, palette chips, three product cards and a long-form motif story with a glossary of line drawings and the printing process
- **Filters that live in the URL.** Category, collection, finish, stock, price, colour family and size are kept in the query string, with chips and live counts, a side sheet on iPad and a bottom sheet on phone
- **Sizes from a measurement.** A bergo size guide and a Sekar Kecil head-measurement finder that select the matching size on the page
- **Live drops.** A daily schedule at 10.00, 15.00 and 20.00 WIB with a countdown to the next session, remind-me toggles saved on the device and a calendar file download
- **Prices for export buyers.** Display prices switch between rupiah, Saudi riyal and Qatari riyal, while checkout always charges rupiah
- **A bag that stays honest.** Colour and size changes, quantity steppers, remove with undo, a Rp 15.000 gift box, the SEKARLIVE code for 10% off and a free-shipping bar to Rp 300.000
- **Indonesian checkout and payment.** One page in three steps, then a generated QRIS code, BCA, Mandiri, BNI or BRI virtual account, an e-wallet approval, a 3-D Secure style card step or cash on delivery, with a 30 minute payment countdown, expiry and order tracking

## How it works

### One catalogue, embedded

Products live in one TypeScript data file. Every page embeds a compact catalogue JSON, and the bag stores only SKU, colour, size and quantity, so names and prices always come from the catalogue.

### Shared rules

Shipping zones, couriers, the free-shipping threshold, the promo code, cash on delivery limits and the payment window sit in shared modules used by the product page, the bag, checkout, payment, the help page and llms.txt.

### Static pages, live state

Astro renders all 58 pages at build time. Small TypeScript modules add filters, the mini bag, the wishlist, the currency switch, live reminders, checkout, payment and tracking, and keep their state in localStorage.

### Checked at three sizes

A QA script opens 28 page states on laptop, iPad and phone widths, including the filled and empty bag, checkout, each payment method, the confirmation and tracking.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; totals, the live code discount, the gift box and the free-shipping progress are computed from the catalogue and the shared policy values
- **Display currency is display only.** Riyal prices are a guide for export buyers, and every total charged at checkout is in rupiah
- **A payment flow with time.** Each order carries a deadline; the payment page counts down, marks it expired, and can put the pieces back in the bag
- **Copy that degrades gracefully.** The virtual account number copies through the Clipboard API, and when the browser blocks it the number is selected for a manual copy
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on a ClothingStore and WebSite, adding CollectionPage, ItemList, Product with Offer, OfferShippingDetails, MerchantReturnPolicy, AggregateRating and Review, Article, Event, AboutPage and FAQPage where they apply, with robots.txt and llms.txt generated from the same data
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A soft editorial look on paper tones, where the motif photography leads.

- **Colour.** Warm paper as the ground, ink for text, deep teal for buttons, links and the live band, dusty rose for accents and a darker rose for prices, with a red reserved for on-air badges
- **Typography.** Bodoni Moda for large display names, Figtree for interface and body and Pinyon Script for the wordmark, self-hosted through Fontsource
- **Layouts per device.** On a laptop the shop filters are a sidebar and the live schedule is a day-by-slot grid; on an iPad and phone the filters open as sheets and the schedule switches to day tabs
- **Components.** A slide-over mini bag, size guide sheet, zoom view, accordions, steppers, toasts and a motion system that switches off when the device asks for reduced motion

## Where this fits

Hijab labels, modest fashion brands and print-led studios can use the same pattern: the motif and its story first, sizes from measurements, live selling on a schedule and payment stated before checkout. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
