---
title: "Tour prices with the park fees already inside."
slug: jelajah-trips-tours-marketplace
project: "Jelajah Trips"
summary: "A tours and activities marketplace concept for Indonesia with per-person prices that include every fee, a pickup checker, seats left per departure and a trip planner that warns about clashes, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Travel and tourism"
services: [website-development, web-apps]
portfolioGroup: travel-booking
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "astro:assets", "Fontsource", "Lucide", "qrcode-generator", "localStorage", "Schema.org JSON-LD", "llms.txt", "@astrojs/sitemap", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with custom properties", "Bricolage Grotesque", "Inter", "Lucide icons as inline SVG", "qrcode-generator"]
  backend: []
  data: ["TypeScript data modules", "Deterministic departure generator", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "astro:assets AVIF and WebP", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Jungle"
    hex: "#123d2e"
    role: "Brand, headers, buttons and dark bands"
  - name: "Sunrise"
    hex: "#f26b1d"
    role: "Stickers, route lines and calls to action"
  - name: "Sand"
    hex: "#f5efe4"
    role: "Page background"
  - name: "Sky"
    hex: "#cfe8f5"
    role: "Small accents: stickers, meeting point and notices"
  - name: "Ink"
    hex: "#14201b"
    role: "Body text"
  - name: "Muted"
    hex: "#4e5a53"
    role: "Secondary text, 6.3:1 on sand"
  - name: "Sunrise ink"
    hex: "#a8430b"
    role: "Eyebrows and icons on light backgrounds"
results:
  - value: "47"
    label: "Static pages generated: 20 trips, 9 destination guides, 9 operator profiles, planner, checkout and help"
    source: "sites/jelajah-trips build output"
  - value: "20"
    label: "Experiences in the catalogue, run by nine fictional local operators"
    source: "sites/jelajah-trips/src/data/experiences.ts"
featured: false
order: 360
evidence: ["weaveward-showcase: sites/jelajah-trips/README.md", "weaveward-showcase: sites/jelajah-trips/showcase.json", "weaveward-showcase: sites/jelajah-trips/package.json", "weaveward-showcase: sites/jelajah-trips/astro.config.mjs", "weaveward-showcase: sites/jelajah-trips/src/lib/availability.ts", "weaveward-showcase: sites/jelajah-trips/src/lib/planner.ts", "weaveward-showcase: sites/jelajah-trips/src/lib/catalog.ts", "weaveward-showcase: sites/jelajah-trips/src/data/experiences.ts", "weaveward-showcase: sites/jelajah-trips/src/data/site.ts", "weaveward-showcase: sites/jelajah-trips/src/scripts/booking.ts", "weaveward-showcase: sites/jelajah-trips/src/pages/index.astro", "weaveward-showcase: sites/jelajah-trips/src/pages/robots.txt.ts", "weaveward-showcase: sites/jelajah-trips/src/styles/global.css", "weaveward-showcase: packages/seo/src/index.ts"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/jelajah-trips/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/jelajah-trips"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/jelajah-trips/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/jelajah-trips/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/jelajah-trips/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/jelajah-trips/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Immersive Padar hero with destination, date and travellers search, categories, a route map of nine destinations, trips of the season, a Bromo timeline and why Jelajah."
    jsonLd: ["TravelAgency", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Destinations"
    path: "/destinations/"
    summary: "Every destination on an Indonesia route map and as cards with trip counts, starting prices and an in-season sticker."
    jsonLd: ["TravelAgency", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/destinations-laptop.webp", width: 1200, height: 2793 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/destinations-tablet.webp", width: 820, height: 4601 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/destinations-mobile.webp", width: 480, height: 8226 }
  - page: "Destination guide"
    path: "/destinations/labuan-bajo/"
    summary: "A destination guide with quick facts, a month-by-month best season bar, getting there, top experiences, local operators and an FAQ."
    jsonLd: ["TravelAgency", "WebPage", "BreadcrumbList", "TouristDestination", "TouristAttraction", "ItemList", "FAQPage"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/destination-laptop.webp", width: 1200, height: 4209 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/destination-tablet.webp", width: 820, height: 6399 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/destination-mobile.webp", width: 480, height: 9878 }
  - page: "Experiences"
    path: "/experiences/"
    summary: "All trips with search, sort and filters for date and seats, destination, category, duration, price, rating, language, group type, free cancellation and pickup, in a sheet on mobile."
    jsonLd: ["TravelAgency", "CollectionPage", "SearchResultsPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/experiences-laptop.webp", width: 1200, height: 4241 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/experiences-tablet.webp", width: 820, height: 7179 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/experiences-mobile.webp", width: 480, height: 11077 }
  - page: "Experience detail"
    path: "/experiences/komodo-padar-speedboat-day/"
    summary: "Gallery, itinerary timeline with route map, included and excluded, pickup checker, availability calendar with time slots and per-date prices, participants, add-ons, cancellation timeline, reviews, FAQ and a sticky Book bar on mobile."
    jsonLd: ["TravelAgency", "ItemPage", "BreadcrumbList", "TouristTrip", "Product", "Offer", "TouristAttraction", "AggregateRating", "Review", "FAQPage"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/experience-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/experience-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/experience-mobile.webp", width: 480, height: 11077 }
  - page: "Operator profile"
    path: "/operators/tengger-trails/"
    summary: "A local operator's story, numbers, working standards and the trips they run."
    jsonLd: ["TravelAgency", "AboutPage", "BreadcrumbList", "LocalBusiness", "AggregateRating", "ItemList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/operator-laptop.webp", width: 1200, height: 2161 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/operator-tablet.webp", width: 820, height: 3298 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/operator-mobile.webp", width: 480, height: 5703 }
  - page: "Operators"
    path: "/operators/"
    summary: "All nine local operators with where they are based, their first standard and how many trips they run."
    jsonLd: ["TravelAgency", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/operators-laptop.webp", width: 1200, height: 1838 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/operators-tablet.webp", width: 820, height: 3468 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/operators-mobile.webp", width: 480, height: 6384 }
  - page: "Trip planner"
    path: "/planner/"
    summary: "Saved trips arranged day by day on hour strips, with overlap, travel-time, seats and short-night warnings, a group total and .ics export."
    jsonLd: ["TravelAgency", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/planner-laptop.webp", width: 1200, height: 2632 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/planner-tablet.webp", width: 820, height: 4362 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/planner-mobile.webp", width: 480, height: 7241 }
  - page: "Saved trips"
    path: "/wishlist/"
    summary: "Trips saved on this device with next open dates, seats left and prices, and a hand-off to the planner."
    jsonLd: ["TravelAgency", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/wishlist-laptop.webp", width: 1200, height: 1491 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/wishlist-tablet.webp", width: 820, height: 2503 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/wishlist-mobile.webp", width: 480, height: 4590 }
  - page: "Checkout"
    path: "/checkout/"
    summary: "Lead traveller, traveller names, pickup hotel, requests and payment by card, virtual account, QRIS or e-wallet, with inline validation and an error summary."
    jsonLd: ["TravelAgency", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/checkout-laptop.webp", width: 1200, height: 2502 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/checkout-tablet.webp", width: 820, height: 4199 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/checkout-mobile.webp", width: 480, height: 6656 }
  - page: "Confirmation"
    path: "/checkout/confirmation/"
    summary: "The voucher with an SVG QR code, meeting and pickup details, payment status, what to bring, cancellation deadline, calendar export and the demo notice."
    jsonLd: ["TravelAgency", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/confirmation-laptop.webp", width: 1200, height: 2017 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/confirmation-tablet.webp", width: 820, height: 3099 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/confirmation-mobile.webp", width: 480, height: 5802 }
  - page: "Help and FAQ"
    path: "/help/"
    summary: "Grouped answers on prices, pickup, cancellation, payment and the day itself, with contact details."
    jsonLd: ["TravelAgency", "FAQPage", "BreadcrumbList"]
    laptop: { src: "/work/jelajah-trips-tours-marketplace/pages/help-laptop.webp", width: 1200, height: 2644 }
    tablet: { src: "/work/jelajah-trips-tours-marketplace/pages/help-tablet.webp", width: 820, height: 4126 }
    mobile: { src: "/work/jelajah-trips-tours-marketplace/pages/help-mobile.webp", width: 480, height: 5996 }
galleryLayout: landscape
cover: "/work/jelajah-trips-tours-marketplace/interface-preview.png"
coverAlt: "Jelajah Trips on a laptop, an iPad and a phone: the home page with the headline Go further than the viewpoint. over a photo of a traveller looking across Padar bay, stickers for the sunrise time and a small group of twelve, and a search bar for where, when and travellers."
coverCaption: "Captured from the live demo · Fictional operators, trips and prices."
sharingImage: "/work/jelajah-trips-tours-marketplace/interface-preview.png"
---

## The challenge

Travellers booking tours in Indonesia on the big booking sites often see a low headline price, then meet a service fee, tax and park tickets at checkout or on the day. What is included hides in a long description, pickup is promised "from most hotels", and "only 2 left" banners push people to decide before they know what they are buying.

A good tours marketplace has to show the per-person price a traveller will really pay, say plainly what is and is not included, confirm pickup for a specific hotel, show real seats per departure, and help people fit several trips across islands into one holiday without double booking a morning or missing a ferry.

## What we built

Jelajah Trips is a concept marketplace for 20 fictional experiences run by nine fictional local operators in nine destinations, from Komodo and Bromo to Raja Ampat and a Jakarta food walk. The places are real; the brand, operators, people, prices and reviews are invented, and nothing can be booked or paid.

- **Fees already in the price.** Every price is per person and includes the operator, government tax, park and entrance tickets and the service fee, and the checkout total adds only participants, chosen add-ons and any pickup fee
- **Included and not included, side by side.** Every trip carries its own included and excluded lists, shown as two columns on the trip page
- **A pickup checker.** Type a hotel or area and the trip answers with the pickup time and fee, or says it does not pick up there and points to the meeting point
- **Seats per date, from data.** A calendar shows seats left per time slot and the price for each date, with weekend, high season and year-end peaks marked
- **A planner that warns.** Saved trips are laid out in days on hour strips, with warnings for overlaps, travel time between islands, sold-out or closed departures and short nights, a group total and an .ics export
- **Honest trip pages.** An itinerary timeline with a schematic route map, difficulty with a reason, accessibility notes, what to bring and a cancellation timeline for the chosen departure
- **Checkout to voucher.** Card with Luhn and expiry checks, bank virtual account, QRIS or e-wallet, an error summary, a final seats check and a voucher with an SVG QR code

## How it works

### One departure list

Seats and per-date prices come from one TypeScript module that runs at build time and in the browser. A stable hash of the trip, date and slot fills each departure, so the listing, calendar, planner and checkout always agree.

### Pickup matched to hotels

Each trip lists pickup areas with a time, a fee per booking and named hotels. The checker matches the typed text to an area or hotel and can set that pickup for the booking in one click.

### Planner on one clock

Trips are placed in their own time zone, WIB, WITA or WIT, and compared on one absolute clock. Travel time is estimated from distance: a short transfer, road at about 30 km/h plus a ferry between islands, or a flight with transfers.

### Static pages, local state

Astro renders every trip, destination, operator and help page at build time. Saved trips, the plan, the booking draft and the last booking stay in localStorage on the device.

## Engineering insights

The marketplace is built so the price, the seats and the schedule a traveller sees are the ones the checkout uses.

- **Nothing added at checkout.** The booking breakdown lists participants at the date's prices, add-ons per person or per booking and the pickup fee for the chosen area, and nothing else
- **Scarcity only from data.** Seats left come from the departure list, a slot with three seats or fewer is marked as few, and there are no countdowns
- **Conflicts explained in words.** The planner names the trip a booking overlaps and when it ends, how many hours the journey takes against the gap available, and when a group is larger than the seats left
- **Auto-arrange along a route.** Saved trips can be placed west to east through the archipelago, skipping closed or full departures and leaving time to travel
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with TravelAgency and WebSite, adding TouristTrip and Product with per-person Offer prices, TouristDestination, TouristAttraction, LocalBusiness, AggregateRating, Review and FAQPage where they apply; the sitemap leaves out the planner, saved trips and checkout, robots.txt disallows them and names search and AI crawlers such as Googlebot, GPTBot, ClaudeBot and PerplexityBot, llms.txt summarises prices, cancellation, availability and payment with a link to every destination, trip and operator, and llms-full.txt carries their full text from the same data files
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a real build changes one setting and the same markup becomes indexable

## Design system

An outdoor brand that feels like a field guide, with the price and the plan always in view.

- **Colour.** Jungle green for the brand and dark bands, sunrise orange for stickers, route lines and calls to action, sand as the page background, sky for small notices, and a darker sunrise ink for small orange text at 5.3:1 on sand
- **Typography.** Bricolage Grotesque for display and Inter for body text, self-hosted with Fontsource, with a fluid clamp() scale
- **Layouts per device.** On a laptop the trip filters sit in a sticky side panel; on an iPad and a phone they open in a dialog sheet, and each trip page gains a sticky Book bar with the date, party and price
- **Components.** Sticker badges, dashed route lines, arch and leaf image masks, itinerary timelines, a seats calendar and price receipts, on a 4 and 8 px spacing scale with radii from 8 to 32 px, Lucide icons and motion between 150 and 400 ms whose reveal-on-scroll is skipped when reduced motion is requested

## Where this fits

Tour operators, activity marketplaces, dive centres and travel agencies can use the same pattern: prices that already include every fee, pickup confirmed for a hotel, seats that come from real data and a planner that catches clashes. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, or [talk to us about your tours site](/contact).
