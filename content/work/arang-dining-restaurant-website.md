---
title: "Restaurant reservations that follow the house rules."
slug: arang-dining-restaurant-website
project: "Arang Dining Room"
summary: "A restaurant website concept for a charcoal-grill dining room in Jakarta with a filterable menu, table booking against real seating rules, private dining enquiries, events and gift cards, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Food and beverage"
industrySlug: food-beverage
services: [website-development]
portfolioGroup: business-websites
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "@astrojs/sitemap", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright", "axe-core"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Playfair Display", "Jost", "Astro Image (WebP)", "Inline SVG icons, map and film grain"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright", "axe-core"]
designPalette:
  - name: "Charcoal"
    hex: "#121010"
    role: "Page background"
  - name: "Charcoal raised"
    hex: "#191615"
    role: "Panels, cards and raised sections"
  - name: "Cream"
    hex: "#f2e9dc"
    role: "Body and heading text"
  - name: "Ember"
    hex: "#e2683c"
    role: "Primary actions, highlights and the flame mark"
  - name: "Brass"
    hex: "#c9a46a"
    role: "Thin rules, prices, dotted leaders and eyebrows"
  - name: "Smoke"
    hex: "#c2b8ac"
    role: "Secondary text"
results:
  - value: "14"
    label: "Static pages generated: menu, reservations, private dining, three events, story, gallery, visit and gift cards"
    source: "sites/arang-dining build output"
  - value: "33"
    label: "Page designs captured from the live build: eleven views, each at laptop, iPad and phone sizes"
    source: "sites/arang-dining/showcase.json and scripts/capture.mjs"
