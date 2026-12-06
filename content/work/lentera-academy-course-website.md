---
title: "A course site where the cohort, price and plan add up."
slug: lentera-academy-course-website
project: "Lentera Academy"
summary: "An online and hybrid academy website concept for Indonesia where working professionals filter and compare courses, pick a live cohort, see exact instalments and enrol in three steps, designed for laptop, iPad and phone, with JSON-LD on every page and an llms.txt."
client: ""
industry: "Education"
services: [website-development, web-apps]
portfolioGroup: business-websites
year: 2026
status: "Concept"
stack: ["Astro", "TypeScript", "CSS custom properties", "SVG", "Astro Image", "Fontsource", "@astrojs/sitemap", "localStorage", "Schema.org JSON-LD", "iCalendar (.ics)", "llms.txt", "GitHub Pages"]
stackLayers:
  frontend: ["Astro 7", "TypeScript (strict)", "Hand-written CSS with design tokens", "Sora Variable and Inter Variable", "Astro Image (WebP)", "Inline SVG illustrations and icons"]
  backend: []
  data: ["TypeScript data modules", "localStorage"]
  ai: []
  infrastructure: ["Static generation", "@astrojs/sitemap", "GitHub Pages"]
designPalette:
  - name: "Indigo"
    hex: "#3730a3"
    role: "Primary actions, links and the brand"
  - name: "Sunflower"
    hex: "#facc15"
    role: "Highlights, lantern glow and secondary actions"
  - name: "Coral"
    hex: "#f97362"
    role: "Urgency, seats left and illustration accents"
  - name: "Mint"
    hex: "#34d399"
    role: "Progress rings, success and completed lessons"
  - name: "Lavender"
    hex: "#f4f3ff"
    role: "Page tint and panels"
  - name: "Night"
    hex: "#1e1b4b"
    role: "Footer, dark bands and toasts"
  - name: "Ink"
    hex: "#1a1838"
    role: "Body text"
results:
  - value: "36"
    label: "Static pages generated: 14 courses, 8 mentor profiles, 3 articles, catalogue, paths, compare, enrolment, confirmation, dashboard and help pages"
    source: "sites/lentera-academy build output"
  - value: "14"
    label: "Courses in the catalogue across five tracks, nine of them with an early-bird price"
    source: "sites/lentera-academy/src/data/courses"
  - value: "5"
    label: "Learning paths of three courses each with a computed combined price"
    source: "sites/lentera-academy/src/data/paths.ts"
featured: false
order: 410
evidence: ["weaveward-showcase: sites/lentera-academy/README.md", "weaveward-showcase: sites/lentera-academy/showcase.json", "weaveward-showcase: sites/lentera-academy/package.json", "weaveward-showcase: sites/lentera-academy/astro.config.mjs", "weaveward-showcase: sites/lentera-academy/src/lib/pricing.ts", "weaveward-showcase: sites/lentera-academy/src/lib/catalog.ts", "weaveward-showcase: sites/lentera-academy/src/lib/learner.ts", "weaveward-showcase: sites/lentera-academy/src/lib/compare.ts", "weaveward-showcase: sites/lentera-academy/src/lib/schema.ts", "weaveward-showcase: sites/lentera-academy/src/lib/discovery.ts", "weaveward-showcase: sites/lentera-academy/src/pages/courses/index.astro", "weaveward-showcase: sites/lentera-academy/src/pages/courses/[slug].astro", "weaveward-showcase: sites/lentera-academy/src/pages/enroll/index.astro", "weaveward-showcase: sites/lentera-academy/src/pages/learn/index.astro", "weaveward-showcase: sites/lentera-academy/src/pages/compare/index.astro", "weaveward-showcase: sites/lentera-academy/src/pages/robots.txt.ts", "weaveward-showcase: sites/lentera-academy/src/styles/global.css"]
liveUrl: "https://riandra4trend.github.io/weaveward-showcase/lentera-academy/"
sourceUrl: "https://github.com/Riandra4trend/weaveward-showcase/tree/main/sites/lentera-academy"
discovery:
  llmsTxt: "https://riandra4trend.github.io/weaveward-showcase/lentera-academy/llms.txt"
  llmsFullTxt: "https://riandra4trend.github.io/weaveward-showcase/lentera-academy/llms-full.txt"
  sitemap: "https://riandra4trend.github.io/weaveward-showcase/lentera-academy/sitemap-index.xml"
  robots: "https://riandra4trend.github.io/weaveward-showcase/lentera-academy/robots.txt"
