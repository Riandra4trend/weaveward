---
title: "An off-plan tower you can pick floor by floor on its photo."
slug: arunika-residences-property-website
project: "Arunika Residences"
summary: "A residential tower marketing site concept for BSD City where buyers pick a floor on the tower photo, find units on a stacking plan, simulate a KPR and book a gallery visit, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Real estate"
services: [website-development, web-apps]
portfolioGroup: business-websites
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "Inline SVG", "astro:assets", "Fontsource", "@astrojs/sitemap", "@showcase/seo", "localStorage", "sessionStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Bodoni Moda Variable and Inter Tight Variable", "astro:assets (AVIF and WebP)", "Inline SVG for the floor picker, floor plans, area map and charts"]
  backend: []
  data: ["TypeScript data modules", "Seeded deterministic unit generator", "localStorage", "sessionStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Warm stone"
    hex: "#eae4da"
    role: "Page background"
  - name: "Night blue"
    hex: "#0e1a2b"
    role: "Text, hero, dark sections and primary buttons"
  - name: "Brass"
    hex: "#b08d57"
    role: "Floor band, accents, buttons on dark and reserved status"
  - name: "Brass ink"
    hex: "#7a5a2b"
    role: "Accent text and eyebrows on stone"
  - name: "Brass light"
    hex: "#c9ae7e"
    role: "Accent text and numbers on night blue"
  - name: "Paper"
    hex: "#f5f1ea"
    role: "Cards, panels and alternating sections"
  - name: "Slate"
    hex: "#4a5466"
    role: "Secondary text"
  - name: "Available green"
    hex: "#2f6b55"
    role: "Available units and success states"
results:
  - value: "164"
    label: "Residences generated from data on the stacking plan: 8 per level on levels 5 to 24 and 4 penthouses"
    source: "sites/arunika-residences/src/data/units.ts"
  - value: "23"
    label: "Slab lines measured on the tower photo, framing 22 selectable floors"
    source: "sites/arunika-residences/src/data/tower.ts"
  - value: "14"
    label: "Landmarks on the area map, each with a drive or walk time"
    source: "sites/arunika-residences/src/data/content.ts"
featured: false
order: 390
evidence: ["weaveward-showcase: sites/arunika-residences/README.md", "weaveward-showcase: sites/arunika-residences/showcase.json", "weaveward-showcase: sites/arunika-residences/package.json", "weaveward-showcase: sites/arunika-residences/astro.config.mjs", "weaveward-showcase: sites/arunika-residences/src/data/tower.ts", "weaveward-showcase: sites/arunika-residences/src/data/units.ts", "weaveward-showcase: sites/arunika-residences/src/data/content.ts", "weaveward-showcase: sites/arunika-residences/src/data/visit.ts", "weaveward-showcase: sites/arunika-residences/src/lib/finance.ts", "weaveward-showcase: sites/arunika-residences/src/components/FloorPicker.astro", "weaveward-showcase: sites/arunika-residences/src/components/FloorPlan.astro", "weaveward-showcase: sites/arunika-residences/src/pages/availability.astro", "weaveward-showcase: sites/arunika-residences/src/pages/residences.astro", "weaveward-showcase: sites/arunika-residences/src/pages/calculator.astro", "weaveward-showcase: sites/arunika-residences/src/pages/visit/confirmation.astro"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/arunika-residences/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/arunika-residences"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/arunika-residences/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/arunika-residences/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/arunika-residences/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/arunika-residences/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Cinematic night-blue hero with the interactive floor picker on the tower photo and its live floor panel, key facts, location, facilities and sustainability highlights, unit type cards with plan thumbnails, travel times, four payment plans and a validated register interest form"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "ApartmentComplex", "Apartment", "Offer", "QuantitativeValue", "ItemList", "PostalAddress", "GeoCoordinates", "OpeningHoursSpecification"]
    laptop: { src: "/work/arunika-residences-property-website/pages/home-laptop.webp", width: 1200, height: 6263 }
    tablet: { src: "/work/arunika-residences-property-website/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/arunika-residences-property-website/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Residences and floor plans"
    path: "/residences/"
    summary: "Five unit types with SVG floor plans drawn to scale with room labels and dimensions, size, price from, views, features and a compare tray that sets up to three types side by side"
    jsonLd: ["RealEstateAgent", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "ApartmentComplex", "Apartment", "Offer", "QuantitativeValue"]
    laptop: { src: "/work/arunika-residences-property-website/pages/residences-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/arunika-residences-property-website/pages/residences-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/arunika-residences-property-website/pages/residences-mobile.webp", width: 480, height: 11077 }
  - page: "Unit finder"
    path: "/availability/"
    summary: "Stacking plan of every residence coloured available, reserved or sold, filters for bedrooms, level range, view and price in a side panel or bottom sheet, sorted available matches with an empty state, and a unit drawer with plan, orientation, price, payment plan breakdown and Request this unit"
    jsonLd: ["RealEstateAgent", "WebSite", "CollectionPage", "BreadcrumbList", "ApartmentComplex", "AggregateOffer"]
    laptop: { src: "/work/arunika-residences-property-website/pages/availability-laptop.webp", width: 1200, height: 2707 }
    tablet: { src: "/work/arunika-residences-property-website/pages/availability-tablet.webp", width: 820, height: 3583 }
    mobile: { src: "/work/arunika-residences-property-website/pages/availability-mobile.webp", width: 480, height: 5808 }
  - page: "KPR calculator"
    path: "/calculator/"
    summary: "KPR simulator with price, down payment, tenor of 5 to 25 years and a fixed then floating rate, showing both instalments, total interest, an amortisation chart and a year by year table, with a clear note that bank terms vary"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList", "WebApplication"]
    laptop: { src: "/work/arunika-residences-property-website/pages/calculator-laptop.webp", width: 1200, height: 2663 }
    tablet: { src: "/work/arunika-residences-property-website/pages/calculator-tablet.webp", width: 820, height: 4456 }
    mobile: { src: "/work/arunika-residences-property-website/pages/calculator-mobile.webp", width: 480, height: 7189 }
  - page: "Location"
    path: "/location/"
    summary: "Illustrated SVG area map of BSD City with travel times to the toll gate, KRL stations, malls, schools, hospitals and parks, category filters, a synced place list and three ways into Jakarta"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList", "ApartmentComplex", "Place", "ItemList"]
    laptop: { src: "/work/arunika-residences-property-website/pages/location-laptop.webp", width: 1200, height: 3537 }
    tablet: { src: "/work/arunika-residences-property-website/pages/location-tablet.webp", width: 820, height: 4909 }
    mobile: { src: "/work/arunika-residences-property-website/pages/location-mobile.webp", width: 480, height: 7089 }
  - page: "Facilities"
    path: "/facilities/"
    summary: "Podium levels, an editorial photo gallery with a keyboard and swipe lightbox, every facility with its level, opening hours and what the service charge covers"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList", "ApartmentComplex", "ImageGallery", "ImageObject"]
    laptop: { src: "/work/arunika-residences-property-website/pages/facilities-laptop.webp", width: 1200, height: 4203 }
    tablet: { src: "/work/arunika-residences-property-website/pages/facilities-tablet.webp", width: 820, height: 6967 }
    mobile: { src: "/work/arunika-residences-property-website/pages/facilities-mobile.webp", width: 480, height: 11077 }
  - page: "Construction progress"
    path: "/progress/"
    summary: "Overall progress meter, the current stage and a timeline of nine milestones from groundbreaking in March 2026 to handover in Q4 2028, with a site log and buyer protections"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/arunika-residences-property-website/pages/progress-laptop.webp", width: 1200, height: 4033 }
    tablet: { src: "/work/arunika-residences-property-website/pages/progress-tablet.webp", width: 820, height: 5984 }
    mobile: { src: "/work/arunika-residences-property-website/pages/progress-mobile.webp", width: 480, height: 8500 }
  - page: "Book a visit"
    path: "/visit/"
    summary: "Booking for a gallery visit or video call with a date strip, free and booked time slots, validated contact details with an error summary, a live appointment summary and the requested unit carried over from the unit finder"
    jsonLd: ["RealEstateAgent", "WebSite", "ContactPage", "BreadcrumbList", "Event", "Place", "VirtualLocation"]
    laptop: { src: "/work/arunika-residences-property-website/pages/visit-laptop.webp", width: 1200, height: 2392 }
    tablet: { src: "/work/arunika-residences-property-website/pages/visit-tablet.webp", width: 820, height: 4021 }
    mobile: { src: "/work/arunika-residences-property-website/pages/visit-mobile.webp", width: 480, height: 5849 }
  - page: "Visit confirmation"
    path: "/visit/confirmation/"
    summary: "Appointment confirmation with reference, date, time, place and requested unit, an .ics calendar download, next steps and a plain demo notice that nothing was booked; noindex"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/arunika-residences-property-website/pages/visit-confirmation-laptop.webp", width: 1200, height: 1703 }
    tablet: { src: "/work/arunika-residences-property-website/pages/visit-confirmation-tablet.webp", width: 820, height: 2620 }
    mobile: { src: "/work/arunika-residences-property-website/pages/visit-confirmation-mobile.webp", width: 480, height: 4519 }
  - page: "Developer"
    path: "/developer/"
    summary: "The fictional developer's story, why the tower curves, a track record of four projects and the project team"
    jsonLd: ["RealEstateAgent", "WebSite", "AboutPage", "BreadcrumbList", "Organization"]
    laptop: { src: "/work/arunika-residences-property-website/pages/developer-laptop.webp", width: 1200, height: 3677 }
    tablet: { src: "/work/arunika-residences-property-website/pages/developer-tablet.webp", width: 820, height: 5433 }
    mobile: { src: "/work/arunika-residences-property-website/pages/developer-mobile.webp", width: 480, height: 7846 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Accordions on purchase steps, PPN and BPHTB with a worked example, legal status in general terms, KPR and payment plans, and handover, with topic navigation"
    jsonLd: ["RealEstateAgent", "WebSite", "WebPage", "BreadcrumbList", "FAQPage", "Question", "Answer"]
    laptop: { src: "/work/arunika-residences-property-website/pages/faq-laptop.webp", width: 1200, height: 3298 }
    tablet: { src: "/work/arunika-residences-property-website/pages/faq-tablet.webp", width: 820, height: 4471 }
    mobile: { src: "/work/arunika-residences-property-website/pages/faq-mobile.webp", width: 480, height: 6763 }
galleryLayout: landscape
cover: "/work/arunika-residences-property-website/interface-preview.png"
coverAlt: "Arunika Residences on a laptop, an iPad and a phone: the night-blue home page with the headline Choose your floor of morning light, the tower photo with a glowing band on level 18 and a leader line to a panel listing the residences on that level."
coverCaption: "Captured from the live demo · Fictional tower, units and prices."
sharingImage: "/work/arunika-residences-property-website/interface-preview.png"
---

## The challenge

Apartments in Indonesia are often sold off-plan, years before the tower stands. Buyers get a brochure, a price list as a PDF and a sales agent on WhatsApp, and they cannot see for themselves which floors are still open, what a unit really looks like or what a KPR will cost each month once the promotional rate ends.

A good property site has to make an unbuilt tower feel concrete: show the building, let a buyer choose a floor and a unit with live status, explain the payment plans and mortgage maths honestly, and turn interest into a booked visit. It also has to work well on a phone and be easy for search engines and AI assistants to read.

## What we built

Arunika Residences is a concept website for a 26-floor residential tower in BSD City, Tangerang Selatan, sold off-plan for handover in Q4 2028. The area is real and its facts are general; the tower, developer, units, prices and sales status are invented, and no enquiry, booking or payment is processed.

- **A floor picker on the tower photo.** Hover, tap, drag or use the keys over the real photo to light one floor with a glowing band and a leader line to a panel listing every residence on that level
- **A stacking plan unit finder.** All 164 residences coloured available, reserved or sold, with filters for bedrooms, level, view and price kept in the URL
- **A unit drawer with payment plans.** The plan, its position on the floor plate, orientation, views, price per m², four payment plans with a breakdown and a Request this unit link
- **Floor plans drawn from room data.** Five unit types rendered in SVG with room labels, dimensions, glazing, entry and a north arrow, plus a compare tray for up to three types
- **An honest KPR simulator.** A fixed then floating rate, both instalments, total interest, suggested income, an amortisation chart and a year by year table, with a note that bank terms vary
- **Location and progress.** An illustrated area map with 14 landmarks and travel times, and a construction timeline of nine milestones from March 2026 to Q4 2028
- **Visit booking to a calendar file.** A gallery visit or video call with free slots, carrying the requested unit through to a confirmation with an .ics file

## How it works

### Slab lines on a photo

The slab lines were measured on the hero photo in its own pixels, from the roof of level 26 down to level 5. Because the facade curves away from the camera, a function adds a sag towards the edges, and each band is built from two curved lines. The SVG overlay uses the photo's coordinates as its viewBox, so the bands stay registered at every width, and pointer positions are mapped back to a floor the same way.

### One picker, every input

Mouse movement selects floors on hover, a touch drag captures the pointer and updates once per animation frame, and the focused rail answers arrow keys, Page Up and Page Down by five floors, Home, End and Enter to open that level in the unit finder. A ResizeObserver redraws the elbowed leader line from the band to the panel whether the panel sits beside or below the photo.

### Units from one seeded source

Every residence is generated at build time from eight typical positions and two penthouse positions, with prices from size, floor and orientation, and a seeded random generator setting the sales status so it never changes between builds. The finder writes its filters and the open unit into the URL, and the drawer's request link passes the unit and chosen plan on to the visit form.

### Mortgage maths shared

One finance module drives both the payment plans in the unit drawer and the calculator, so the figures always match. The KPR sets the instalment on the full tenor at the fixed rate, then reprices once on the remaining balance and months at the floating rate, and the calculator keeps price, down payment and tenor in the URL.

## Engineering insights

The site keeps every number in data, so the photo, the finder, the calculator and the text for AI assistants agree.

- **Coordinates that cannot drift.** The overlay, the hit testing and the leader line all convert through the same crop and slab values, so a resize never moves the band off its floor
- **Repeatable fiction.** A small seeded generator gives the tower a believable sales pattern, with skyline-facing and smaller homes sold first, that stays identical on every build
- **Honest finance.** The simulator states that suggested income assumes an instalment under 35 percent of household income and that bank terms vary, and the KPR plan is described as subject to approval
- **Booking that respects the calendar.** The gallery is closed on Mondays while video calls run every day, the booking is kept only in sessionStorage, and the .ics file carries Asia/Jakarta times and a note that nothing was booked
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with RealEstateAgent and WebSite, plus ApartmentComplex, Apartment with an Offer and floorSize, ItemList, CollectionPage, AggregateOffer, WebApplication, Place, ImageGallery, Event, Organization and FAQPage where they fit; the sitemap leaves out the visit confirmation, robots.txt names the search and AI crawlers, and llms.txt and llms-full.txt are generated from the same unit, location, facility, progress and FAQ data the pages render
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A quiet, premium look that lets the tower photo and the numbers lead.

- **Colour.** Night blue for the hero, dark sections and primary buttons, warm stone and paper surfaces, brass for the floor band and accents with darker and lighter brass for text at good contrast, slate for secondary text and a muted green for available units
- **Typography.** Bodoni Moda Variable with italic accents for display headings and Inter Tight Variable for body text, with tabular numbers for prices and levels, both self-hosted through Fontsource
- **Layouts per device.** On a laptop the floor panel sits beside the tower photo with the leader line between them and the finder filters live in a side panel; on an iPad and a phone the filters open as a sheet; on a phone the tower photo follows the headline at full width and a bottom bar gives Floors, Units, KPR and Book a visit
- **Components.** The floor picker rail as a labelled slider, a stacking plan grid, a unit drawer that returns focus when closed, SVG floor plans, a compare tray, an amortisation chart, map pins with a synced list, a lightbox with arrow keys and swipe, and forms with inline errors and an error summary, with reveal animations skipped when the device asks for reduced motion

## Where this fits

Property developers, apartment and landed housing projects, serviced residences and any business selling a building before it is finished can use the same pattern: the real building as the menu, live availability from one data source and finance figures buyers can trust. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, browse more [work](/work), or [talk to us about your property website](/contact).
