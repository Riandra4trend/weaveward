---
title: "Freight quotes that show the chargeable weight."
slug: armada-logistics-freight-website
project: "Armada Logistics"
summary: "A B2B freight website concept for Indonesia where shippers price a lane line by line with chargeable weight and PPN, track shipments on a route map and explore six island hubs, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Logistics"
industrySlug: logistics
services: [website-development, web-apps]
portfolioGroup: business-websites
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Natural Earth", "Astro Image", "Fontsource", "lucide-static", "@astrojs/sitemap", "localStorage", "Schema.org JSON-LD", "llms.txt", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript", "Hand-written CSS with design tokens", "Archivo Variable", "JetBrains Mono Variable", "Astro Image (AVIF and WebP)", "lucide-static", "Inline SVG dot map and route lines"]
  backend: []
  data: ["TypeScript data modules", "Natural Earth 1:50m land polygons", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Deep navy"
    hex: "#0b1f33"
    role: "Brand surfaces, header, footer and body text"
  - name: "Signal orange"
    hex: "#ff6a13"
    role: "Actions, route lines and live data, always with navy text"
  - name: "Navy 700"
    hex: "#18344f"
    role: "Hover states and secondary dark surfaces"
  - name: "Steel 50"
    hex: "#f3f5f7"
    role: "Page background"
  - name: "Steel 200"
    hex: "#cdd5dd"
    role: "Borders and field outlines"
  - name: "Steel 600"
    hex: "#56636f"
    role: "Secondary text"
  - name: "White"
    hex: "#ffffff"
    role: "Cards, panels and the quotation document"
  - name: "Orange ink"
    hex: "#b8470b"
    role: "Kickers and small accents on white"
results:
  - value: "20"
    label: "Static pages generated: home, 5 services, 3 guides, quote, quotation, tracking, network, industries, about, careers, contact and more"
    source: "sites/armada-logistics build output"
  - value: "15"
    label: "Priced hub-to-hub lanes with sea and air transit times, sailings per week and rates"
    source: "sites/armada-logistics/src/data/network.ts"
  - value: "5"
    label: "Sample shipments in tracking: at sea, delivered with proof of delivery, out for delivery, held for a document and booked"
    source: "sites/armada-logistics/src/data/tracking.ts"
featured: false
order: 400
evidence: ["weaveward-showcase: sites/armada-logistics/README.md", "weaveward-showcase: sites/armada-logistics/showcase.json", "weaveward-showcase: sites/armada-logistics/package.json", "weaveward-showcase: sites/armada-logistics/src/lib/pricing.ts", "weaveward-showcase: sites/armada-logistics/src/lib/routes.ts", "weaveward-showcase: sites/armada-logistics/src/lib/schema.ts", "weaveward-showcase: sites/armada-logistics/src/lib/quote-store.ts", "weaveward-showcase: sites/armada-logistics/src/data/map-dots.ts", "weaveward-showcase: sites/armada-logistics/src/data/network.ts", "weaveward-showcase: sites/armada-logistics/src/data/tracking.ts", "weaveward-showcase: sites/armada-logistics/src/scripts/quote.ts", "weaveward-showcase: sites/armada-logistics/src/scripts/track.ts", "weaveward-showcase: sites/armada-logistics/src/scripts/confirmation.ts", "weaveward-showcase: sites/armada-logistics/src/pages/quote/index.astro", "weaveward-showcase: sites/armada-logistics/src/pages/network/index.astro", "weaveward-showcase: sites/armada-logistics/src/pages/careers/index.astro", "weaveward-showcase: sites/armada-logistics/src/pages/contact/index.astro"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/armada-logistics/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/armada-logistics"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/armada-logistics/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/armada-logistics/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/armada-logistics/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/armada-logistics/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Hero with an animated archipelago route map, an instant quote and tracking widget, an LCL cut-off board, services, network facts, how it works, industries, insights and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "ItemList", "FAQPage", "LocalBusiness"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/home-laptop.webp", width: 1200, height: 5875 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Services"
    path: "/services/"
    summary: "The five services with key facts, a comparison table of transit, charge basis and minimums, and a guide to choosing a mode."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "Service"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/services-laptop.webp", width: 1200, height: 5094 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/services-tablet.webp", width: 820, height: 7006 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/services-mobile.webp", width: 480, height: 11077 }
  - page: "Sea freight"
    path: "/services/sea-freight/"
    summary: "FCL and LCL sea freight: what it covers, port to port transit on every lane, documents, container limits and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Service", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/service-sea-laptop.webp", width: 1200, height: 5526 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/service-sea-tablet.webp", width: 820, height: 8740 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/service-sea-mobile.webp", width: 480, height: 11077 }
  - page: "Trucking"
    path: "/services/trucking/"
    summary: "FTL and LTL trucking along Java and to Bali with road distances, transit times, truck sizes, documents and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Service", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/service-trucking-laptop.webp", width: 1200, height: 4919 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/service-trucking-tablet.webp", width: 820, height: 7573 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/service-trucking-mobile.webp", width: 480, height: 11077 }
  - page: "Air cargo"
    path: "/services/air-cargo/"
    summary: "Air cargo between the six hub airports with transit per lane, volumetric weight rules, piece limits, documents and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Service", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/service-air-laptop.webp", width: 1200, height: 5216 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/service-air-tablet.webp", width: 820, height: 7940 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/service-air-mobile.webp", width: 480, height: 11077 }
  - page: "Warehousing and fulfilment"
    path: "/services/warehousing-fulfilment/"
    summary: "Fulfilment centres in Cikarang and Surabaya: storage, pick and pack, dispatch cut-offs, delivery times and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Service", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/service-warehousing-laptop.webp", width: 1200, height: 4901 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/service-warehousing-tablet.webp", width: 820, height: 7441 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/service-warehousing-mobile.webp", width: 480, height: 11077 }
  - page: "Project cargo"
    path: "/services/project-cargo/"
    summary: "Oversized and heavy cargo by barge, lowbed and charter, with indicative transit, survey process, documents and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Service", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/service-project-laptop.webp", width: 1200, height: 4693 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/service-project-tablet.webp", width: 820, height: 7155 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/service-project-mobile.webp", width: 480, height: 10942 }
  - page: "Instant quote"
    path: "/quote/"
    summary: "Four-step quote tool: route and mode, cargo with packages and chargeable weight or container and truck types, add-ons and contact, with a live breakdown and transit time."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "HowTo"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/quote-laptop.webp", width: 1200, height: 2691 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/quote-tablet.webp", width: 820, height: 3637 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/quote-mobile.webp", width: 480, height: 6588 }
  - page: "Quote confirmation"
    path: "/quote/confirmation/"
    summary: "Printable quotation with a reference, customer and route, cargo, every charge line, PPN, terms and the demo notice."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/quote-confirmation-laptop.webp", width: 1200, height: 2520 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/quote-confirmation-tablet.webp", width: 820, height: 4177 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/quote-confirmation-mobile.webp", width: 480, height: 7578 }
  - page: "Track a shipment"
    path: "/track/"
    summary: "Tracking by ARM number with sample numbers, a status timeline in local time, the position on the route map, proof of delivery and clear unknown-number states."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/track-laptop.webp", width: 1200, height: 2678 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/track-tablet.webp", width: 820, height: 4151 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/track-mobile.webp", width: 480, height: 5932 }
  - page: "Network"
    path: "/network/"
    summary: "Interactive SVG map of the six hubs with a details panel per hub and filterable sea, air and trucking lane tables."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "LocalBusiness"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/network-laptop.webp", width: 1200, height: 4028 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/network-tablet.webp", width: 820, height: 5558 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/network-mobile.webp", width: 480, height: 8460 }
  - page: "Industries"
    path: "/industries/"
    summary: "FMCG, e-commerce, mining and energy, and construction in anchored sections with challenges, services used and a sample scenario each."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/industries-laptop.webp", width: 1200, height: 5832 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/industries-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/industries-mobile.webp", width: 480, height: 11077 }
  - page: "Insights"
    path: "/insights/"
    summary: "Shipping guides from the operations team, with a featured article and links to the quote and tracking tools."
    jsonLd: ["Organization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/insights-laptop.webp", width: 1200, height: 2706 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/insights-tablet.webp", width: 820, height: 4547 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/insights-mobile.webp", width: 480, height: 7391 }
  - page: "Article: LCL or FCL"
    path: "/insights/lcl-or-fcl/"
    summary: "Long-form guide with a key takeaway, table of contents, worked cost examples and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Article", "Person", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/article-lcl-fcl-laptop.webp", width: 1200, height: 4660 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/article-lcl-fcl-tablet.webp", width: 820, height: 7152 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/article-lcl-fcl-mobile.webp", width: 480, height: 11077 }
  - page: "Article: Volumetric weight"
    path: "/insights/volumetric-weight-explained/"
    summary: "Guide to volumetric and chargeable weight for air, truck and sea with worked calculations and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Article", "Person", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/article-volumetric-laptop.webp", width: 1200, height: 4603 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/article-volumetric-tablet.webp", width: 820, height: 7129 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/article-volumetric-mobile.webp", width: 480, height: 10953 }
  - page: "Article: Shipping documents"
    path: "/insights/documents-for-inter-island-shipping/"
    summary: "Checklist-style guide to documents for inter-island shipping with an insurance example and FAQ."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "Article", "Person", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/article-documents-laptop.webp", width: 1200, height: 4516 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/article-documents-tablet.webp", width: 820, height: 6944 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/article-documents-mobile.webp", width: 480, height: 10767 }
  - page: "About"
    path: "/about/"
    summary: "Company story as a timeline, network figures, working principles, safety practices with sample certificates and the leadership team."
    jsonLd: ["Organization", "WebSite", "AboutPage", "BreadcrumbList"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/about-laptop.webp", width: 1200, height: 5963 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/about-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/about-mobile.webp", width: 480, height: 11077 }
  - page: "Careers"
    path: "/careers/"
    summary: "Three open roles with salary ranges in expandable cards, the hiring process and an application form with CV upload and validation."
    jsonLd: ["Organization", "WebSite", "WebPage", "BreadcrumbList", "JobPosting", "FAQPage"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/careers-laptop.webp", width: 1200, height: 4862 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/careers-tablet.webp", width: 820, height: 8424 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/careers-mobile.webp", width: 480, height: 11077 }
  - page: "Contact"
    path: "/contact/"
    summary: "Contact form with topic and hub routing, validation and a success state, next to the six hub desks with addresses, hours and phones."
    jsonLd: ["Organization", "WebSite", "ContactPage", "BreadcrumbList", "LocalBusiness"]
    laptop: { src: "/work/armada-logistics-freight-website/pages/contact-laptop.webp", width: 1200, height: 2749 }
    tablet: { src: "/work/armada-logistics-freight-website/pages/contact-tablet.webp", width: 820, height: 4909 }
    mobile: { src: "/work/armada-logistics-freight-website/pages/contact-mobile.webp", width: 480, height: 9157 }
galleryLayout: landscape
cover: "/work/armada-logistics-freight-website/interface-preview.png"
coverAlt: "Armada Logistics on a laptop, an iPad and a phone: the dark navy home page with the headline Freight that moves the archipelago., a dot map of Indonesia with orange sea lanes and air routes between six hubs, an instant quote and tracking widget and a board of the next LCL cut-offs."
coverCaption: "Captured from the live demo · Fictional company, hubs, rates and people."
sharingImage: "/work/armada-logistics-freight-website/interface-preview.png"
---

## The challenge

Shipping goods between Indonesian islands still often starts with a WhatsApp message and a wait for a rate sheet. A shipper rarely knows whether the cargo will be charged on weight or volume, which surcharges apply, whether PPN is included or how many days the lane really takes, and once the cargo leaves the tracking is a phone call.

A freight website that wins B2B work has to price a lane honestly and line by line, explain chargeable weight in plain numbers, show where each shipment is in the local time of the place it happened, and make the network of hubs and lanes easy to read on a phone at the dock. It also has to be readable by search engines and AI assistants, because buyers now ask them which forwarder covers a route.

## What we built

Armada Logistics is a concept website for an Indonesian B2B freight company with six hubs in Jakarta, Surabaya, Makassar, Medan, Balikpapan and Jayapura. The ports and straits are real; the company, hubs, rates, shipments and people are invented, and nothing is booked, sent or paid.

- **A quote tool that shows its working.** Four steps (route and mode, cargo, add-ons, your details) with a live estimate panel listing the base rate, every surcharge, the add-ons, PPN 11 percent and the transit time
- **Chargeable weight done for you.** Air takes the greater of actual weight and L x W x H divided by 6000, trucking LTL divides by 4000 and sea LCL charges per W/M, the greater of cubic metres and gross tonnes
- **Full loads and dangerous goods.** FCL priced per container type, FTL per truck type by road distance, payload checks for both, and dangerous goods classes with explosives and radioactive cargo sent to the project desk
- **A printable quotation.** A reference readable over the phone, every charge line and a plain demo notice, saved only in the browser
- **Tracking in local time.** Timelines in WIB, WITA and WIT, the cargo's position on its route and proof of delivery, with their own explained states for malformed and unknown numbers
- **A map drawn from real geography.** A dot map of the archipelago generated from Natural Earth public domain land data, with sea lanes routed through real straits
- **The network at a glance.** An interactive hub map with address, hours, services and lanes per hub, and sea, air and trucking lane tables filtered by hub
- **Careers and contact.** Three roles with salaries and an application form that checks the CV is a PDF up to 5 MB, and a contact form routed by topic and hub

## How it works

### One pricing engine

A single TypeScript module prices every quote from the lane table: chargeable weight rounded up to 0.5 kg with a 10 kg minimum for air, 50 kg for trucking LTL and 1 W/M for LCL, then BAF, CFS or terminal handling, fuel, tolls, the Ketapang to Gilimanuk ferry for Bali and dangerous goods surcharges. Insurance at 0.2 percent of the declared value is kept outside the PPN base, and LCL suggests FCL when a 20 foot container comes close in price.

### Maps from real data

The archipelago is a dot matrix generated once from Natural Earth 1:50m land polygons, one dot per quarter degree on the same projection as the routes. Sea lanes follow hand-placed waypoints through the Bangka, Singapore and Malacca straits, the Makassar Strait and the Java and Banda seas, smoothed with Catmull-Rom curves, air routes arc between airports and trucking runs along Java's north coast, with the flowing lines stopping when reduced motion is asked for.

### Tracking that explains itself

Typed numbers are normalised, so arm 2611 4082 finds ARM-2611-4082. A number in the wrong format and a well-formed number that is not found each get their own message, and found shipments show each event in the time zone where it happened, the route highlighted up to the cargo's position and the map zoomed to the route.

### Saved on the device

The quote draft and the last ten saved quotes live in localStorage, so the tool survives a reload and the confirmation page can rebuild the printable quotation from its reference without sending anything anywhere.

## Engineering insights

The site is built so that a shipper, a search engine and an AI assistant all read the same rates and rules.

- **One source for every rate.** Lanes, transit days, container and truck types, hubs and roles live in TypeScript data files that feed the pages, the quote engine, the lane tables and the text files for AI assistants
- **Tax done properly.** Every charge line carries a taxable flag, so PPN is worked out on the freight, surcharges and taxable add-ons while the insurance premium stays outside it
- **Validation next to the field.** The quote engine returns every issue with the field it belongs to, from piece sizes per mode and container payloads to trucks needed for the weight and air shipments over 3,000 kg going to the charter desk
- **Accessible forms.** Careers and contact forms validate on blur and on submit with aria-invalid, messages linked through aria-describedby and success panels that say plainly nothing was sent
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with an Organization and WebSite, a LocalBusiness per hub with address, geo and opening hours, Service with a ServiceChannel, HowTo for the quote steps, Article, FAQPage, JobPosting with salary for each role and BreadcrumbList; the sitemap and robots.txt leave out the quotation page, robots.txt names the search and AI crawlers, llms.txt summarises the business, pricing rules and dangerous goods policy with every page, and llms-full.txt carries the services, transit tables, network, articles, roles and FAQ in full
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A dark, technical brand that reads like a freight terminal board.

- **Colour.** Deep navy surfaces and text, signal orange for actions, route lines and live data, always with navy text, steel greys for backgrounds, borders and secondary text, white cards for the quotation and orange ink for small accents on white
- **Typography.** Archivo Variable with its width axis condensing the headings, and JetBrains Mono for tracking numbers, codes, cut-off times and figures, both self-hosted through Fontsource
- **Layouts per device.** On a laptop the quote steps sit beside a sticky estimate panel and the full navigation shows in the header; on an iPad and a phone the navigation opens from a menu button, the estimate becomes a bottom bar that opens a breakdown sheet and a quick bar at the foot of the screen offers Track, Network, Call and Get a quote; on a phone the dot map moves below the headline
- **Components.** A stepper, package rows with live volumetric readouts, a charge breakdown, a tracking timeline, hub tabs linked to the map, filterable lane tables and one Lucide icon set, with visible focus states and motion that stops when the device asks for reduced motion

## Where this fits

Freight forwarders, trucking companies, couriers and warehouse operators can use the same pattern: rates priced line by line with the chargeable weight shown, tracking that explains every state and a network people can explore. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, our work for [logistics](/industries/logistics), or [talk to us about your freight website](/contact).
