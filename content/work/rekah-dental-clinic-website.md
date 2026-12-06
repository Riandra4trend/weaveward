---
title: "Dental booking that only offers chairs that are free."
slug: rekah-dental-clinic-website
project: "Rekah Dental"
summary: "A dental clinic group website concept for Indonesia with rupiah prices for every treatment, dentist schedules and a six-step booking wizard that only offers free slots, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Healthcare"
industrySlug: healthcare
services: [website-development, web-apps]
portfolioGroup: business-websites
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Picture", "Fontsource", "@astrojs/sitemap", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages", "Playwright", "axe-core"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Lexend Variable", "Astro Picture (AVIF and WebP)", "Inline SVG icons, illustrations and maps"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages", "Playwright", "axe-core"]
designPalette:
  - name: "Mint teal"
    hex: "#0e7c74"
    role: "Primary actions, links and the brand mark"
  - name: "Deep teal"
    hex: "#08534e"
    role: "Emergency strip, feature cards and success panels"
  - name: "Sky tint"
    hex: "#e8f4f3"
    role: "Section surfaces, chips and icon tiles"
  - name: "Warm coral"
    hex: "#f28c6b"
    role: "Sparing accent for sparkles, the emergency icon and few-slots dots"
  - name: "Deep navy"
    hex: "#12263a"
    role: "Body text and footer"
  - name: "Slate"
    hex: "#475a6b"
    role: "Secondary text"
  - name: "White"
    hex: "#ffffff"
    role: "Page background and cards"
results:
  - value: "30"
    label: "Static pages generated: 8 treatments, 6 dentist profiles, 2 clinics, 3 guides, booking, pricing and help pages"
    source: "sites/rekah-dental build output"
  - value: "51"
    label: "Page designs captured from the live build: seventeen views, each at laptop, iPad and phone sizes"
    source: "sites/rekah-dental/showcase.json and scripts/capture.mjs"
