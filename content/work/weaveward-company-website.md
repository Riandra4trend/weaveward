---
title: "A clearer path from capability to conversation."
slug: weaveward-company-website
project: "Weaveward"
summary: "A responsive company website connecting clear service pages, relevant project evidence, and a consent-based enquiry workflow."
client: "Internal product"
industry: "Technology and professional services"
services: [web-apps, business-systems]
year: 2026
status: "Prototype"
stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Markdown", "Zod", "Cloudflare Workers", "Cloudflare D1"]
results: []
featured: false
order: 70
evidence: ["README.md", "package.json", "src/app/page.tsx", "src/app/services/[slug]/page.tsx", "src/app/industries/[slug]/page.tsx", "src/app/work/[slug]/page.tsx", "src/app/contact/page.tsx", "src/app/api/leads/route.ts", "src/lib/leads/submit-lead.ts", "src/lib/content/index.ts", "scripts/generate-content.mts", "src/content/site.ts", "src/content/metadata.ts"]
cover: "/work/weaveward-company-website/interface-preview.png"
coverAlt: "Actual locally captured Weaveward homepage with its service introduction and woven W brand visual."
coverCaption: "Actual Weaveward homepage · Captured locally without visitor or enquiry data."
sharingImage: "/work/weaveward-company-website/interface-preview.png"
---

## The challenge

A company website has to answer practical questions quickly: what does the team build, which work is relevant, how does a project begin and how can a visitor get in touch?

Those questions need a coherent experience across desktop and mobile, with real project context and an enquiry form that gives an honest confirmation.

## What we built

The Weaveward website brings the company profile and enquiry journey into one consistent design.

- **Clear service discovery.** Eight service areas, including monthly Dedicated Development Teams, and industry pages connect business problems to concrete deliverables and related work
- **Project evidence.** Portfolio pages explain each internal project's purpose, implementation and maturity, with transparent context around simulations and historical measurements
- **A consistent brand system.** Responsive navigation, typography, blue and cyan brand elements and reusable components keep the experience coherent across pages
- **A growing insights library.** The established 39 Markdown articles are preserved, with 72 new practical guides, search, filters, category illustrations and readable detail pages
- **An owner publishing workspace.** A protected CMS supports Markdown editing, sanitized preview, thumbnail uploads, private drafts and immediate publication. Published changes appear in the blog, sitemap and RSS without rebuilding the website
- **Consent-based enquiries.** Server validation, request checks and rate limiting protect a contact workflow that stores an enquiry before showing its reference
- **A foundation for hosting.** Canonical metadata, social previews, sitemap and RSS support discovery. Company and project content uses build generation, while articles publish at request time. Node or Cloudflare Workers can use durable lead and CMS storage

## How it works

### Saved before notification

An enquiry is saved privately before an email notification is attempted. The confirmation reflects the saved request; it does not claim an email arrived when delivery is unavailable.

### One source for contact details

Company contact details are controlled in one configuration source. Blank details remain hidden until the real business information is supplied.

## Current stage

This is the internal company website implementation. It demonstrates the company pages, content workflow and lead-capture backend; it is not presented as a third-party client engagement.

A public launch depends on the real company details, production domain, durable database configuration and owner review of the draft legal texts. The owner CMS is implemented; an authenticated lead inbox is outside this version. No traffic, conversion uplift or public production deployment is claimed.

## Where this fits

Professional-service businesses need a website that makes their offering understandable and gives interested visitors a clear next step. Explore our [web applications](/services/web-apps) and [business systems](/services/business-systems), or [discuss your company website](/contact).
