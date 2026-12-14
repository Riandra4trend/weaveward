---
title: "A modest-fashion marketplace priced for one piece or a whole kodi."
slug: busana-raya-modest-fashion-marketplace
project: "Busana Raya"
summary: "An online marketplace concept for modest fashion from Sragen that gathers eight seller shops in one bag, reprices every line at grosir tiers of 6, 12 and 20 pieces, and checks out with Indonesian couriers, QRIS, virtual accounts, e-wallets, cards or cash on delivery, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Fashion retail"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "Astro Image", "Fontsource", "localStorage", "qrcode-generator", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "Cloudflare Workers", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Fraunces", "Figtree", "Inline SVG icons", "Astro Image (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Embedded catalogue JSON", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "Cloudflare Workers", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Emerald"
    hex: "#0e6b50"
    role: "Primary actions, hero and links"
  - name: "Emerald ink"
    hex: "#083d2e"
    role: "Headings, footer and dark text on tints"
  - name: "Saffron"
    hex: "#f2a516"
    role: "Headline highlights, bag count and the care block"
  - name: "Plum"
    hex: "#6b2d5c"
    role: "New arrivals strip, journal banner and wishlist"
  - name: "Emerald tint"
    hex: "#e3f1ea"
    role: "Grosir tier panels and soft blocks"
  - name: "Saffron tint"
    hex: "#fdf1d6"
    role: "Vouchers, reviews and notices"
  - name: "Plum tint"
    hex: "#f4e8f0"
    role: "Timers, member levels and empty states"
  - name: "Sale red"
    hex: "#b02a37"
    role: "Discount prices and errors"
results:
  - value: "69"
    label: "Static pages generated: 34 products, eight categories, eight seller shops, the seller directory, three journal articles, shop, search, grosir, bag, checkout, payment, confirmation, tracking and the 404"
    source: "sites/busana-raya build output"
  - value: "34"
    label: "Products in the catalogue: eleven hijab, five gamis, four mukena, three each of tunik, rok, outfit sets and koko, and two kids' pieces"
    source: "sites/busana-raya/src/data/products.ts"
  - value: "81"
    label: "Page designs captured from the live build: 27 page states, each at laptop, iPad and phone sizes"
    source: "sites/busana-raya/showcase.json"
featured: false
order: 6
evidence: ["weaveward-showcase: sites/busana-raya/README.md", "weaveward-showcase: sites/busana-raya/showcase.json", "weaveward-showcase: sites/busana-raya/package.json", "weaveward-showcase: sites/busana-raya/astro.config.mjs", "weaveward-showcase: sites/busana-raya/src/data/products.ts", "weaveward-showcase: sites/busana-raya/src/data/sellers.ts", "weaveward-showcase: sites/busana-raya/src/data/site.ts", "weaveward-showcase: sites/busana-raya/src/data/sizing.ts", "weaveward-showcase: sites/busana-raya/src/lib/store.ts", "weaveward-showcase: sites/busana-raya/src/lib/shipping.ts", "weaveward-showcase: sites/busana-raya/src/lib/catalog.ts", "weaveward-showcase: sites/busana-raya/src/lib/discovery.ts", "weaveward-showcase: sites/busana-raya/src/components/ProductBrowser.astro", "weaveward-showcase: sites/busana-raya/src/components/BagDrawer.astro", "weaveward-showcase: sites/busana-raya/src/components/SizeGuide.astro", "weaveward-showcase: sites/busana-raya/src/pages/cart/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/checkout/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/checkout/payment/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/track/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/grosir/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/sellers/index.astro", "weaveward-showcase: sites/busana-raya/src/pages/llms.txt.ts", "weaveward-showcase: sites/busana-raya/src/pages/llms-full.txt.ts", "weaveward-showcase: sites/busana-raya/src/styles/global.css"]
liveUrl: "https://busana-raya.weaveward.com/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/busana-raya"
discovery:
  llmsTxt: "https://busana-raya.weaveward.com/llms.txt"
  llmsFullTxt: "https://busana-raya.weaveward.com/llms-full.txt"
  sitemap: "https://busana-raya.weaveward.com/sitemap-index.xml"
  robots: "https://busana-raya.weaveward.com/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Stacked rounded blocks: hero, new arrivals strip and rail, coloured category tiles, member voucher and Raya Rapi blocks, top seller tiles, best sellers, benefit strip, journal banner and a long SEO text block."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/home-laptop.webp", width: 1200, height: 5328 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/home-tablet.webp", width: 820, height: 6364 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/home-mobile.webp", width: 480, height: 11045 }
  - page: "Shop all"
    path: "/shop/"
    summary: "All products with a left filter rail for category, type, seller, size, colour, price and kodi tier, sort, result count and active chips, all kept in the URL."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-laptop.webp", width: 1200, height: 4736 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-tablet.webp", width: 820, height: 7672 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-mobile.webp", width: 480, height: 11077 }
  - page: "Shop with filter sheet"
    path: "/shop/?cat=hijab&color=hijau"
    summary: "A filtered listing from the URL; on iPad and phones the same filters open in a full-height sheet with a live result button."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-filters-laptop.webp", width: 1200, height: 2758 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-filters-tablet.webp", width: 820, height: 2612 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/shop-filters-mobile.webp", width: 480, height: 4082 }
  - page: "Category"
    path: "/category/hijab/"
    summary: "The hijab department with a tinted header, type shortcuts and the filterable grid without the category facet."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/category-laptop.webp", width: 1200, height: 2277 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/category-tablet.webp", width: 820, height: 3700 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/category-mobile.webp", width: 480, height: 5735 }
  - page: "Product with sizes"
    path: "/products/kirani-gamis-brukat-putih/"
    summary: "Gallery with thumbnails, seller link, retail and grosir tier table, colour and size selection with a sold-out size, size guide dialog with size finder, quantity-driven price, delivery estimate by city, seller box, accordions, reviews and more from the seller."
    jsonLd: ["OnlineStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "Organization", "UnitPriceSpecification", "AggregateRating", "Review", "MerchantReturnPolicy", "OfferShippingDetails"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-laptop.webp", width: 1200, height: 2800 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-tablet.webp", width: 820, height: 4429 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-mobile.webp", width: 480, height: 7499 }
  - page: "Product with colour variants"
    path: "/products/mukena-katun-jepang-sekar/"
    summary: "A mukena whose navy and pink colourways switch the gallery to their own photo; captured with the pink colour chosen."
    jsonLd: ["OnlineStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-variant-laptop.webp", width: 1200, height: 2752 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-variant-tablet.webp", width: 820, height: 4199 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-variant-mobile.webp", width: 480, height: 7158 }
  - page: "Product at the kodi tier"
    path: "/products/laras-segi-empat-voal-polos/"
    summary: "A one-size voal square with eight colours; quantity set to 20 so the 1 kodi tier lights up and the live price drops to Rp 25.000 each."
    jsonLd: ["OnlineStore", "WebSite", "ItemPage", "BreadcrumbList", "Product", "Offer", "UnitPriceSpecification", "AggregateRating", "Review"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-grosir-laptop.webp", width: 1200, height: 3329 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-grosir-tablet.webp", width: 820, height: 4904 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/product-grosir-mobile.webp", width: 480, height: 8602 }
  - page: "Search results"
    path: "/search/?q=pashmina"
    summary: "Search results for a query with matching sellers, result count and the same filters and sort as the shop, with facet counts narrowed to the matching pieces."
    jsonLd: ["OnlineStore", "WebSite", "SearchResultsPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/search-laptop.webp", width: 1200, height: 1748 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/search-tablet.webp", width: 820, height: 2758 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/search-mobile.webp", width: 480, height: 3824 }
  - page: "Wishlist"
    path: "/wishlist/"
    summary: "Saved pieces kept on the device, in the order they were saved, with a clear-all action and an empty state."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/wishlist-laptop.webp", width: 1200, height: 1668 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/wishlist-tablet.webp", width: 820, height: 2965 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/wishlist-mobile.webp", width: 480, height: 4393 }
  - page: "Bag"
    path: "/cart/"
    summary: "Items grouped by seller, quantity steppers that move each product between retail, grosir and kodi prices, add-more hints, remove with undo, voucher field and list, and a sticky total on phones."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-laptop.webp", width: 1200, height: 1930 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-tablet.webp", width: 820, height: 3486 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-mobile.webp", width: 480, height: 5348 }
  - page: "Empty bag"
    path: "/cart/"
    summary: "The designed empty state of the bag with best sellers."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-empty-laptop.webp", width: 1200, height: 1674 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-empty-tablet.webp", width: 820, height: 3199 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/cart-empty-mobile.webp", width: 480, height: 3809 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "One page in three steps: contact, address with courier prices and arrival dates by city, and payment by QRIS, virtual account, e-wallet, card with Luhn and expiry checks, or COD where eligible."
    jsonLd: ["OnlineStore", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/checkout-laptop.webp", width: 1200, height: 2274 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/checkout-tablet.webp", width: 820, height: 3907 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/checkout-mobile.webp", width: 480, height: 5817 }
  - page: "Payment: QRIS"
    path: "/checkout/payment/"
    summary: "A generated QRIS code with the amount, merchant name, a live 15-minute countdown and a clearly labelled simulate-payment button."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-qris-laptop.webp", width: 1200, height: 1380 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-qris-tablet.webp", width: 820, height: 2663 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-qris-mobile.webp", width: 480, height: 4393 }
  - page: "Payment: virtual account"
    path: "/checkout/payment/"
    summary: "A BCA virtual account number with a copy button and ATM, mobile and internet banking steps in accordions, with a 24-hour countdown."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-va-laptop.webp", width: 1200, height: 1552 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-va-tablet.webp", width: 820, height: 2877 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-va-mobile.webp", width: 480, height: 4405 }
  - page: "Payment: e-wallet"
    path: "/checkout/payment/"
    summary: "A GoPay push request with the masked phone number, the steps to approve in the app and a 10-minute countdown."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-ewallet-laptop.webp", width: 1200, height: 1420 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-ewallet-tablet.webp", width: 820, height: 2723 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-ewallet-mobile.webp", width: 480, height: 4410 }
  - page: "Payment: card"
    path: "/checkout/payment/"
    summary: "A 3-D Secure style one-time code step for the card, with validation and a 5-minute countdown."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-card-laptop.webp", width: 1200, height: 1453 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-card-tablet.webp", width: 820, height: 2762 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/payment-card-mobile.webp", width: 480, height: 4151 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Order number, payment and delivery details, items with grosir prices, next steps and the plain statement that nothing was ordered or paid."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/confirmation-laptop.webp", width: 1200, height: 1903 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/confirmation-tablet.webp", width: 820, height: 2926 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/confirmation-mobile.webp", width: 480, height: 5164 }
  - page: "Order tracking"
    path: "/track/"
    summary: "The last order read from localStorage with courier, tracking number, a progress bar and an eight-step status timeline from payment to delivery."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/tracking-laptop.webp", width: 1200, height: 1658 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/tracking-tablet.webp", width: 820, height: 2471 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/tracking-mobile.webp", width: 480, height: 4310 }
  - page: "Seller directory"
    path: "/sellers/"
    summary: "All eight seller shops as tinted cards with photo, rating, followers, product count, price range and specialties, plus a sell-with-us block."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "Organization"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/sellers-laptop.webp", width: 1200, height: 1957 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/sellers-tablet.webp", width: 820, height: 3832 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/sellers-mobile.webp", width: 480, height: 7879 }
  - page: "Seller shop"
    path: "/sellers/griya-hijab-masaran/"
    summary: "A seller's shop page with banner, stats, story, shop facts and its own filterable product grid."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "Organization", "AggregateRating", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/seller-laptop.webp", width: 1200, height: 2084 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/seller-tablet.webp", width: 820, height: 3315 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/seller-mobile.webp", width: 480, height: 4933 }
  - page: "Grosir prices"
    path: "/grosir/"
    summary: "How the 6, lusin and kodi tiers work, a grosir calculator, the full price list by category and grosir FAQs."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/grosir-laptop.webp", width: 1200, height: 3837 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/grosir-tablet.webp", width: 820, height: 5522 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/grosir-mobile.webp", width: 480, height: 7621 }
  - page: "Member sign-up"
    path: "/member/"
    summary: "Raya Member levels and a sign-up form with inline validation, password strength, optional birthday and interests, ending in a welcome voucher."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-laptop.webp", width: 1200, height: 1494 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-tablet.webp", width: 820, height: 2719 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-mobile.webp", width: 480, height: 4390 }
  - page: "Member sign-up with errors"
    path: "/member/"
    summary: "The sign-up form after submitting with mistakes: an error summary and a message under each field."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-errors-laptop.webp", width: 1200, height: 1642 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-errors-tablet.webp", width: 820, height: 2896 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/member-errors-mobile.webp", width: 480, height: 4658 }
  - page: "Help, FAQ and size guide"
    path: "/help/"
    summary: "FAQ accordions for ordering, shipping, payment, returns and sellers, a courier rate table by zone, the size guide with a size finder and contact details."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/help-laptop.webp", width: 1200, height: 4026 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/help-tablet.webp", width: 820, height: 5339 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/help-mobile.webp", width: 480, height: 8126 }
  - page: "About"
    path: "/about/"
    summary: "The Busana Raya story from Masaran, numbers, how an order travels and four principles."
    jsonLd: ["OnlineStore", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/about-laptop.webp", width: 1200, height: 2377 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/about-tablet.webp", width: 820, height: 3456 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/about-mobile.webp", width: 480, height: 6354 }
  - page: "Raya Journal"
    path: "/journal/"
    summary: "The editorial magazine with a lead story and two features."
    jsonLd: ["OnlineStore", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/journal-laptop.webp", width: 1200, height: 1836 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/journal-tablet.webp", width: 820, height: 2301 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/journal-mobile.webp", width: 480, height: 4176 }
  - page: "Journal article"
    path: "/journal/your-first-kodi/"
    summary: "A reseller's guide to buying by the kodi with a contents rail and the pieces it mentions."
    jsonLd: ["OnlineStore", "WebSite", "WebPage", "BreadcrumbList", "Article"]
    laptop: { src: "/work/busana-raya-modest-fashion-marketplace/pages/article-laptop.webp", width: 1200, height: 2614 }
    tablet: { src: "/work/busana-raya-modest-fashion-marketplace/pages/article-tablet.webp", width: 820, height: 4200 }
    mobile: { src: "/work/busana-raya-modest-fashion-marketplace/pages/article-mobile.webp", width: 480, height: 5362 }
galleryLayout: landscape
cover: "/work/busana-raya-modest-fashion-marketplace/interface-preview.png"
coverAlt: "Busana Raya on a laptop, an iPad and a phone: the home page with the headline Modest fashion, one piece or a whole kodi on an emerald panel beside a photo of a woman in a dusty pink hijab holding up a white eyelet dress at a clothing rail, with a saffron Shop all 34 pieces button and a plum New Arrivals strip below."
coverCaption: "Captured from the live demo · Fictional brand, products and prices."
sharingImage: "/work/busana-raya-modest-fashion-marketplace/interface-preview.png"
---

## The challenge

Modest fashion in Indonesia is sold largely by small workshops and resellers: hijab, gamis, mukena and koko cut in towns such as Sragen, Solo and Tasikmalaya and sold through marketplace listings and chat. Buyers range from someone after one pashmina to a reseller filling a market stall, and the price depends on how many pieces they take, by the half dozen, the lusin or the kodi.

A good store for this market has to show retail and grosir prices side by side and reprice the bag as quantities change, keep each seller visible while shipping everything in one parcel, quote delivery cost and dates from the warehouse before checkout, and take the payments Indonesians actually use: QRIS, virtual accounts, e-wallets and cash on delivery. It also has to be readable by search engines and AI assistants.

## What we built

Busana Raya is a concept marketplace run from a warehouse in Masaran, Sragen, that sells the work of eight independent seller shops. The brand, sellers, people, products, prices and reviews are fictional, and no order is ever placed or paid.

- **Grosir pricing in the bag.** Every product has retail and grosir tiers at 6 pieces and at 1 lusin or 1 kodi; colours and sizes of one product count together, and the bag reprices each line and offers an "add N more" button when the next tier is close
- **Sellers in every view.** A directory and a shop page for each of the eight sellers, the seller named on every card, product and bag group, and a filterable grid on each shop page
- **Filters that live in the URL.** Category, type, seller, size, colour family, price band and kodi tier are kept in the query string, with chips, sort by lowest grosir price and a full-height sheet on iPad and phones; on search results the facet counts follow the matching pieces
- **A grosir page with a calculator.** How the tiers work, a calculator that shows the price per piece, the tier, the total and the saving for any quantity, and the full price list by category
- **Indonesian checkout.** JNE REG, JNE YES, J&T Express, SiCepat REG, AnterAja and Jakarta-only GoSend Same Day priced by weight from Sragen for 33 cities, then QRIS, BCA, Mandiri, BNI or BRI virtual account, GoPay, OVO, DANA or ShopeePay, card with Luhn and expiry checks, or COD on Java up to Rp 1.000.000
- **Payment, confirmation and tracking.** A page per method with a generated QR code, virtual account steps per bank, an e-wallet push step or a 3-D Secure style code, each with a live countdown, an expired state and a demo-labelled simulate button; the confirmation states that nothing was ordered or paid, and tracking shows an eight-step timeline
- **Raya Member.** A sign-up form with inline validation and password strength that unlocks the members-only RAYABARU voucher, beside ONGKIRHEMAT and GROSIR25 with their own spend rules

## How it works

### One catalogue, embedded

Products and sellers live in TypeScript data files. Every page embeds a compact catalogue JSON, and the bag stores only SKU, colour, size, quantity and the voucher code, so names, prices, grosir tiers and weights always come from the catalogue and can never go stale.

### Pricing by product total

Grosir pricing adds up every line of the same product across colours and sizes before it picks a tier, so twelve hijab in three colours earn the lusin price. The product page, bag drawer, bag, checkout and calculator all call the same pricing function.

### Shared shipping rules

Zones, couriers, per-kilogram rates, billable weight and delivery days sit in one shipping module used by the product page, bag, checkout, help page, tracking and llms.txt. The module also knows the warehouse hours: work starts Monday to Saturday from 08.00 with a 15.00 cut-off, and GoSend Same Day only takes orders paid before 12.00, so arrival dates at checkout and the steps on the tracking page agree.

### Static pages, live state

Astro renders all 69 pages at build time. Small TypeScript modules add filters, the bag drawer, the size finder, vouchers, checkout, payment countdowns and tracking, and keep the bag, the wishlist, the member profile and the last order in localStorage.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths, runs accessibility checks and captures 27 page states, including the filled bag, the empty bag, checkout, each payment method, the confirmation, tracking and the sign-up form with errors.

## Engineering insights

The store is built so that a shopper, a reseller, a search engine and an AI assistant read the same prices and policies.

- **Prices from one place.** The bag never stores a price; tiers, voucher discounts, shipping and totals are computed from the embedded catalogue and the shared policy values
- **State across tabs.** Pages listen for storage events, so a quantity changed in one tab updates the bag count, the drawer and the checkout open in another
- **A timeline that keeps working hours.** Tracking steps start from the payment time inside warehouse hours, with courier collection at 17.00 and Sunday skipped, so an order paid at night is packed the next working morning
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph built on an OnlineStore with every seller as a member Organization and a WebSite with a SearchAction, adding CollectionPage, ItemList, Product with Offer, UnitPriceSpecification for grosir tiers, OfferShippingDetails, MerchantReturnPolicy, AggregateRating and Review, Article, AboutPage and FAQPage where they apply; the sitemap leaves out the bag, checkout and account pages, robots.txt names the search and AI crawlers, llms.txt states shipping, returns, grosir tiers, vouchers, payment and hours with a link to every product, seller and article, and llms-full.txt carries the full page text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A bright marketplace look in stacked rounded blocks, where emerald, saffron and plum carry the brand and product photos lead.

- **Colour.** Emerald for actions, the hero and links, deep emerald ink for headings and the footer, saffron for highlights and the bag count, plum for the new arrivals strip and the journal, soft tints for tier panels, vouchers and timers and a sale red for discounts and errors, with text pairs checked for AA contrast
- **Typography.** Fraunces for display and Figtree for interface and body, self-hosted through Fontsource on a fluid clamp() scale
- **Layouts per device.** On a laptop the shop filters are a sidebar beside a four-column grid; on an iPad they open as a full-height sheet over a three-column grid; on a phone navigation moves to a bottom bar, the product gallery becomes a swipe track with dots and add to bag sticks to the bottom of the screen
- **Components.** A slide-over bag drawer with grosir progress, a size guide dialog with a bust and hip size finder, accordions, steppers, voucher list, tier tables, seller marks in each seller's tone, 8, 14 and 22 px radii and motion that switches off when the device asks for reduced motion

## Where this fits

Marketplaces, wholesalers and fashion makers who sell to both shoppers and resellers can use the same pattern: tiered prices that update as the bag fills, sellers kept visible inside one checkout, and delivery and payment stated before the order. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [retail](/industries/retail), or [talk to us about your store](/contact).
