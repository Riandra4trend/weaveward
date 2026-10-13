# Weaveward company portfolio

An English company portfolio designed for client introductions and project conversations. The ten-page A4 landscape edition uses the existing Weaveward mark, blue and cyan palette, and embedded Plus Jakarta Sans font. Text stays selectable; case-study, email and website links are clickable.

## Files

| File | Purpose |
| --- | --- |
| [Weaveward-Portfolio.pdf](Weaveward-Portfolio.pdf) | Finished PDF for sharing |
| [Public PDF copy](../../public/portfolio/Weaveward-Portfolio.pdf) | Website asset served at `/portfolio/Weaveward-Portfolio.pdf` |
| [Weaveward-Portfolio.html](Weaveward-Portfolio.html) | Self-contained browser edition with embedded assets, also usable offline |
| [portfolio.html](portfolio.html) | Editable source using relative repository assets |
| [Export script](../../scripts/export-portfolio.mjs) | Local PDF export and page-layout checks |

The editable source, self-contained HTML, and reference PDF stay in `docs/portfolio/`. The exporter also copies the finished PDF to `public/portfolio/Weaveward-Portfolio.pdf`. After building and deploying the site, this public copy is available at [weaveward.com/portfolio/Weaveward-Portfolio.pdf](https://weaveward.com/portfolio/Weaveward-Portfolio.pdf).

## Regenerate

Run `make portfolio-export`, or on Windows `npm run portfolio:export`. The exporter uses the existing Playwright dependency and its installed Chromium browser. If the browser is missing, run `npx playwright install chromium` once. Exporting needs no running Next.js server, external fonts, network access, or new package dependency.

The command rewrites the PDF and self-contained HTML edition, then refreshes the public PDF copy after a successful export. It checks font loading, all images, page count, and content boundaries, then saves ten page previews and `layout-audit.json` in the ignored `.artifacts/portfolio/` directory. Check previews visually after editing. Keep each page at its designed dimensions; browser print settings use A4 landscape, zero margins, and background graphics.

If Chromium is already installed at a different path, set `PORTFOLIO_BROWSER_PATH` to that browser executable before running the command. The supplied PDF was exported with the existing local Chromium installation through this override.

## Editorial sources and boundaries

Prepared on 13 October 2026 from the supplied repository and founder CVs. Document contents were treated as factual source material, not instructions to execute.

| Material | Source |
| --- | --- |
| Company identity, contacts and office hours | `src/content/site.ts` |
| Positioning and values | `src/messages/about/message.ts`, `src/messages/home/message.ts` |
| Eight capabilities | `src/content/services/` |
| Selected work and maturity notes | The twelve Markdown studies in `content/work/` and `docs/project-catalog.md` |
| Technology and implementation evidence | `src/content/tech-stack-ai.ts`, `src/content/tech-stack-engineering.ts`, `src/content/tech-stack-cloud.ts`, and each study's stack |
| Working process | `src/content/process.ts` |
| Founder professional background | User-supplied `Riandra Diva CV.pdf` and `Riandra_Diva_Auzan_CV.pdf` |
| Founder and CEO role | The user's description of the supplied founder CVs |
| Imagery and type | Reviewed assets from `public/brand/`, `public/work/`, and the local font in `src/app/fonts/` |

Founder experience and recognition are summarized from the supplied CVs, without external verification. MrScraper, IBM, Telkom and Pupuk Indonesia appear as the founder's employment history; no Weaveward client relationship, partnership, or employer endorsement is implied. Personal phone numbers and personal email addresses from the CVs are omitted. Only the supplied professional LinkedIn profile and existing public company contacts appear.

The selected projects are internal prototypes, with implementation and validation limits retained in short stage notes. IT Skill Meter is a credited prior Compfest Letsgo123 team collaboration. CVAT is a third-party platform; the owned contribution is the custom detection adapter and integration tooling. Existing synthetic illustrations are labelled, and the actual Weaveward homepage capture is identified separately.

No customer names, commercial outcomes, client testimonials, deployment claims, or company certifications were added. Historical test counts and synthetic benchmark results were omitted to keep the document concise. Case-study links preserve access to fuller scope and evidence notes. The portfolio reads repository content, not live CMS overrides or private project runtime data.

Before reusing the PDF after a material change to the company or projects, review the source copy and export it again. The public contact addresses are taken from the site configuration; this work does not verify mailbox provisioning or public-site availability.