featured: false
order: 370
evidence: ["weaveward-showcase: sites/rekah-dental/README.md", "weaveward-showcase: sites/rekah-dental/showcase.json", "weaveward-showcase: sites/rekah-dental/package.json", "weaveward-showcase: sites/rekah-dental/astro.config.mjs", "weaveward-showcase: sites/rekah-dental/src/lib/booking.ts", "weaveward-showcase: sites/rekah-dental/src/scripts/booking-wizard.ts", "weaveward-showcase: sites/rekah-dental/src/pages/book/index.astro", "weaveward-showcase: sites/rekah-dental/src/pages/pricing.astro", "weaveward-showcase: sites/rekah-dental/src/data/treatments.ts", "weaveward-showcase: sites/rekah-dental/src/data/dentists.ts", "weaveward-showcase: sites/rekah-dental/src/components/Header.astro", "weaveward-showcase: sites/rekah-dental/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/rekah-dental/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/rekah-dental"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/rekah-dental/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/rekah-dental/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/rekah-dental/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/rekah-dental/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Hero with booking call to action and a live next free check-up slot, treatments, why Rekah, dentists, clinics, illustrative patient stories, guides, FAQ and an emergency strip."
    jsonLd: ["Dentist", "WebSite", "WebPage", "FAQPage", "MedicalProcedure", "OpeningHoursSpecification", "GeoCoordinates", "PostalAddress"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Treatments"
    path: "/treatments/"
    summary: "All eight treatments as filterable photo cards with prices and durations, plus a route to a general consultation."
    jsonLd: ["Dentist", "WebSite", "MedicalWebPage", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/treatments-laptop.webp", width: 1200, height: 3323 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/treatments-tablet.webp", width: 820, height: 4992 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/treatments-mobile.webp", width: 480, height: 9719 }
  - page: "Treatment detail"
    path: "/treatments/root-canal/"
    summary: "What the treatment is, who it is for, numbered steps, duration, visits, rupiah price range, aftercare, FAQ and the dentists who provide it."
    jsonLd: ["Dentist", "WebSite", "MedicalWebPage", "BreadcrumbList", "MedicalProcedure", "Offer", "PriceSpecification", "FAQPage", "MedicalAudience"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/treatment-laptop.webp", width: 1200, height: 3783 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/treatment-tablet.webp", width: 820, height: 5644 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/treatment-mobile.webp", width: 480, height: 9109 }
  - page: "Dentists"
    path: "/dentists/"
    summary: "Six dentist cards filterable by clinic and a tabbed weekly roster for Kemang and Dago."
    jsonLd: ["Dentist", "WebSite", "CollectionPage", "ItemList", "Person", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/dentists-laptop.webp", width: 1200, height: 3682 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/dentists-tablet.webp", width: 820, height: 5188 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/dentists-mobile.webp", width: 480, height: 10114 }
  - page: "Dentist profile"
    path: "/dentists/nadia-rahmawati/"
    summary: "Portrait, focus areas, languages, fictional education, a weekly schedule per clinic and the dentist's next free slot."
    jsonLd: ["Dentist", "WebSite", "ProfilePage", "Person", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/dentist-laptop.webp", width: 1200, height: 3650 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/dentist-tablet.webp", width: 820, height: 4884 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/dentist-mobile.webp", width: 480, height: 9362 }
  - page: "Clinics"
    path: "/clinics/"
    summary: "Both clinics with open-now status and a side-by-side comparison of hours, rooms, parking and phone numbers."
    jsonLd: ["Dentist", "WebSite", "CollectionPage", "ItemList", "OpeningHoursSpecification", "GeoCoordinates", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/clinics-laptop.webp", width: 1200, height: 2910 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/clinics-tablet.webp", width: 820, height: 4546 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/clinics-mobile.webp", width: 480, height: 6334 }
  - page: "Clinic"
    path: "/clinics/kemang/"
    summary: "Hours table with today highlighted, facilities, parking, accessibility, an illustrated neighbourhood map, directions and the dentists who work there."
    jsonLd: ["Dentist", "WebSite", "MedicalWebPage", "OpeningHoursSpecification", "GeoCoordinates", "PostalAddress", "MedicalProcedure", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/clinic-laptop.webp", width: 1200, height: 4346 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/clinic-tablet.webp", width: 820, height: 6750 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/clinic-mobile.webp", width: 480, height: 9963 }
  - page: "Clinic (Dago)"
    path: "/clinics/dago/"
    summary: "The Bandung clinic page with its own map, Saturday hours and the paediatric team."
    jsonLd: ["Dentist", "WebSite", "MedicalWebPage", "OpeningHoursSpecification", "GeoCoordinates", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/clinic-dago-laptop.webp", width: 1200, height: 4173 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/clinic-dago-tablet.webp", width: 820, height: 6706 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/clinic-dago-mobile.webp", width: 480, height: 9467 }
  - page: "Pricing"
    path: "/pricing/"
    summary: "Full price list in rupiah, payment methods, a 0 percent instalment calculator for orthodontics, insurance reimbursement steps and payment FAQ."
    jsonLd: ["Dentist", "WebSite", "WebPage", "OfferCatalog", "Offer", "PriceSpecification", "FAQPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/pricing-laptop.webp", width: 1200, height: 6566 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/pricing-tablet.webp", width: 820, height: 8573 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/pricing-mobile.webp", width: 480, height: 11077 }
  - page: "Booking wizard"
    path: "/book/"
    summary: "Six-step appointment wizard: reason, clinic, dentist or first available, date and time, patient details with validation, and review."
    jsonLd: ["Dentist", "WebSite", "WebPage", "ReserveAction", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/book-laptop.webp", width: 1200, height: 1591 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/book-tablet.webp", width: 820, height: 2260 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/book-mobile.webp", width: 480, height: 4276 }
  - page: "Booking: date and time"
    path: "/book/?reason=checkup-scaling&clinic=kemang&dentist=any#time"
    summary: "The calendar step with free days marked and the time slots of the first free day, each labelled with the dentist who is free."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/book-time-laptop.webp", width: 1200, height: 1613 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/book-time-tablet.webp", width: 820, height: 2292 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/book-time-mobile.webp", width: 480, height: 3989 }
  - page: "Booking: review"
    path: "/book/?reason=checkup-scaling&clinic=kemang&dentist=any#time"
    summary: "The review step after a slot and valid patient details are entered, with Change links back to each step and the demo notice."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/book-review-laptop.webp", width: 1200, height: 1853 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/book-review-tablet.webp", width: 820, height: 2572 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/book-review-mobile.webp", width: 480, height: 4507 }
  - page: "Booking confirmation"
    path: "/book/confirmation/?ref=RKH-DEMO1"
    summary: "Booking summary ticket, .ics download, what to bring, cancel with slot release and the plain demo notice; noindex and out of the sitemap."
    jsonLd: ["WebPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/confirmation-laptop.webp", width: 1200, height: 1884 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/confirmation-tablet.webp", width: 820, height: 2863 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/confirmation-mobile.webp", width: 480, height: 5397 }
  - page: "Resources"
    path: "/resources/"
    summary: "Three patient guides with a clear general-information note."
    jsonLd: ["Dentist", "WebSite", "CollectionPage", "ItemList", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/resources-laptop.webp", width: 1200, height: 2065 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/resources-tablet.webp", width: 820, height: 3376 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/resources-mobile.webp", width: 480, height: 6048 }
  - page: "Guide"
    path: "/resources/dental-emergency-first-steps/"
    summary: "A dentist-written guide with key points, a general-information note, table of contents, related treatments and more guides."
    jsonLd: ["Dentist", "WebSite", "MedicalWebPage", "Article", "Person", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/article-laptop.webp", width: 1200, height: 4668 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/article-tablet.webp", width: 820, height: 5453 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/article-mobile.webp", width: 480, height: 9963 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Searchable questions grouped by booking, payment, treatment, children and emergencies, with an empty state."
    jsonLd: ["Dentist", "WebSite", "WebPage", "FAQPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/faq-laptop.webp", width: 1200, height: 3180 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/faq-tablet.webp", width: 820, height: 3955 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/faq-mobile.webp", width: 480, height: 6080 }
  - page: "Contact"
    path: "/contact/"
    summary: "Validated message form with a success state, the emergency line and both clinics' phone, email, address and hours."
    jsonLd: ["Dentist", "WebSite", "ContactPage", "BreadcrumbList"]
    laptop: { src: "/work/rekah-dental-clinic-website/pages/contact-laptop.webp", width: 1200, height: 1981 }
    tablet: { src: "/work/rekah-dental-clinic-website/pages/contact-tablet.webp", width: 820, height: 3096 }
    mobile: { src: "/work/rekah-dental-clinic-website/pages/contact-mobile.webp", width: 480, height: 5561 }
galleryLayout: landscape
cover: "/work/rekah-dental-clinic-website/interface-preview.png"
coverAlt: "Rekah Dental on a laptop, an iPad and a phone: the home page with the headline Dentistry that feels calm from the first hello., a photo of a smiling patient in a dental chair, Book an appointment and Explore treatments buttons, and a card showing the next free check-up with a switch between both clinics."
coverCaption: "Captured from the live demo · Fictional clinics, dentists and prices."
sharingImage: "/work/rekah-dental-clinic-website/interface-preview.png"
---

## The challenge

Many dental clinics in Indonesia still take bookings by phone or WhatsApp, publish no prices and leave patients guessing which dentist works on which day. A patient with a toothache has to call around, and a parent cannot tell before the visit what braces will cost or how to claim them on insurance.

A clinic website that earns trust has to explain each treatment in plain words with a price range, show who is working where and when, and let a patient book a real free slot in a few taps on a phone without risk of a double booking. It also has to be easy for search engines and AI assistants to read, because many patients now start by asking a question.

## What we built

Rekah Dental is a concept website for a two-clinic dental group in Kemang, Jakarta and Dago, Bandung. The neighbourhoods are real; the brand, dentists, patient stories, prices and addresses are invented, and no appointment is ever made.

- **A booking wizard with real free slots.** Six steps (reason, clinic, dentist or first available, date and time, patient details, review) on a calendar computed from each dentist's weekly schedule, breaks, closures and bookings saved on the device
- **Double booking blocked twice.** The slot is checked again at confirmation, and one phone number cannot hold two overlapping appointments
- **A confirmation that is useful.** A booking ticket, an .ics calendar file, what to bring and a cancel button that releases the slot again
- **Treatments with prices.** Eight treatments, each with steps, duration, number of visits, a rupiah price range, aftercare, an FAQ and the dentists who provide it
- **Dentists and clinics.** Six profiles with weekly schedules and the next free slot, plus clinic pages with today's hours highlighted, open-now status, parking, accessibility and a hand-drawn neighbourhood map
- **Pricing without surprises.** A full price list, payment methods, a 0 percent instalment calculator for braces and aligners over 3, 6 or 12 months and the insurance reimbursement steps
- **Guides and help.** Three patient guides with a general-information note, a searchable FAQ with an empty state and a validated contact form

## How it works

### One booking engine

A single TypeScript module computes availability in Jakarta time: each dentist's schedule clipped to clinic hours, minus the lunch break (from 11:30 on Fridays), closures, the next 90 minutes and anything beyond eight weeks, in 30-minute steps that fit the treatment's length.

### A believable diary

A deterministic hash marks part of each diary as held by simulated patients, so the calendar looks like a real practice, and bookings saved in localStorage remove their slots on every page, including the next free check-up on the home page.

### Progress that survives

The wizard keeps its draft in localStorage and the current step in the URL hash, so Back, the stepper and the browser's back button keep the answers, and changing an earlier answer clears only what it invalidates. Links from treatments and dentists prefill the wizard.

### Checked at three sizes

A QA script serves the build like GitHub Pages and opens every page template at laptop, iPad and phone widths, failing on sideways scrolling, console errors, missing JSON-LD types and serious accessibility issues from axe-core.

## Engineering insights

The site is built so that a patient, a search engine and an AI assistant all read the same facts.

- **One source for every fact.** Treatments, prices, dentists, schedules and clinic hours live in TypeScript data files that feed the pages, the booking engine and the text files for AI assistants alike
- **Time zone on purpose.** All slot maths runs in Asia/Jakarta, and the .ics file carries the same time zone, so a booking made from abroad still lands at the right hour
- **Validation that helps.** Patient details and the contact form are checked field by field with clear messages, and the review step links back to each answer with a Change link
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with a group-level Dentist, a Dentist per clinic with opening hours and geo coordinates, Person for each dentist, MedicalProcedure with an Offer and PriceSpecification range, MedicalWebPage, Article, FAQPage and OfferCatalog; the sitemap and robots.txt leave out the booking confirmation, robots.txt names the search and AI crawlers, llms.txt lists addresses, hours, prices, payment, insurance and booking policy with every key page, and llms-full.txt carries treatments, clinics, dentists, guides and FAQ in full, generated from the same data as the pages
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A calm, clean healthcare brand that puts the price and the next free slot first.

- **Colour.** Mint teal for actions, links and the brand, deep teal for the emergency strip and success panels, sky tint surfaces, white cards, deep navy text and a sparing warm coral accent
- **Typography.** Lexend Variable, self-hosted through Fontsource, at a heavier weight with tight tracking for headings and a light weight at 17 to 18 px for body text, with fluid sizes from clamp()
- **Layouts per device.** On a laptop the booking wizard sits beside a sticky summary card and the full navigation shows in the header; on an iPad the summary moves above the steps and the navigation opens from a menu button; on a phone the step labels collapse to numbers and option cards stack in one column
- **Components.** A stepper, option cards, a month calendar with free-day marks, time slot chips, tabbed weekly rosters with arrow-key support, an FAQ accordion and one inline icon set, with visible focus states, a 4 px spacing scale and motion between 150 and 400 ms that stops when the device asks for reduced motion

## Where this fits

Dental and medical clinics, physiotherapists, beauty clinics and any practice that books by the hour can use the same pattern: prices stated up front, schedules people can read and a booking flow that never offers a taken slot. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [healthcare](/industries/healthcare), or [talk to us about your clinic website](/contact).
