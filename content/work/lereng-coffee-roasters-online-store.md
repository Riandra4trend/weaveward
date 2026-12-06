---
title: "A coffee store that tells you which bag to buy."
slug: lereng-coffee-roasters-online-store
project: "Lereng Coffee Roasters"
summary: "An online store concept for a specialty coffee roaster that sells beans, drip bags, gear and subscriptions, matches people to a coffee with a quiz and teaches brewing with a ratio calculator, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Food and beverage"
industrySlug: food-beverage
services: [website-development, web-apps]
portfolioGroup: e-commerce
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "astro:assets", "Fontsource", "localStorage", "@astrojs/sitemap", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Fraunces Variable", "DM Sans Variable", "Inline SVG packaging, map and contour lines", "astro:assets (AVIF and WebP)"]
  backend: []
  data: ["TypeScript data modules", "Shared pricing module", "localStorage", "sessionStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright"]
designPalette:
  - name: "Cream"
    hex: "#f4ecdf"
    role: "Page background"
  - name: "Roasted brown"
    hex: "#2a1a12"
    role: "Text, dark sections and primary buttons"
  - name: "Terracotta"
    hex: "#c2552d"
    role: "Accent, contour lines, map pins and profile bars"
  - name: "Terracotta ink"
    hex: "#a8431f"
    role: "Call to action buttons and accent text"
  - name: "Leaf green"
    hex: "#3f6b4c"
    role: "Quiz entry, success states and subscription"
  - name: "Honey"
    hex: "#e0a345"
    role: "Highlights on dark sections and badges"
  - name: "Paper"
    hex: "#fbf7f0"
    role: "Cards and panels"
results:
  - value: "37"
    label: "Static pages generated: 16 coffees, 7 gear items, 3 brew guides, quiz, subscription, origins, cafe, FAQ, bag and checkout"
    source: "sites/lereng-coffee build output"
  - value: "23"
    label: "Products in the catalogue: 14 whole bean coffees, 2 drip bag boxes and 7 brewing gear items"
    source: "sites/lereng-coffee/src/data/coffees.ts and gear.ts"
  - value: "48"
    label: "Page designs captured from the live build: sixteen templates, each at laptop, iPad and phone sizes"
    source: "sites/lereng-coffee/showcase.json"