featured: false
order: 380
evidence: ["weaveward-showcase: sites/arang-dining/README.md", "weaveward-showcase: sites/arang-dining/showcase.json", "weaveward-showcase: sites/arang-dining/package.json", "weaveward-showcase: sites/arang-dining/src/lib/reservations.ts", "weaveward-showcase: sites/arang-dining/src/pages/reserve/index.astro", "weaveward-showcase: sites/arang-dining/src/pages/menu/index.astro", "weaveward-showcase: sites/arang-dining/src/pages/private-dining/index.astro", "weaveward-showcase: sites/arang-dining/src/pages/gift-cards/index.astro", "weaveward-showcase: sites/arang-dining/src/pages/gallery/index.astro", "weaveward-showcase: sites/arang-dining/src/data/menu.ts", "weaveward-showcase: sites/arang-dining/src/data/events.ts", "weaveward-showcase: sites/arang-dining/src/components/Header.astro", "weaveward-showcase: sites/arang-dining/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/arang-dining/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/arang-dining"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/arang-dining/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/arang-dining/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/arang-dining/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/arang-dining/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Cinematic grill hero with tonight's live table times, highlights, the grill story, menu teaser, reservation finder, events, private dining and hours."
    jsonLd: ["Restaurant", "WebSite", "WebPage", "OpeningHoursSpecification"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Menu"
    path: "/menu/"
    summary: "Dinner, tasting menu, drinks and desserts in tabs with dotted-leader prices, dietary filters and a print layout."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList", "Menu", "MenuSection", "MenuItem", "Offer"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/menu-laptop.webp", width: 1200, height: 4631 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/menu-tablet.webp", width: 820, height: 6354 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/menu-mobile.webp", width: 480, height: 8634 }
  - page: "Reserve"
    path: "/reserve/"
    summary: "Six-step booking with party stepper, seating cards, an availability calendar and rule-based time slots, validated contact details and a sticky summary."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/reserve-laptop.webp", width: 1200, height: 3044 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/reserve-tablet.webp", width: 820, height: 4433 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/reserve-mobile.webp", width: 480, height: 6494 }
  - page: "Reservation confirmation"
    path: "/reserve/confirmation/?id=ARG-7KQ2MP"
    summary: "Ticket-style summary of the held table with .ics download, hold and cancellation policies, cancel dialog and the demo notice; noindex."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/reserve-confirmation-laptop.webp", width: 1200, height: 1562 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/reserve-confirmation-tablet.webp", width: 820, height: 2671 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/reserve-confirmation-mobile.webp", width: 480, height: 4524 }
  - page: "Private dining"
    path: "/private-dining/"
    summary: "Ruang Bara's room, minimum spends, three set menus, drinks packages and a validated enquiry form with a live estimate and success state."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList", "Service", "OfferCatalog", "Offer"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/private-dining-laptop.webp", width: 1200, height: 4342 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/private-dining-tablet.webp", width: 820, height: 6891 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/private-dining-mobile.webp", width: 480, height: 9951 }
  - page: "Events"
    path: "/events/"
    summary: "Upcoming events as dated cards with seats left and prices, plus a private dining prompt."
    jsonLd: ["Restaurant", "CollectionPage", "BreadcrumbList", "ItemList", "Event", "Offer", "Place"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/events-laptop.webp", width: 1200, height: 2141 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/events-tablet.webp", width: 820, height: 3796 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/events-mobile.webp", width: 480, height: 5718 }
  - page: "Event detail"
    path: "/events/chefs-table-night/"
    summary: "One event with its story, programme timeline, inclusions, a sticky booking card with a seats meter and links to the other events."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList", "Event", "Offer", "Place", "Person"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/event-laptop.webp", width: 1200, height: 3652 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/event-tablet.webp", width: 820, height: 4991 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/event-mobile.webp", width: 480, height: 7846 }
  - page: "Story"
    path: "/story/"
    summary: "The chef and bar lead, six producers with their places of origin and a timeline since 2019."
    jsonLd: ["Restaurant", "AboutPage", "BreadcrumbList", "Person"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/story-laptop.webp", width: 1200, height: 4484 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/story-tablet.webp", width: 820, height: 7146 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/story-mobile.webp", width: 480, height: 10033 }
  - page: "Gallery"
    path: "/gallery/"
    summary: "Mosaic of eighteen photographs with category filters and a keyboard and swipe friendly lightbox."
    jsonLd: ["Restaurant", "CollectionPage", "BreadcrumbList", "ImageGallery", "ImageObject"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/gallery-laptop.webp", width: 1200, height: 2365 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/gallery-tablet.webp", width: 820, height: 3210 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/gallery-mobile.webp", width: 480, height: 5154 }
  - page: "Visit"
    path: "/visit/"
    summary: "Hours with today marked, an illustrated map, valet, parking and MRT directions, dress code and an FAQ accordion."
    jsonLd: ["Restaurant", "ContactPage", "BreadcrumbList", "FAQPage", "Question", "Answer"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/visit-laptop.webp", width: 1200, height: 3705 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/visit-tablet.webp", width: 820, height: 5726 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/visit-mobile.webp", width: 480, height: 8422 }
  - page: "Gift cards"
    path: "/gift-cards/"
    summary: "Gift card builder with preset and custom amounts, three designs, a live card preview, delivery date, payment method and a confirmation state."
    jsonLd: ["Restaurant", "WebPage", "BreadcrumbList", "Product", "AggregateOffer"]
    laptop: { src: "/work/arang-dining-restaurant-website/pages/gift-cards-laptop.webp", width: 1200, height: 2477 }
    tablet: { src: "/work/arang-dining-restaurant-website/pages/gift-cards-tablet.webp", width: 820, height: 3611 }
    mobile: { src: "/work/arang-dining-restaurant-website/pages/gift-cards-mobile.webp", width: 480, height: 5478 }
galleryLayout: landscape
cover: "/work/arang-dining-restaurant-website/interface-preview.png"
coverAlt: "Arang Dining Room on a laptop, an iPad and a phone: the dark home page with the headline Indonesian fire, after dark. over a photo of satay on a charcoal grill, Book a table and See the menu buttons, and a Tables tonight card with the free seating times."
coverCaption: "Captured from the live demo · Fictional restaurant, dishes and prices."
sharingImage: "/work/arang-dining-restaurant-website/interface-preview.png"
---

## The challenge

Many restaurants in Indonesia take tables through WhatsApp and Instagram messages, post their menu as a photo that cannot be searched or read aloud, and answer the same questions about hours, parking and dress code by hand every evening. Guests do not know whether a table is free until someone replies.

A restaurant website that fills tables has to show the menu as real text with prices and dietary notes, offer only the times the kitchen can actually seat, and make private dining, events and gift cards easy to ask for, all on a phone in a few taps. It also has to be easy for search engines and AI assistants to read, because many diners now ask an assistant where to eat.

## What we built

Arang Dining Room is a concept website for a modern Indonesian charcoal-grill restaurant on Jalan Senopati, Jakarta, with a private room for 18. The street is real; the brand, people, dishes, prices, events and producers are invented, and no booking, enquiry or payment is processed.

- **Table booking against real rules.** Party size, seating (dining room, counter by the grill, terrace or private room), a calendar and time slots computed from opening days, seatings, notice and capacity
- **A confirmation that works.** A ticket-style summary, an .ics calendar file, the 15-minute hold and 24-hour cancellation policy and a cancel dialog that frees the table again
- **A menu you can filter.** Dinner, tasting menu, drinks and desserts in tabs with dotted-leader prices, filters for vegetarian, spice level, no nuts and no seafood with live counts and an empty state, and a print layout that prints every tab
- **Private dining with an estimate.** Ruang Bara's minimum spends, three set menus, drinks packages and an enquiry form with a live estimate against the minimum spend for the chosen day
- **Events with seats.** Three events with a programme, inclusions and a seats meter, linked into the booking flow in event mode
- **Gift cards.** Preset or custom amounts, three card designs with a live preview, a delivery date and a demo confirmation code
- **Story, gallery and visit.** The chef, bar lead and six producers, a filterable photo mosaic with a lightbox, and hours, directions, dress code and an FAQ

## How it works

### One rules module

Every reservation rule lives in one TypeScript module: closed Mondays, dinner seatings every 30 minutes from 17:30 to 21:30 (21:00 on Sunday), Sunday brunch from 11:00, a 60-day window, one hour notice for same-day tables, party limits per seating area and one private-room party per sitting.

### A believable diary

A deterministic simulation fills each seating like a real evening, busier around eight o'clock, and reservations saved in localStorage reduce the remaining capacity exactly like real bookings, so the home page shows tonight's free times and marks the ones that are nearly full.

### Data feeds every page

The menu, events, private dining and visit details live in TypeScript data files that render the pages, the structured data and the text files for AI assistants, so a price changed once changes everywhere.

### Checked at three sizes

A QA script serves the build like GitHub Pages and opens every page template at laptop, iPad and phone widths, failing on sideways scrolling, console errors, missing JSON-LD types and serious accessibility issues from axe-core.

## Engineering insights

The site is built so that a guest, a search engine and an AI assistant all read the same facts.

- **Slots, not promises.** Every time shown is computed from the rules and the capacity left, so a guest is never offered a table the room cannot seat
- **Validation that helps.** Contact details are checked with an error summary at the top of the form, and the enquiry and gift card forms show clear success states
- **Keyboard first.** Menu tabs move with the arrow keys, and the gallery lightbox traps focus, closes with Escape, steps with the arrow keys and responds to swipes
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with a Restaurant node carrying cuisine, price range, opening hours, geo and the menu, plus Menu with MenuSection and MenuItem offers in rupiah and suitableForDiet, Event with Offer and Place, Service with an OfferCatalog, ImageGallery, AboutPage with Person, FAQPage and Product with an AggregateOffer; the sitemap leaves out the confirmation page, robots.txt names the search and AI crawlers, llms.txt summarises address, hours, prices, booking and cancellation policy with every page, and llms-full.txt carries the full menu, events, private dining, story and FAQ, generated from the same data as the pages
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A dark, warm dining room brand that lets the fire and the food photography lead.

- **Colour.** Charcoal backgrounds with raised charcoal panels, cream text, ember for actions and the flame mark, brass for thin rules, prices and dotted menu leaders, and smoke grey for secondary text
- **Typography.** Playfair Display for headings and Jost for body text, both self-hosted through Fontsource, with a fluid clamp() type scale
- **Layouts per device.** On a laptop the booking form sits beside a sticky summary and the full navigation shows in the header; on an iPad the navigation opens from a drawer and the summary carries its own confirm button; on a phone the menu filters open as a bottom sheet and a fixed bar at the bottom holds the reservation confirm button
- **Components.** A party stepper, seating cards, a calendar with time chips, menu rows with dotted leaders, an FAQ accordion, a lightbox and one inline stroke icon set, under a fixed SVG film grain, with a 4 px spacing scale and motion between 150 and 400 ms; reveal animations and the hero zoom are skipped when the device asks for reduced motion

## Where this fits

Restaurants, cafes, bars and hotel dining rooms can use the same pattern: a menu as real text, tables offered only when they exist, and private dining, events and gift cards in one place that search engines and AI assistants can read. See our [website development](/services/website-development) service, our work for [food and beverage](/industries/food-beverage), or [talk to us about your restaurant website](/contact).