pageDesigns:
  - page: "Home"
    path: "/"
    summary: "Lantern hero with a course search, five tracks, upcoming cohorts with seats left, how learning works, learner stories, a pricing teaser with computed instalments and an FAQ."
    jsonLd: ["EducationalOrganization", "WebSite", "SearchAction", "WebPage", "ItemList", "FAQPage"]
    laptop: { src: "/work/lentera-academy-course-website/pages/home-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/lentera-academy-course-website/pages/home-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/lentera-academy-course-website/pages/home-mobile.webp", width: 480, height: 11077 }
  - page: "Course catalogue"
    path: "/courses/"
    summary: "Every course with URL-synced filters for track, level, format, duration, price, schedule and city, sorting, a filter sheet on touch devices, an empty state and a compare tray."
    jsonLd: ["EducationalOrganization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "Course", "CourseInstance", "AggregateRating"]
    laptop: { src: "/work/lentera-academy-course-website/pages/courses-laptop.webp", width: 1200, height: 5288 }
    tablet: { src: "/work/lentera-academy-course-website/pages/courses-tablet.webp", width: 820, height: 6356 }
    mobile: { src: "/work/lentera-academy-course-website/pages/courses-mobile.webp", width: 480, height: 11077 }
  - page: "Course page"
    path: "/courses/data-analytics-fundamentals/"
    summary: "Outcome-led hero, who it is for, prerequisites, a syllabus accordion by week, mentors, a cohort picker, tools, a sample project, computed payment plans, reviews, FAQ and a sticky enrol bar on mobile."
    jsonLd: ["EducationalOrganization", "WebSite", "ItemPage", "BreadcrumbList", "Course", "CourseInstance", "Schedule", "Offer", "AggregateRating", "Review", "FAQPage"]
    laptop: { src: "/work/lentera-academy-course-website/pages/course-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/lentera-academy-course-website/pages/course-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/lentera-academy-course-website/pages/course-mobile.webp", width: 480, height: 11077 }
  - page: "Self-paced course page"
    path: "/courses/figma-essentials/"
    summary: "A self-paced course with immediate access, the monthly live Q&A, payment options and the LENTERA20 promo note in place of the cohort picker."
    jsonLd: ["EducationalOrganization", "WebSite", "ItemPage", "BreadcrumbList", "Course", "CourseInstance", "AggregateRating", "FAQPage"]
    laptop: { src: "/work/lentera-academy-course-website/pages/course-self-paced-laptop.webp", width: 1200, height: 6365 }
    tablet: { src: "/work/lentera-academy-course-website/pages/course-self-paced-tablet.webp", width: 820, height: 7802 }
    mobile: { src: "/work/lentera-academy-course-website/pages/course-self-paced-mobile.webp", width: 480, height: 11077 }
  - page: "Mentors"
    path: "/mentors/"
    summary: "Eight practitioner mentors with portraits, day jobs, ratings and expertise, filterable by track."
    jsonLd: ["EducationalOrganization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "Person"]
    laptop: { src: "/work/lentera-academy-course-website/pages/mentors-laptop.webp", width: 1200, height: 3238 }
    tablet: { src: "/work/lentera-academy-course-website/pages/mentors-tablet.webp", width: 820, height: 5710 }
    mobile: { src: "/work/lentera-academy-course-website/pages/mentors-mobile.webp", width: 480, height: 11077 }
  - page: "Mentor profile"
    path: "/mentors/ayu-larasati/"
    summary: "A mentor's bio, pull quote, expertise, office hours, the courses they teach and other mentors."
    jsonLd: ["EducationalOrganization", "WebSite", "ProfilePage", "BreadcrumbList", "Person", "ItemList"]
    laptop: { src: "/work/lentera-academy-course-website/pages/mentor-laptop.webp", width: 1200, height: 3784 }
    tablet: { src: "/work/lentera-academy-course-website/pages/mentor-tablet.webp", width: 820, height: 5084 }
    mobile: { src: "/work/lentera-academy-course-website/pages/mentor-mobile.webp", width: 480, height: 9662 }
  - page: "Learning paths"
    path: "/paths/"
    summary: "Five three-course paths with a timeline, combined price against the full price, total weeks and hours, monthly instalments and a portfolio list."
    jsonLd: ["EducationalOrganization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]
    laptop: { src: "/work/lentera-academy-course-website/pages/paths-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/lentera-academy-course-website/pages/paths-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/lentera-academy-course-website/pages/paths-mobile.webp", width: 480, height: 11077 }
  - page: "Compare courses"
    path: "/compare/"
    summary: "Side-by-side comparison of up to three courses on price, instalments, promo eligibility, format, length, next start, schedules, projects, tools and ratings, with best values marked."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lentera-academy-course-website/pages/compare-laptop.webp", width: 1200, height: 2415 }
    tablet: { src: "/work/lentera-academy-course-website/pages/compare-tablet.webp", width: 820, height: 3541 }
    mobile: { src: "/work/lentera-academy-course-website/pages/compare-mobile.webp", width: 480, height: 5562 }
  - page: "Enrolment"
    path: "/enroll/?course=data-analytics-fundamentals&cohort=daf-jan27-online"
    summary: "Three-step enrolment: course and cohort, learner details with inline validation, then payment plan, promo code and method, with a live order summary."
    jsonLd: ["EducationalOrganization", "WebSite", "CheckoutPage", "BreadcrumbList"]
    laptop: { src: "/work/lentera-academy-course-website/pages/enroll-laptop.webp", width: 1200, height: 1665 }
    tablet: { src: "/work/lentera-academy-course-website/pages/enroll-tablet.webp", width: 820, height: 2720 }
    mobile: { src: "/work/lentera-academy-course-website/pages/enroll-mobile.webp", width: 480, height: 4521 }
  - page: "Enrolment confirmation"
    path: "/enroll/confirmation/"
    summary: "Reference number, enrolment details, an .ics file for the first live class, a saved welcome checklist and the plain demo notice."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lentera-academy-course-website/pages/confirmation-laptop.webp", width: 1200, height: 1897 }
    tablet: { src: "/work/lentera-academy-course-website/pages/confirmation-tablet.webp", width: 820, height: 3257 }
    mobile: { src: "/work/lentera-academy-course-website/pages/confirmation-mobile.webp", width: 480, height: 5676 }
  - page: "Learner dashboard"
    path: "/learn/"
    summary: "Demo dashboard with the enrolled course, a progress ring and milestones, the next live class with a calendar file, and a lesson checklist saved in localStorage."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList"]
    laptop: { src: "/work/lentera-academy-course-website/pages/learn-laptop.webp", width: 1200, height: 2111 }
    tablet: { src: "/work/lentera-academy-course-website/pages/learn-tablet.webp", width: 820, height: 3659 }
    mobile: { src: "/work/lentera-academy-course-website/pages/learn-mobile.webp", width: 480, height: 6213 }
  - page: "Training for teams"
    path: "/corporate/"
    summary: "Private cohorts, reserved seats and workshops with indicative prices, a four-step process and a validated enquiry form with a demo success state."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList", "Service"]
    laptop: { src: "/work/lentera-academy-course-website/pages/corporate-laptop.webp", width: 1200, height: 5068 }
    tablet: { src: "/work/lentera-academy-course-website/pages/corporate-tablet.webp", width: 820, height: 7766 }
    mobile: { src: "/work/lentera-academy-course-website/pages/corporate-mobile.webp", width: 480, height: 11077 }
  - page: "Blog"
    path: "/blog/"
    summary: "Practical career articles by Lentera mentors with a featured story."
    jsonLd: ["EducationalOrganization", "WebSite", "CollectionPage", "BreadcrumbList", "ItemList", "Blog"]
    laptop: { src: "/work/lentera-academy-course-website/pages/blog-laptop.webp", width: 1200, height: 2688 }
    tablet: { src: "/work/lentera-academy-course-website/pages/blog-tablet.webp", width: 820, height: 3820 }
    mobile: { src: "/work/lentera-academy-course-website/pages/blog-mobile.webp", width: 480, height: 6098 }
  - page: "Article"
    path: "/blog/getting-into-data-analytics/"
    summary: "A long-form article with a table of contents, pull quote, callout, author box and the courses it mentions."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList", "Article", "Person"]
    laptop: { src: "/work/lentera-academy-course-website/pages/article-laptop.webp", width: 1200, height: 6667 }
    tablet: { src: "/work/lentera-academy-course-website/pages/article-tablet.webp", width: 820, height: 9000 }
    mobile: { src: "/work/lentera-academy-course-website/pages/article-mobile.webp", width: 480, height: 11077 }
  - page: "FAQ"
    path: "/faq/"
    summary: "Grouped questions on choosing a course, schedules, payments and career support, with live search and deep-linkable answers."
    jsonLd: ["EducationalOrganization", "WebSite", "WebPage", "BreadcrumbList", "FAQPage"]
    laptop: { src: "/work/lentera-academy-course-website/pages/faq-laptop.webp", width: 1200, height: 3110 }
    tablet: { src: "/work/lentera-academy-course-website/pages/faq-tablet.webp", width: 820, height: 4209 }
    mobile: { src: "/work/lentera-academy-course-website/pages/faq-mobile.webp", width: 480, height: 6468 }
galleryLayout: landscape
cover: "/work/lentera-academy-course-website/interface-preview.png"
coverAlt: "Lentera Academy on a laptop, an iPad and a phone: the home page with the headline Light up your next career step, a glowing lantern illustration, a photo of two learners at a laptop, a course search with a track picker and popular topics, and a card showing the next cohort with seats left."
coverCaption: "Captured from the live demo · Fictional academy, mentors and prices."
sharingImage: "/work/lentera-academy-course-website/interface-preview.png"
---

## The challenge

Working professionals and fresh graduates in Indonesia who want to move into data, design, marketing or engineering usually compare bootcamps through brochures, Instagram posts and WhatsApp chats. Schedules are vague, prices hide behind a consultation call, and it is hard to tell whether an evening cohort fits a full-time job or what an instalment plan will really cost.

A course website that earns trust has to let people narrow a catalogue by what fits their life, show the syllabus week by week and the exact cohort dates in WIB, and state the full price, any early-bird price and every instalment before anyone types a phone number. It also has to make no promises it cannot keep, and be easy for search engines and AI assistants to read.

## What we built

Lentera Academy is a concept website for an online and hybrid academy with studios in Jakarta and Yogyakarta, teaching data analytics, UI/UX design, digital marketing, web development and product management. The academy, mentors, courses, prices, reviews and learner stories are fictional, no enrolment or payment is processed, and the site makes no job or salary guarantee.

- **A catalogue that remembers.** Fourteen courses filtered by track, level, format, duration, price, schedule and hybrid city, with search and sort, all written into the URL so a filtered view can be shared or reloaded
- **Course pages by the week.** An outcome-led hero, prerequisites, a syllabus accordion by week with its projects, mentors, tools, reviews, an FAQ and a sticky enrol bar on phones
- **A cohort picker that drives every link.** Each cohort shows its dates, days and WIB times, place and seats left, and choosing one rewrites every enrol button on the page
- **Prices that add up.** Early-bird prices until a date, pay in full, 3 months at 0 percent or 6 months with a 4 percent service fee, computed from the same function everywhere
- **Compare up to three.** Compare buttons on every course card feed a side-by-side table of price, instalments, promo eligibility, length, schedules, projects and ratings with the best value marked
- **Three-step enrolment.** Course and cohort, learner details with inline validation, then payment plan, promo code and method, with a live order summary and a confirmation that offers an .ics file for the first live class
- **A learner dashboard.** A progress ring, milestones, the next live class with a countdown and a lesson checklist, all kept in the browser

## How it works

### Filters in the URL

Every change in the catalogue form reads the filters, hides cards that do not match, reorders the rest and rewrites the query string with history.replaceState; on load the same parameters tick the boxes again. Self-paced courses stay in schedule results because they fit any schedule, and each active filter becomes a removable chip.

### Cohort sets the link

On a course page a small script listens for changes to the cohort and plan radios and rewrites the query of every enrol link to carry the course, cohort and plan into /enroll/. A schedule filter hides cohorts that do not fit and moves the choice to the first open cohort when the chosen one disappears.

### One pricing module

A pure TypeScript module picks the early-bird price while the demo date is before its deadline, then quotes three plans: 3 monthly payments from Rp 1.000.000 with the total kept at the exact price, and 6 monthly payments from Rp 3.000.000 with a 4 percent fee added to the total. Monthly amounts are rounded to the rupiah while totals are computed once from the price, so the full amount never drifts. LENTERA20 takes 20 percent off self-paced courses only and is refused on a live cohort with a message that points to the early-bird price instead.

### Enrol, then learn

The enrolment form validates each step before moving on, saves the enrolment with a reference in localStorage and hands over to the confirmation, which builds an .ics file for the first live class from the cohort's weekdays in Asia/Jakarta time with a one-hour reminder. The dashboard reads the same enrolment and stores ticked lessons per course, so the progress ring and milestones follow the learner on that device.

## Engineering insights

The site is built so that a learner, a search engine and an AI assistant all read the same courses, dates and prices.

- **One source for every fact.** Courses, cohorts, mentors, paths and FAQ live in TypeScript data files; the pages, a compact catalogue embedded as JSON for the browser scripts, and the text files for AI assistants are all generated from them
- **A fixed demo date.** The site's today is one constant, so seats, early-bird deadlines and countdowns stay coherent on every page
- **Calendar files done properly.** The .ics carries a VTIMEZONE for Asia/Jakarta, escapes text and finds the first class on or after today from the cohort's weekdays, or the next live Q&A for self-paced courses
- **Search and AI discovery.** Every page has a unique title, description and canonical URL, Open Graph tags and one JSON-LD graph with an EducationalOrganization with both studios as Place locations and a WebSite with a SearchAction; course pages add Course with provider, level, offers, AggregateRating and Review, and hasCourseInstance with one CourseInstance per cohort carrying courseMode, a weekly Schedule in Asia/Jakarta, the studio or a VirtualLocation, instructors and seats; the catalogue adds an ItemList, mentors are Person, articles Article and FAQs FAQPage. The sitemap leaves out enrolment, confirmation and the dashboard, which are also noindex, robots.txt disallows them and names the search and AI crawlers, llms.txt lists schedules, prices, instalments, the promo rule, refunds and studios with every key page, and llms-full.txt carries the full course, path, mentor, article and FAQ text
- **Ready for a real launch.** The public demo is set to noindex because the brand is fictional; a client build flips one setting and the same markup becomes indexable

## Design system

A warm, hopeful learning brand built around a lantern and light rays.

- **Colour.** Indigo for actions, links and the brand, sunflower for highlights and the lantern glow, coral for seats left and urgency, mint for progress and success, a lavender page tint, a night footer and ink text
- **Typography.** Sora Variable for headings and Inter Variable for body text, both self-hosted through Fontsource
- **Layouts per device.** On a laptop the catalogue filters sit in a sidebar and enrolment runs beside a live order summary; on an iPad and a phone the filters open as a full-height sheet, the summary moves out of the side column and a sticky enrol bar keeps the price and the next step in reach
- **Components.** Course cards with a Compare toggle, a syllabus accordion, cohort option cards with seat bars, plan cards, a three-step stepper, progress rings and one 24 px icon set with SVG characters, with visible focus states, headings focused on each step change and motion that stops when the device asks for reduced motion

## Where this fits

Bootcamps, training centres, language schools, professional associations and corporate academies can use the same pattern: a catalogue people can filter and share, schedules in plain local time, prices and instalments that add up, and enrolment that never hides a rule. See our [website development](/services/website-development) and [web apps](/services/web-apps) services, browse more [work](/work), or [talk to us about your course website](/contact).