featured: false
order: 310
evidence: ["weaveward-showcase: sites/lereng-coffee/README.md", "weaveward-showcase: sites/lereng-coffee/showcase.json", "weaveward-showcase: sites/lereng-coffee/package.json", "weaveward-showcase: sites/lereng-coffee/astro.config.mjs", "weaveward-showcase: sites/lereng-coffee/src/lib/pricing.ts", "weaveward-showcase: sites/lereng-coffee/src/lib/contour.ts", "weaveward-showcase: sites/lereng-coffee/src/data/coffees.ts", "weaveward-showcase: sites/lereng-coffee/src/data/gear.ts", "weaveward-showcase: sites/lereng-coffee/src/data/origins.ts", "weaveward-showcase: sites/lereng-coffee/src/scripts/cart.ts", "weaveward-showcase: sites/lereng-coffee/src/pages/quiz.astro", "weaveward-showcase: sites/lereng-coffee/src/pages/brew/[slug].astro", "weaveward-showcase: sites/lereng-coffee/src/pages/origins.astro", "weaveward-showcase: sites/lereng-coffee/src/pages/robots.txt.ts", "weaveward-showcase: sites/lereng-coffee/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/lereng-coffee/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/lereng-coffee"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/lereng-coffee/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/lereng-coffee/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/lereng-coffee/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/lereng-coffee/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Arched pour-over hero on contour lines, origin ticker, December's roast with profile bars, bestsellers, shop by origin, cherry to cup story, subscription pitch, brew guides, roastery cafe and newsletter signup"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Shop"
    path: "/shop/"
    summary: "All 16 coffees and 7 gear items with search, sort and filters for origin, process, roast level, flavour family and product type, a bottom sheet on touch layouts and a designed empty state"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/shop-laptop.webp", width: 1200, height: 4930 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/shop-tablet.webp", width: 820, height: 8460 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/shop-mobile.webp", width: 480, height: 11077 }
  - page: "Coffee detail"
    path: "/coffee/flores-bajawa-natural/"
    summary: "Illustrated bag gallery, tasting notes, size and grind selectors that change the price, flavour profile bars, roast scale, producer story, recommended recipe, reviews and a sticky add to bag bar on touch layouts"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "ItemPage", "Product", "Offer", "AggregateRating", "Review", "PropertyValue", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/coffee-laptop.webp", width: 1200, height: 4847 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/coffee-tablet.webp", width: 820, height: 7687 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/coffee-mobile.webp", width: 480, height: 11036 }
  - page: "Gear detail"
    path: "/gear/steel-burr-hand-grinder/"
    summary: "Brewing gear page with photo, specifications, box contents, linked brew guides, reviews, pairing coffees and quantity add to bag"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "ItemPage", "Product", "Offer", "AggregateRating", "Review", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/gear-laptop.webp", width: 1200, height: 3739 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/gear-tablet.webp", width: 820, height: 5747 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/gear-mobile.webp", width: 480, height: 9961 }
  - page: "Find your coffee quiz"
    path: "/quiz/"
    summary: "Three step quiz on brew method, flavour preferences and milk that scores every coffee and returns a match with reasons, the right grind, add to bag and two alternatives"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/quiz-laptop.webp", width: 1200, height: 1591 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/quiz-tablet.webp", width: 820, height: 2185 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/quiz-mobile.webp", width: 480, height: 3343 }
  - page: "Subscription builder"
    path: "/subscribe/"
    summary: "Builder for coffee or roaster's choice, bag size, grind and frequency with a live summary of price per delivery, savings per delivery and per year, and the first roast date"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "Product", "Offer", "FAQPage", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/subscribe-laptop.webp", width: 1200, height: 3133 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/subscribe-tablet.webp", width: 820, height: 4815 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/subscribe-mobile.webp", width: 480, height: 8245 }
  - page: "Brew guides"
    path: "/brew/"
    summary: "Index of the V60, French press and tubruk guides with ratios, brewing habits and a cheat sheet table"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-laptop.webp", width: 1200, height: 3335 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-tablet.webp", width: 820, height: 6006 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-mobile.webp", width: 480, height: 7296 }
  - page: "V60 guide"
    path: "/brew/v60/"
    summary: "V60 recipe with a ratio calculator that rescales every step, a step timer with progress ring and announcements, tools, tips and matching coffees and gear"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "HowTo", "HowToStep", "HowToTool", "HowToSupply", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-v60-laptop.webp", width: 1200, height: 4892 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-v60-tablet.webp", width: 820, height: 7074 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-v60-mobile.webp", width: 480, height: 11077 }
  - page: "French press guide"
    path: "/brew/french-press/"
    summary: "French press recipe with the same ratio calculator and step timer, tuned for a four minute steep and settle"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "HowTo", "HowToStep", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-french-press-laptop.webp", width: 1200, height: 4915 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-french-press-tablet.webp", width: 820, height: 7101 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-french-press-mobile.webp", width: 480, height: 11077 }
  - page: "Kopi tubruk guide"
    path: "/brew/tubruk/"
    summary: "Kopi tubruk recipe with ratio calculator, step timer and coffees that suit fine grounds in the glass"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "HowTo", "HowToStep", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-tubruk-laptop.webp", width: 1200, height: 4702 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-tubruk-tablet.webp", width: 820, height: 6864 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/brew-tubruk-mobile.webp", width: 480, height: 11015 }
  - page: "Origins map"
    path: "/origins/"
    summary: "Hand drawn SVG map of Indonesia with seven tappable origin pins and routes to the Bandung roastery, synced to keyboard tabs with region details and coffees"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "ItemList", "Place", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/origins-laptop.webp", width: 1200, height: 2268 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/origins-tablet.webp", width: 820, height: 3392 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/origins-mobile.webp", width: 480, height: 4388 }
  - page: "Roastery cafe"
    path: "/cafe/"
    summary: "Roastery cafe with opening hours and a live open now badge, menu highlights with prices, photo strip, visiting tips and an illustrated location map"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "AboutPage", "Menu", "MenuSection", "MenuItem", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/cafe-laptop.webp", width: 1200, height: 3523 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/cafe-tablet.webp", width: 820, height: 6718 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/cafe-mobile.webp", width: 480, height: 8663 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Grouped accordions on shipping, payment, freshness, subscriptions and returns with topic navigation and contact details"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "FAQPage", "Question", "Answer", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/faq-laptop.webp", width: 1200, height: 2357 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/faq-tablet.webp", width: 820, height: 3378 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/faq-mobile.webp", width: 480, height: 5163 }
  - page: "Bag"
    path: "/cart/"
    summary: "Bag with quantity steppers, remove with undo, subscription lines, a free shipping progress bar, skeleton loading and an empty state with suggestions; noindex"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/cart-laptop.webp", width: 1200, height: 1520 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/cart-tablet.webp", width: 820, height: 2730 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/cart-mobile.webp", width: 480, height: 4046 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Checkout with validated contact and address fields, an error summary, JNE, SiCepat and Bandung-only GoSend couriers, and QRIS, virtual account and e-wallet payment; noindex"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/checkout-laptop.webp", width: 1200, height: 2355 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/checkout-tablet.webp", width: 820, height: 3944 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/checkout-mobile.webp", width: 480, height: 5820 }
  - page: "Order confirmation"
    path: "/checkout/confirmation/"
    summary: "Confirmation with order number, timeline, sample payment instructions, summary and address, stating plainly that nothing was ordered or paid; noindex"
    jsonLd: ["Organization", "CafeOrCoffeeShop", "WebSite", "SearchAction", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lereng-coffee-roasters-online-store/pages/confirmation-laptop.webp", width: 1200, height: 1835 }
    tablet: { src: "/work/lereng-coffee-roasters-online-store/pages/confirmation-tablet.webp", width: 820, height: 2525 }
    mobile: { src: "/work/lereng-coffee-roasters-online-store/pages/confirmation-mobile.webp", width: 480, height: 4548 }
galleryLayout: landscape
cover: "/work/lereng-coffee-roasters-online-store/interface-preview.png"
coverAlt: "Lereng Coffee Roasters on a laptop, an iPad and a phone: the home page with the headline Coffee from the high slopes of Indonesia over topographic contour lines, an arched photo of a pour-over being brewed and a card for December's roast, Flores Bajawa Natural."
coverCaption: "Captured from the live demo · Fictional brand, coffees and prices."
sharingImage: "/work/lereng-coffee-roasters-online-store/interface-preview.png"
---

## The challenge

Specialty coffee in Indonesia has never been more varied, but most small roasters sell through marketplaces and chat, where every bag looks the same and a newcomer cannot tell a washed Kerinci from a wet-hulled Gayo. Grind options, bag sizes and subscriptions are often handled by hand, and prices change from one message to the next.

A good roaster store has to help people choose, price every size and grind clearly, make a subscription easy to set up and understand, and teach people to brew what they bought. It also has to take local couriers and payments, and be readable by search engines and AI assistants, because many people now start by asking which coffee to try.

## What we built

Lereng Coffee Roasters is a concept store for a Bandung roaster buying from seven Indonesian highlands, from Gayo in Aceh to Wamena in Papua, with a roastery cafe. The brand, people, coffees, prices and reviews are fictional, and no order or payment is ever processed.

- **Size and grind that reprice.** Every coffee comes in 200 g, 500 g or 1 kg, whole bean or ground for espresso, V60 or French press, and the price updates with each choice
- **A quiz that explains its pick.** Brew method, up to two flavour families and milk or black score every coffee and return a match with reasons, the right grind and two alternatives
- **A subscription builder.** Roaster's choice or a named coffee, size, grind and every 1, 2 or 4 weeks, with the price per delivery, the saving per delivery and per year and the first roast date
- **Brew guides that do the maths.** V60, French press and kopi tubruk guides with a ratio calculator that rescales every pour and a step timer with a progress ring and screen reader announcements
- **A map of the origins.** A hand-drawn SVG map of Indonesia with seven tappable pins and routes to the roastery, synced to keyboard tabs for each region
- **Packaging drawn in code.** Each coffee bag is an SVG illustration in its origin's colour with contour lines, so all 16 coffees share one look without product shots
- **Local checkout.** JNE, SiCepat and GoSend Instant for Bandung only, QRIS, bank virtual account or e-wallet, with validation and an error summary, and a confirmation that says nothing was ordered

## How it works

### One pricing module

Size factors, grind fees, subscription discounts, couriers and payment options live in one TypeScript module shared by the product pages, the subscription builder, the bag and llms.txt, so the price on a coffee page is the price in the bag.

### Static pages, live tools

Astro renders all 37 pages at build time. Small TypeScript modules add the shop filters, the quiz, the subscription builder, the ratio calculator and timer, and a bag kept in localStorage so it survives reloads and is shared across tabs.

### Structured data per page

Each page adds its own schema.org graph to the site-wide Organization, CafeOrCoffeeShop and WebSite nodes: a Product with offers per size and coffee properties, a HowTo with steps and tools for each brew guide, a Place for each origin and a Menu for the cafe.

### Checked at three sizes

A QA script opens every page template on laptop, iPad and phone widths, and the captures cover sixteen templates, including each brew guide, the filled bag, checkout and the confirmation.

## Engineering insights

The store is built so that a coffee drinker, a search engine and an AI assistant all read the same prices and recipes.

- **Prices from rules, not tables.** A 500 g bag is 2.3 times the 200 g price and 1 kg is 4.2 times, rounded to the nearest thousand rupiah; grinding adds a small fee that scales with bag size, and subscriptions take 15, 12 or 10 percent off by frequency
- **A quiz with visible logic.** Each coffee gets points for roast level against the brew method, three per matching flavour family and a body or acidity adjustment for milk, and the reasons shown come from the same rules
- **Seeded contour lines.** The topographic lines behind sections, on every bag and in the footer come from a seeded generator, so the art is the same on every build and costs no image requests
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with Product, Offer, UnitPriceSpecification, AggregateRating and Review on coffee and gear pages, HowTo on brew guides, Place on origins, Menu on the cafe page, FAQPage and BreadcrumbList; the sitemap leaves out the bag and checkout, robots.txt names the search and AI crawlers and disallows them, llms.txt lists every coffee, gear item and guide with prices, shipping, payment, subscription and hours, and llms-full.txt carries the full catalogue, origins, recipes, menu and FAQ, generated from the same data as the pages
- **Ready for a real launch.** The public demo is noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A warm roastery look built on cream paper and contour lines, because lereng means slope.

- **Colour.** Cream as the page background, roasted brown for text, dark sections and primary buttons, terracotta for contour lines, pins and profile bars with a deeper terracotta for buttons and text at AA contrast, leaf green for the quiz and subscriptions and honey for highlights
- **Typography.** Fraunces Variable with its soft and wonky axes for display and italic accents and DM Sans Variable for body, self-hosted through Fontsource on a fluid clamp() scale from 14 px labels to a 100 px hero
- **Layouts per device.** On a laptop the shop filters sit beside the grid; on an iPad and a phone they open as a bottom sheet with a focus trap, and coffee pages add a sticky add to bag bar on touch layouts
- **Components.** SVG coffee bags, tasting-note chips, profile bars, a roast scale, steppers, accordions and a timer ring, on a 4 px spacing scale with radii from 8 to 36 px and motion from 150 to 400 ms that switches off when the device asks for reduced motion

## Where this fits

Roasters, tea houses, bakeries and other food and drink brands can use the same pattern: product options that price themselves, guidance that helps people choose, and subscriptions explained in rupiah. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work in [food and beverage](/industries/food-beverage), or [talk to us about your store](/contact).
