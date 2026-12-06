---
title: "A skincare store that builds the routine for you."
slug: seri-skin-skincare-store
project: "Seri Skin"
summary: "A clean skincare store concept for humid Indonesian days with a five-question skin quiz, ingredient-based filters and an A to Z glossary, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt for AI assistants."
client: ""
industry: "Beauty and personal care"
industrySlug: retail
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "astro:assets", "SVG", "Fontsource", "localStorage", "sessionStorage", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Instrument Serif", "Outfit Variable", "Inline SVG icon set", "astro:assets AVIF and WebP"]
  backend: []
  data: ["TypeScript data modules", "localStorage", "sessionStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Blush"
    hex: "#f6e3dd"
    role: "Warm surfaces, hero wash, selected states"
  - name: "Sand"
    hex: "#f3ede4"
    role: "Neutral surfaces, footer, empty states"
  - name: "Sage"
    hex: "#9cb59a"
    role: "Accent fills, badges, progress"
  - name: "Sage deep"
    hex: "#4a6548"
    role: "Eyebrows, icons and the focus ring"
  - name: "Ink"
    hex: "#2b2024"
    role: "Text and primary buttons"
  - name: "Muted"
    hex: "#6a5960"
    role: "Secondary text"
  - name: "Cream"
    hex: "#fcf9f5"
    role: "Page background"
  - name: "Rose"
    hex: "#a2465a"
    role: "Errors and savings accents"
results:
  - value: "30"
    label: "Static pages generated: 17 products, 3 journal articles, shop, quiz, glossary, routines, journal, FAQ, bag and checkout"
    source: "sites/seri-skin build output"
  - value: "24"
    label: "Ingredients in the A to Z glossary, each linked to the products that contain it"
    source: "sites/seri-skin/src/data/ingredients.ts"
  - value: "5"
    label: "Routine bundles in the catalogue"
    source: "sites/seri-skin/src/data/routines.ts"
featured: false
order: 330
evidence: ["weaveward-showcase: sites/seri-skin/README.md", "weaveward-showcase: sites/seri-skin/showcase.json", "weaveward-showcase: sites/seri-skin/package.json", "weaveward-showcase: sites/seri-skin/astro.config.mjs", "weaveward-showcase: sites/seri-skin/src/lib/quiz.ts", "weaveward-showcase: sites/seri-skin/src/lib/bag.ts", "weaveward-showcase: sites/seri-skin/src/lib/render.ts", "weaveward-showcase: sites/seri-skin/src/data/site.ts", "weaveward-showcase: sites/seri-skin/src/data/products.ts", "weaveward-showcase: sites/seri-skin/src/data/ingredients.ts", "weaveward-showcase: sites/seri-skin/src/data/routines.ts", "weaveward-showcase: sites/seri-skin/src/data/faq.ts", "weaveward-showcase: sites/seri-skin/src/pages/products/[slug].astro", "weaveward-showcase: sites/seri-skin/src/pages/shop/index.astro", "weaveward-showcase: sites/seri-skin/src/pages/llms.txt.ts", "weaveward-showcase: sites/seri-skin/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/seri-skin/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/seri-skin"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/seri-skin/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/seri-skin/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/seri-skin/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/seri-skin/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Arched hero with a live humidity card, shop by concern, best sellers, the skin quiz pitch, Indonesian-grown ingredient spotlight, routine bundles, journal teaser and newsletter."
    jsonLd: ["HealthAndBeautyBusiness", "Store", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop"
    path: "/shop/"
    summary: "All 17 products with concern, skin type, category and key ingredient filters, search, sort, removable filter chips and a full-width filter sheet on mobile."
    jsonLd: ["CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/shop-laptop.webp", width: 1200, height: 4113 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/shop-tablet.webp", width: 820, height: 5009 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/shop-mobile.webp", width: 480, height: 8651 }
  - page: "Product"
    path: "/products/kunyit-glow-serum/"
    summary: "Gallery, size options, key ingredients, AM or PM steps, skin type fit, texture and fragrance, INCI accordion, reviews filterable by skin type and age, pairings and a sticky add to bag bar on mobile."
    jsonLd: ["ItemPage", "BreadcrumbList", "Product", "Offer", "AggregateRating", "Review"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/product-laptop.webp", width: 1200, height: 4313 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/product-tablet.webp", width: 820, height: 7270 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/product-mobile.webp", width: 480, height: 10338 }
  - page: "Skin quiz"
    path: "/skin-quiz/"
    summary: "Five questions with progress, back and next that end in a personalised AM and PM routine with products in order of use and an add-the-routine-to-bag action."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-laptop.webp", width: 1200, height: 1508 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-tablet.webp", width: 820, height: 2176 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-mobile.webp", width: 480, height: 3739 }
  - page: "Skin quiz result"
    path: "/skin-quiz/"
    summary: "The routine a combination-skin shopper with dullness and breakouts receives: morning and evening steps with reasons and one-tap add to bag."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-result-laptop.webp", width: 1200, height: 2053 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-result-tablet.webp", width: 820, height: 3567 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/skin-quiz-result-mobile.webp", width: 480, height: 5934 }
  - page: "Ingredient glossary"
    path: "/ingredients/"
    summary: "A to Z glossary of 24 ingredients with live search, a grown-in-Indonesia filter, letter jump links and the products that contain each one."
    jsonLd: ["WebPage", "BreadcrumbList", "DefinedTermSet", "DefinedTerm"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/ingredients-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/ingredients-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/ingredients-mobile.webp", width: 480, height: 11077 }
  - page: "Routine bundles"
    path: "/routines/"
    summary: "Five complete routines with their steps, savings of 15 to 18% and a comparison table."
    jsonLd: ["CollectionPage", "BreadcrumbList", "ItemList", "Product", "Offer"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/routines-laptop.webp", width: 1200, height: 4335 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/routines-tablet.webp", width: 820, height: 6270 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/routines-mobile.webp", width: 480, height: 10967 }
  - page: "Journal"
    path: "/journal/"
    summary: "Lead story and article cards from the formulation and education team."
    jsonLd: ["CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/journal-laptop.webp", width: 1200, height: 2024 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/journal-tablet.webp", width: 820, height: 3077 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/journal-mobile.webp", width: 480, height: 5041 }
  - page: "Journal article"
    path: "/journal/sunscreen-in-humid-weather/"
    summary: "Long-form article with byline, table of contents, tips, mentioned products and further reading."
    jsonLd: ["WebPage", "BreadcrumbList", "Article"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/article-laptop.webp", width: 1200, height: 5068 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/article-tablet.webp", width: 820, height: 5900 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/article-mobile.webp", width: 480, height: 10091 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Grouped accordions on orders, returns, products and the quiz, plus courier rates and payment methods."
    jsonLd: ["WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/faq-laptop.webp", width: 1200, height: 2911 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/faq-tablet.webp", width: 820, height: 3928 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/faq-mobile.webp", width: 480, height: 6518 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with quantity steppers, free-shipping progress, a two-sachet sample picker, bundle savings and an order summary."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/cart-laptop.webp", width: 1200, height: 2449 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/cart-tablet.webp", width: 820, height: 3584 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/cart-mobile.webp", width: 480, height: 5195 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Contact, address, courier and payment steps with inline validation, an error summary and a live order total."
    jsonLd: ["CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/checkout-laptop.webp", width: 1200, height: 2279 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/checkout-tablet.webp", width: 820, height: 3698 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/checkout-mobile.webp", width: 480, height: 6121 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Demo confirmation that says plainly nothing was ordered or charged, with the order summary, delivery details and next steps."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/seri-skin-skincare-store/pages/confirmation-laptop.webp", width: 1200, height: 1825 }
    tablet: { src: "/work/seri-skin-skincare-store/pages/confirmation-tablet.webp", width: 820, height: 2898 }
    mobile: { src: "/work/seri-skin-skincare-store/pages/confirmation-mobile.webp", width: 480, height: 4562 }
galleryLayout: landscape
cover: "/work/seri-skin-skincare-store/interface-preview.png"
coverAlt: "Seri Skin on a laptop, an iPad and a phone: the home page with the headline Skincare that keeps its cool in tropical heat beside an arched photo of a woman applying cream, a round Made in Jakarta for humid days badge and a weather card showing 32°C, 84 percent humidity and UV 11."
coverCaption: "Captured from the live demo · Fictional brand, products and reviews."
sharingImage: "/work/seri-skin-skincare-store/interface-preview.png"
---

## The challenge

Skincare shoppers in Indonesia choose from long shelves of serums and sunscreens, many written for cooler, drier climates, and online stores rarely tell them which products suit their skin, in what order to use them, or what an ingredient on the label actually does. Most people end up buying by trend and guessing the routine.

A store that earns trust has to help shoppers find products by concern and skin type, explain ingredients in plain words, turn a few honest answers into a routine they can keep, and keep its claims cosmetic. It also has to check out with the couriers and payments Indonesians use, and be easy for search engines and AI assistants to read.

## What we built

Seri Skin is a concept clean skincare store with 17 products and 5 routine bundles built around centella, rice water, turmeric and tamanu, formulated for humid days. The brand, people, products, prices and reviews are fictional, nothing can be ordered or paid, and the BPOM line on each product page is a clearly labelled sample number.

- **A five-question skin quiz.** Skin type, up to two concerns, sensitivity, sun and humidity exposure and minutes per routine become an ordered morning and evening routine with a reason for every step, added to the bag in one tap
- **Filters that match how people shop.** Concern, skin type, category and key ingredient, with search, sort, removable chips and the state kept in the URL so a filtered list can be shared
- **Product pages that explain themselves.** Key ingredients and what they do, AM or PM use, skin type fit, texture, fragrance and finish, the full INCI list in an accordion and reviews filterable by skin type and age range
- **An A to Z ingredient glossary.** 24 ingredients with live search, a grown-in-Indonesia filter, letter jump links and the products that contain each one
- **Routine bundles.** Five complete routines that save 15 to 18 percent, with their steps and a comparison table
- **A bag that rewards the routine.** Free-shipping progress from Rp 350.000 or with any bundle, a picker for two free sample sachets and bundle savings shown in the summary
- **Local checkout.** JNE, SiCepat, J&T and GoSend (limited to Jabodetabek), QRIS, virtual accounts and e-wallets, with inline validation, an error summary and a confirmation that says plainly nothing was ordered

## How it works

### Rules for the routine

The quiz logic lives in one TypeScript module shared by the page and its script. It picks a cleanser, toner, serum, moisturiser and sunscreen from the answers, adds a cleansing balm for sunscreen wearers, body sunscreen for long days outdoors and weekly treatments for ten-minute routines, and drops steps when time is short.

### One catalogue, everywhere

Products, ingredients, bundles, articles and FAQs live in typed data modules. Astro renders every page from them at build time and embeds a small catalogue in the page, so the bag, the quiz result and the checkout read the same names and prices.

### Static pages, live bag

Small vanilla TypeScript modules add filters, the quiz, the bag drawer and checkout. The bag is kept in localStorage and the last demo order in sessionStorage, so the store works without a server.

### Structured data per page

Every page adds its own schema.org graph to the site-wide HealthAndBeautyBusiness, Store and WebSite nodes: a Product with Offer, AggregateRating and Review, a DefinedTermSet for the glossary, bundle Products with offers, an Article for each journal story and an FAQPage.

## Engineering insights

The store is built so that a shopper, a search engine and an AI assistant all read the same facts.

- **Advice as code.** The routine is the output of plain rules over five answers, so every recommendation is predictable, testable and comes with its reason, instead of a black box
- **Free shipping computed once.** The threshold is one constant, and one helper decides whether a bag ships free by subtotal or by containing a bundle, so the drawer, the bag page and checkout cannot disagree
- **Cosmetic claims only.** Copy describes how skin looks and feels, the FAQ and llms.txt say the products are not medicines, and the BPOM line is labelled as a sample because the brand is fictional
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph naming types such as HealthAndBeautyBusiness, Store, Product, Offer, AggregateRating, DefinedTermSet, Article and FAQPage; the sitemap leaves out the bag, checkout and confirmation, robots.txt names the search and AI crawlers, llms.txt summarises shipping, returns, couriers and payments with a link to every product, bundle and article, and llms-full.txt carries the full product data, glossary, quiz questions, articles and FAQ, generated from the same data as the pages
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A soft pastel brand that feels calm and clean, with a serif voice and room for product photography.

- **Colour.** Blush and sand surfaces on a cream background, sage for badges and progress, a deeper sage for eyebrows, icons and the focus ring, ink for text and primary buttons and rose for errors and savings, with text tones checked above 4.5:1
- **Typography.** Instrument Serif with italic accents for display and Outfit Variable for body text, both self-hosted through Fontsource, on a clamp-based fluid type scale
- **Layouts per device.** On a laptop the shop shows filters in a sidebar beside a grid of product cards; on an iPad and a phone the filters move into a sheet, the grid drops to three and then two columns, and product pages gain a sticky add to bag bar on the phone
- **Components.** An arched hero, pill buttons, product cards, accordions, quantity steppers, a bag drawer and a quiz with progress, back and next, on a 4 and 8 px spacing scale with 24 to 32 px radii, soft shadows and motion between 150 and 400 ms that stops when the device asks for reduced motion

## Where this fits

Beauty, personal care and wellness brands can use the same pattern: a guided quiz that turns answers into a routine, products explained by ingredient, and pages that search engines and AI assistants can read. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, browse more [retail work](/industries/retail), or [talk to us about your store](/contact).
