---
title: "Weaveward: company website and enquiries"
slug: weaveward-company-website
project: "Weaveward company website"
summary: "A responsive technology company website connecting clear service pages, relevant project evidence and a consent-based enquiry workflow."
client: "Internal product"
industry: "Technology and professional services"
services: [web-apps, business-systems]
year: 2026
status: "Prototype"
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Markdown", "Zod", "Cloudflare Workers", "Cloudflare D1"]
results: []
featured: false
order: 70
evidence: ["README.md", "package.json", "src/app/page.tsx", "src/app/services/[slug]/page.tsx", "src/app/industries/[slug]/page.tsx", "src/app/work/[slug]/page.tsx", "src/app/contact/page.tsx", "src/app/api/leads/route.ts", "src/lib/leads.ts", "src/lib/content.ts", "scripts/generate-content.mts", "src/content/site.ts", "src/content/metadata.ts"]
cover: "/work/weaveward-company-website/interface-preview.svg"
coverAlt: "Weaveward company website interface illustration using synthetic demo data."
coverCaption: "Interface illustration · Demo data. Not an application screenshot."
sharingImage: "/work/weaveward-company-website/interface-preview.png"
---

## The challenge

A company website has to answer practical questions quickly: what does the team build, which work is relevant, how does a project begin and how can a visitor get in touch?

Those questions need a coherent experience across desktop and mobile, with real project context and an enquiry form that gives an honest confirmation.

## What we built

The Weaveward website brings the company profile and enquiry journey into one consistent design.

- **Clear service discovery.** Seven service areas and industry pages connect business problems to concrete deliverables and related work.
- **Project evidence.** Portfolio pages explain each internal project's purpose, implementation and maturity, with transparent context around simulations and historical measurements.
- **A consistent brand system.** Responsive navigation, typography, blue and cyan brand elements and reusable components keep the experience coherent across pages.
- **Readable existing insights.** The established Markdown article library is reused with search, filters, readable detail pages and source-generated content.
- **Consent-based enquiries.** Server validation, request checks and rate limiting protect a contact workflow that stores an enquiry before showing its reference.
- **A foundation for hosting.** Static content generation, canonical metadata, social previews, sitemap and RSS support discovery; the deployment preparation supports Node or Cloudflare Workers with durable lead storage.

## A useful enquiry receipt

An enquiry is saved privately before an email notification is attempted. The confirmation reflects the saved request; it does not claim an email arrived when delivery is unavailable.

Company contact details are controlled in one configuration source. Blank details remain hidden until the real business information is supplied.

## Project status

This is the internal company website implementation. It demonstrates the company pages, content workflow and lead-capture backend; it is not presented as a third-party client engagement.

A public launch depends on the real company details, production domain, durable database configuration and owner review of the draft legal texts. An authenticated content-management system and lead inbox are outside this version. No traffic, conversion uplift or production deployment is claimed.

## Where this approach fits

Professional-service businesses need a website that makes their offering understandable and gives interested visitors a clear next step. Explore our [web applications](/services/web-apps) and [business systems](/services/business-systems), or [discuss your company website](/contact).
