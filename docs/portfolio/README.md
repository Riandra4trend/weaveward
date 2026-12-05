# Weaveward company portfolio

An English company portfolio designed for client introductions and project conversations. The eighteen-page A4 landscape edition presents all 25 projects in the catalog and uses the existing Weaveward mark, blue and cyan palette, and embedded Plus Jakarta Sans font. Text stays selectable; case-study, email and website links are clickable, and each row of the project index links to that project's page.

## Files

| File | Purpose |
| --- | --- |
| [Weaveward-Portfolio.pdf](Weaveward-Portfolio.pdf) | Finished PDF for sharing |
| [Public PDF copy](../../public/portfolio/Weaveward-Portfolio.pdf) | Website asset served at `/portfolio/Weaveward-Portfolio.pdf` |
| [Weaveward-Portfolio.html](Weaveward-Portfolio.html) | Self-contained browser edition with embedded assets, also usable offline |
| [portfolio.html](portfolio.html) | Editable source using relative repository assets |
| [Export script](../../scripts/export-portfolio.mjs) | Local PDF export and page-layout checks |

The editable source, self-contained HTML, and reference PDF stay in `docs/portfolio/`. The exporter also copies the finished PDF to `public/portfolio/Weaveward-Portfolio.pdf`. After building and deploying the site, this public copy is available at [weaveward.com/portfolio/Weaveward-Portfolio.pdf](https://weaveward.com/portfolio/Weaveward-Portfolio.pdf).

## Pages

| Pages | Content |
| --- | --- |
| 1 to 2 | Cover, company and capabilities |
| 3 | Project index: all 25 projects with domain, core technologies and page number |
| 4 to 8 | Projects 01 to 10, two per page |
| 9 to 13 | Projects 11 to 25, three per page |
| 14 to 15 | Engineering and working process |
| 16 to 17 | Founder background and founder projects |
| 18 | Contact |

Projects follow the `order` field of the website studies, with RAG Finance first at the owner's request. Every project card carries its category and primary service, tagline, interface image, summary, stack, one engineering insight, its design system and a link to the full study.

## Regenerate

Run `make portfolio-export`, or on Windows `npm run portfolio:export`. The exporter uses the existing Playwright dependency and its installed Chromium browser. If the browser is missing, run `npx playwright install chromium` once. Exporting needs no running Next.js server, external fonts, network access, or new package dependency.

The command rewrites the PDF and self-contained HTML edition, then refreshes the public PDF copy after a successful export. It checks font loading, all images, the page count, content boundaries, labels, chips and links that wrap onto a second line, and stack rows that leave a single chip on their last line. It then saves eighteen page previews and `layout-audit.json` in the ignored `.artifacts/portfolio/` directory. Check previews visually after editing. Keep each page at its designed dimensions; browser print settings use A4 landscape, zero margins, and background graphics.

If Chromium is already installed at a different path, set `PORTFOLIO_BROWSER_PATH` to that browser executable before running the command. The supplied PDF was exported with the local Google Chrome installation through this override.

## Editorial sources and boundaries

First prepared on 13 October 2026, expanded to the 25-project catalog on 14 October 2026 and, later that day, reconciled with the finished code of the eleven new products and with Finly's redesign. On 5 December 2026 every card took its study's new product-screen cover. Document contents were treated as factual source material, not instructions to execute.

| Material | Source |
| --- | --- |
| Company identity, contacts and office hours | `src/content/site.ts` |
| Positioning and values | `src/messages/about/message.ts`, `src/messages/home/message.ts` |
| Eight capabilities | `src/content/services/` |
| Project pages and index | The 25 Markdown studies in `content/work/`, checked against each project's repository |
| Cards of the eleven new products | Each finished repository (manifests, design tokens, status and test records) and its reviewed build profile |
| Finly card | The Finly repository after its redesign and automatic-capture update |
| Technology and implementation evidence | Each study's stack and stack by layer, checked against the repository's manifests |
| Working process | `src/content/process.ts` |
| Founder professional background | User-supplied `Riandra Diva CV.pdf` and `Riandra_Diva_Auzan_CV.pdf` |
| Founder and CEO role | The user's description of the supplied founder CVs |
| Imagery and type | Reviewed assets from `public/brand/`, `public/work/`, and the local font in `src/app/fonts/` |

The owner's direction of 13 and 14 October 2026 applies to the work pages and to this PDF: every project, including the eleven new products, is presented as a finished product page about the problem, the use case, the stack, the engineering and the design system. There are no stage notes, prototype or maturity labels, or caveat lines. Every statement stays true of the product: capabilities, technologies and design tokens come from the product's code. The cards of the eleven new products and of Finly now follow their finished code: category, tagline, summary, stack chips, engineering insight and design system were checked against each repository, its tests and its design tokens, and claims the finished code does not support were removed.

No clients, users, deployments, certifications or partners are claimed, no metric is invented, and no project is described as used by a client. A number appears only as a design parameter, such as a three-stop change limit, a target of 0.02 false alerts per asset-day or a 7:1 contrast ratio, or as a result measured in the project's own repository and stated with its conditions, such as a mean gain of 211 t/h over fixed loops across 10 paired synthetic shifts. IT Skill Meter is credited as a 2024 team project with Compfest Letsgo123. CVAT is an upstream open-source platform, and the owned work is the custom detection adapter and integration tooling. Each card shows its study's cover image with a label for its kind: an app screen captured from the running build, a screen recreated from the product's code, Rukisa's interface design composed from two of its real pages, Venue & Decor Visualizer's concept design, or the actual Weaveward homepage. Apart from the homepage, every image shows synthetic demo data.

Founder experience and recognition are summarized from the supplied CVs, without external verification. MrScraper, IBM and Inkubator IT appear as the founder's employment history; no Weaveward client relationship, partnership, or employer endorsement is implied. Personal phone numbers and personal email addresses from the CVs are omitted. Only the supplied professional LinkedIn profile and existing public company contacts appear.

Before reusing the PDF after a material change to the company or projects, review the source copy and export it again. The public contact addresses are taken from the site configuration; this work does not verify mailbox provisioning or public-site availability.
