---
title: "Hotel prices that already include the tax."
slug: inapura-hotel-booking-platform
project: "Inapura"
summary: "A hotel booking platform concept for Indonesia that shows all-in prices, a dated cancellation timeline on every rate and side-by-side comparison, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt for AI assistants."
client: ""
industry: "Travel and hospitality"
services: [website-development, web-apps]
portfolioGroup: travel-booking
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "lucide-static", "qrcode-generator", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright", "axe-core"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Onest Variable", "Hand-traced SVG map", "lucide-static", "qrcode-generator"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "GitHub Pages", "GitHub Actions", "Playwright", "axe-core"]
designPalette:
  - name: "Ocean teal"
    hex: "#0b4f6c"
    role: "Primary: brand, links, selected states"
  - name: "Deep teal"
    hex: "#052535"
    role: "Footer, toasts, mobile action bar"
  - name: "Coral"
    hex: "#ff6f59"
    role: "Call to action, always with ink text"
  - name: "Sand"
    hex: "#f7f3ee"
    role: "Page background"
  - name: "White"
    hex: "#ffffff"
    role: "Cards and panels"
  - name: "Ink"
    hex: "#0f2129"
    role: "Body text"
  - name: "Refund green"
    hex: "#146c43"
    role: "Free cancellation, all-in confirmations"
  - name: "Sea"
    hex: "#cfe5ee"
    role: "Map water"
results:
  - value: "41"
    label: "Static pages generated: 24 hotels, 8 destination guides, search, compare, booking and help"
    source: "sites/inapura-hotels build output"
  - value: "30"
    label: "Page designs captured from the live build: ten templates, each at laptop, iPad and phone sizes"
    source: "scripts/capture.mjs"
featured: false
order: 350
evidence: ["weaveward-showcase: sites/inapura-hotels/README.md", "weaveward-showcase: sites/inapura-hotels/showcase.json", "weaveward-showcase: sites/inapura-hotels/astro.config.mjs", "weaveward-showcase: sites/inapura-hotels/src/lib/pricing.ts", "weaveward-showcase: sites/inapura-hotels/src/lib/timeline.ts", "weaveward-showcase: sites/inapura-hotels/src/lib/geo.ts", "weaveward-showcase: sites/inapura-hotels/src/lib/store.ts", "weaveward-showcase: sites/inapura-hotels/src/lib/reviews.ts", "weaveward-showcase: sites/inapura-hotels/src/data/hotels.ts", "weaveward-showcase: sites/inapura-hotels/src/data/destinations.ts", "weaveward-showcase: sites/inapura-hotels/src/data/llms.ts", "weaveward-showcase: sites/inapura-hotels/src/scripts/map.ts", "weaveward-showcase: sites/inapura-hotels/src/scripts/search.ts", "weaveward-showcase: sites/inapura-hotels/src/scripts/booking.ts", "weaveward-showcase: sites/inapura-hotels/src/data/photo-credits.json", "weaveward-showcase: packages/seo/src/index.ts", "weaveward-showcase: packages/seo/src/SeoHead.astro", "weaveward-showcase: scripts/qa.mjs", "weaveward-showcase: scripts/capture.mjs"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/inapura-hotels/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/inapura-hotels"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/inapura-hotels/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/inapura-hotels/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/inapura-hotels/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/inapura-hotels/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Search hero with destination autocomplete, a range calendar and guests popover, plus popular destinations, honest deals, why Inapura and a newsletter sign-up."
    jsonLd: ["TravelAgency", "WebSite", "SearchAction", "WebPage", "ItemList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/home-laptop.webp", width: 1200, height: 4164 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/home-tablet.webp", width: 820, height: 6685 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Search results"
    path: "/search/?q=Bali&region=bali&in=2026-12-18&out=2026-12-21&adults=2&rooms=1"
    summary: "Results from the URL with an SVG map whose pins sync with the list, filters with counts, sort, per-night or total pricing, nearby cheaper dates and saved searches."
    jsonLd: ["TravelAgency", "WebSite", "SearchResultsPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/search-laptop.webp", width: 1200, height: 3983 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/search-tablet.webp", width: 820, height: 4924 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/search-mobile.webp", width: 480, height: 8955 }
  - page: "Hotel"
    path: "/hotels/sayan-terrace-ubud/"
    summary: "Gallery mosaic with lightbox, overview, rooms and rates with cancellation timelines, a price calendar, location map, policies, review insight, FAQ and similar stays."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList", "Hotel", "HotelRoom", "Offer", "UnitPriceSpecification", "AggregateRating", "Review", "FAQPage"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/hotel-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/hotel-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/hotel-mobile.webp", width: 480, height: 11077 }
  - page: "Compare"
    path: "/compare/"
    summary: "Side-by-side table of up to three hotels or rooms with all-in prices, scores, cancellation, room details and amenities, with a differences-only toggle."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/compare-laptop.webp", width: 1200, height: 2633 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/compare-tablet.webp", width: 820, height: 3502 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/compare-mobile.webp", width: 480, height: 5230 }
  - page: "Booking"
    path: "/booking/?hotel=sayan-terrace-ubud&room=valley-pool-villa&plan=bb-flex&in=2026-12-18&out=2026-12-21&adults=2&rooms=1"
    summary: "Guest details, special requests, arrival time and payment by card, virtual account, QRIS or at the hotel, with a live price breakdown, cancellation summary and validation."
    jsonLd: ["TravelAgency", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/booking-laptop.webp", width: 1200, height: 1933 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/booking-tablet.webp", width: 820, height: 2920 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/booking-mobile.webp", width: 480, height: 5254 }
  - page: "Booking confirmation"
    path: "/booking/confirmation/?id=INP-7KQ2MD"
    summary: "Booking id, an SVG QR code for check-in, payment instructions, price breakdown, cancellation dates, an .ics calendar download and the demo notice."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/confirmation-laptop.webp", width: 1200, height: 1695 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/confirmation-tablet.webp", width: 820, height: 2805 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/confirmation-mobile.webp", width: 480, height: 5591 }
  - page: "My trips"
    path: "/trips/"
    summary: "Bookings from localStorage in upcoming, past and cancelled tabs, with cancellation that shows the exact refund before confirming."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/trips-laptop.webp", width: 1200, height: 1240 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/trips-tablet.webp", width: 820, height: 2073 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/trips-mobile.webp", width: 480, height: 3884 }
  - page: "Destination guides"
    path: "/destinations/"
    summary: "All eight destination guides with photos, taglines and the lowest all-in price in each."
    jsonLd: ["TravelAgency", "WebSite", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/destinations-laptop.webp", width: 1200, height: 2112 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/destinations-tablet.webp", width: 820, height: 3176 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/destinations-mobile.webp", width: 480, height: 6921 }
  - page: "Destination guide"
    path: "/destinations/bali/"
    summary: "Guide with top-rated hotels, areas compared, a month-by-month best time to visit, getting there, local tips and an FAQ."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList", "TouristDestination", "ItemList", "FAQPage"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/destination-laptop.webp", width: 1200, height: 5156 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/destination-tablet.webp", width: 820, height: 8295 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/destination-mobile.webp", width: 480, height: 11077 }
  - page: "Help centre"
    path: "/help/"
    summary: "Searchable help centre FAQ on prices, payment, cancellation, check-in, reviews and this demo, with contact options."
    jsonLd: ["TravelAgency", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/inapura-hotel-booking-platform/pages/help-laptop.webp", width: 1200, height: 3253 }
    tablet: { src: "/work/inapura-hotel-booking-platform/pages/help-tablet.webp", width: 820, height: 4649 }
    mobile: { src: "/work/inapura-hotel-booking-platform/pages/help-mobile.webp", width: 480, height: 7547 }
galleryLayout: landscape
cover: "/work/inapura-hotel-booking-platform/interface-preview.png"
coverAlt: "Inapura on a laptop, an iPad and a phone: the home page with the headline Stay well in Indonesia. Pay exactly what you see. over a photo of Padar Island, a receipt card showing a room rate, 21 percent tax and service and the all-in total, and the search bar for destination, dates and guests."
coverCaption: "Captured from the live demo · Fictional hotels, prices and reviews."
sharingImage: "/work/inapura-hotel-booking-platform/interface-preview.png"
---

## The challenge

Hotel booking sites in Indonesia often show a room rate without tax and service until the last step, hide the date when free cancellation ends, and push travellers with countdown clocks and "only 2 left" banners. Travellers compare tabs by hand and learn the real price at checkout.

A booking platform that earns trust has to show the price a guest will pay from the first search, explain every cancellation in dates rather than phrases, make comparison easy, and work as well on a phone in a taxi as on a laptop at a desk. It also has to be easy for search engines and AI assistants to read, because many trips now start with a question.

## What we built

Inapura is a concept hotel booking platform for 24 fictional stays in Bali, Jakarta, Yogyakarta, Bandung, Labuan Bajo, Lombok, Surabaya and Malang. The places and landmarks are real; the brand, hotels, prices and reviews are invented, and nothing can be booked or paid.

- **All-in prices everywhere.** Every price includes the room rate plus 21 percent tax and service, with a per-night or total-stay switch that is remembered on the device, from the first result card to the booking summary
- **A cancellation timeline on every rate.** Free until a date, then a partial charge, then no refund, in the hotel's own time zone, recalculated for the dates the traveller picks
- **Search with a map that syncs.** Results read their filters from the URL, show live counts on every option and a price histogram, and sit beside a hand-drawn SVG map whose price pins cluster and highlight the matching card
- **Cheaper dates and honest scarcity.** A 28-day price calendar on every hotel and a nearby-dates strip on results; "rooms left" appears only when the inventory data says so, and there are no countdowns
- **Compare up to three.** Hotels or single rooms side by side, with a toggle that shows only the differences
- **Booking and My trips.** Guest details with an error summary, card, virtual account, QRIS or pay at the hotel, a confirmation with a QR code and a calendar file, and a trips page that shows the refund before a cancellation is confirmed
- **Destination guides.** Eight guides with areas, the best months to visit, getting there and an FAQ, linked to their top-rated hotels

## How it works

### One pricing module

Nightly rates, weekend and holiday variation, rate plans and cancellation stages live in one TypeScript module that both the static pages and the browser use, so the price on a card is the price at booking.

### Static pages, live state

Astro renders every hotel, guide and help page at build time. Small TypeScript modules add search, the map, the gallery and the booking form, and keep the compare list, saved searches, recently viewed hotels and demo bookings in localStorage.

### Structured data per page

Each page adds its own schema.org graph to the site-wide TravelAgency and WebSite nodes: a SearchResultsPage with an ItemList of hotels, a Hotel with HotelRoom offers, a per-night UnitPriceSpecification and reviews, a TouristDestination for each guide, and an FAQPage wherever questions are answered.

### Checked at three sizes

A QA script serves the build like GitHub Pages and opens every page template at 1440, 820 and 390 pixels wide, failing on sideways scrolling, console errors, missing JSON-LD types, serious accessibility issues from axe-core and missing titles, descriptions or canonical URLs.

## Engineering insights

The platform is built so that a guest, a search engine and an AI assistant all read the same facts.

- **One price, computed once.** Tax and service are applied in the pricing module, never in a template, so the result card, the hotel page, the comparison and the booking breakdown cannot disagree
- **Dates, not phrases.** Cancellation stages are stored as offsets from check-in and rendered as dates in WIB or WITA, and stages already in the past are dropped for the chosen stay
- **A map without tiles.** Coastlines from Java to western Flores were traced from coordinates and smoothed with Catmull-Rom curves; one projection serves every zoom level, so pins, labels and roads always line up, and the page makes no third-party map requests
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph; the sitemap leaves out booking and trips pages, robots.txt names the search and AI crawlers, llms.txt summarises pricing, cancellation and payment facts with a link to every hotel and guide, and llms-full.txt carries their full text, generated from the same data as the pages
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A calm travel brand that puts the price and the policy first, with room for photography.

- **Colour.** Ocean teal for the brand, links and selected states, coral for calls to action with dark text, sand as the page background, white cards and a dedicated refund green for free cancellation and all-in confirmations
- **Typography.** Onest Variable, self-hosted, with fluid sizes from clamp(), tabular figures for prices and a clear hierarchy from the hero headline to the small print of a rate
- **Layouts per device.** On a laptop, results sit beside the map with filters on the left; on an iPad the search bar collapses into a summary and filters and the map open from a floating bar; on a phone each hotel becomes a full-width card with a sticky booking action
- **Components.** A two-month range calendar, a guests popover, rate rows with timelines, a receipt-style price card, chips, a lightbox and toasts, each with hover, focus and pressed states, a 4 px spacing scale and motion between 150 and 400 ms that stops when the device asks for reduced motion

## Where this fits

Hotels, villa operators and travel agencies can use the same pattern: prices that already include tax, policies stated in dates, and pages that search engines and AI assistants can read. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, or [talk to us about your booking site](/contact).
