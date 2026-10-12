# SEO content audit

Reviewed 12 October 2026 against the repository's bundled Markdown content. The library now contains **111 articles: 39 preserved originals and 72 new guides**. The 12 portfolio case studies were included in local-link validation. No application build, remote publication or runtime CMS data mutation was performed as part of this content audit.

## Results

| Check | Actual result |
| --- | --- |
| New planned articles | 72 of 72 present |
| Existing articles preserved | All 39 SHA-256 hashes match the pre-expansion baseline |
| Article filenames and frontmatter slugs | 111 valid, matching, unique URL slugs |
| New titles | 44-60 characters; no duplicate titles |
| New excerpts | 132-160 characters |
| Substantive body length | 505-644 words per new article |
| New keyword intents | 72 distinct long-tail keywords |
| Publication and update dates | Publication dates redistributed at the owner’s request between 2024-01-08 and 2026-10-07: one article per day, weekdays only, no date before a cited source or fact; `updated` stays 2026-10-12 |
| Tags | Three meaningful tags per new article |
| Source references | 2-3 distinct primary-source URLs per new article; 77 distinct URLs across the expansion |
| Related reading | Two distinct existing article links per new article |
| Service links | Every new article links to its declared, valid service |
| Thumbnail | Every new article uses the existing /brand/social.png asset with descriptive alternative text |
| Rendered article covers | The content loader replaces that source fallback with the matching category illustration; ten lightweight PNG covers are available |
| Sitewide taxonomy | 10 categories and 350 unique normalised tag slugs across all 111 articles |
| Local content links | 514 checked across 111 articles and 12 case studies; zero unresolved URL paths or assets |
| Exact paragraph repetition | No repeated substantive body paragraph of 40 or more words across the 72 additions |
| Encoding | No replacement characters or the checked UTF-8 corruption patterns in new articles |
| Outstanding content issues | None found by the checks described here |

Body counts exclude frontmatter, URL strings, Markdown punctuation, reference sections and standalone related-reading/service CTA paragraphs. Inline citation labels and headings remain part of the readable body. Counts are an editorial completeness check; Google does not prescribe a preferred word count for ranking. See [Google's people-first guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

Five initially short bodies were expanded with distinct practical examples concerning offline storage pressure, notification escalation, account recovery, metric denominators and production-event walkthroughs. Twelve newly written articles received meaningful three-tag sets. Three new excerpts were shortened to the agreed range. These corrections did not modify any original article.

## Source and editorial review

References use primary documentation, standards and original research. The source families include Google Search Central and Search Console, W3C, OWASP, NIST, PostgreSQL, OpenAPI, RFCs, official Android and Flutter documentation, Cloudflare, Microsoft, AWS, GS1, HL7, MTConnect, OpenCV, ONNX Runtime and relevant product maintainers. The foundational RAG article also cites the original research paper. Each article's own inline links or reference section records its specific sources.

Examples are hypothetical planning scenarios, not claims about Weaveward customer results. Guides distinguish demonstrations, evaluation and operational rollout. Legal, medical and financial topics address software workflows and qualified review rather than supplying professional determinations. No new page invents a human author identity, client performance statistics or guaranteed search results.

The 2025 trends guide is an explicit retrospective and stays dated October 2026. The other 71 new guides were given earlier publication dates at the owner’s request; `dateModified` and sitemap `lastmod` still report 12 October 2026, the actual last edit. Dates should change after a substantive editorial update, not merely after another deployment. [Google's Article guidance](https://developers.google.com/search/docs/appearance/structured-data/article) supports keeping structured metadata aligned with visible article facts; rich-result appearance and ranking are not guaranteed.

## Validation scope

Frontmatter was parsed with the repository's gray-matter dependency. The planned slug set, keyword uniqueness, valid service membership, dates, tag counts and asset existence were checked from source. SHA-256 comparisons used the original 39-file baseline captured before the expansion.

Local links were parsed as Markdown links and images with unified, remark-parse and remark-gfm. Destinations were compared with existing page routes, article and case-study slugs, service and industry inventories, category/tag slugs and public assets. This source check confirms local URL paths; it does not claim exhaustive browser testing, anchor verification or future availability of external sites. Deployed runtime pages, generated manifests, sitemap output and CMS-created articles belong to the application release checks.

The [editorial plan](seo-editorial-plan.md) records all 72 topics and buyer intents. Ongoing ownership should include source-link review, factual updates, meaningful publication dates and retirement of obsolete content. Neither publication volume nor this audit guarantees indexing, ranking or traffic.

## Per-article completeness

| New article | Body words | Distinct primary sources | Related articles |
| --- | ---: | ---: | ---: |
| [agile-vs-waterfall](../content/articles/agile-vs-waterfall.md) | 515 | 2 | 2 |
| [ai-agents-explained](../content/articles/ai-agents-explained.md) | 543 | 2 | 2 |
| [ai-insurance-claims-processing](../content/articles/ai-insurance-claims-processing.md) | 518 | 2 | 2 |
| [api-integration-guide](../content/articles/api-integration-guide.md) | 506 | 2 | 2 |
| [booking-reservation-system-features](../content/articles/booking-reservation-system-features.md) | 532 | 2 | 2 |
| [computer-vision-quality-control](../content/articles/computer-vision-quality-control.md) | 505 | 2 | 2 |
| [core-web-vitals-explained](../content/articles/core-web-vitals-explained.md) | 522 | 2 | 2 |
| [data-driven-decision-making](../content/articles/data-driven-decision-making.md) | 548 | 2 | 2 |
| [data-quality-dashboards](../content/articles/data-quality-dashboards.md) | 548 | 2 | 2 |
| [data-warehouse-beginners-guide](../content/articles/data-warehouse-beginners-guide.md) | 533 | 2 | 2 |
| [digital-transformation-roi](../content/articles/digital-transformation-roi.md) | 511 | 2 | 2 |
| [digital-transformation-trends-2025](../content/articles/digital-transformation-trends-2025.md) | 546 | 2 | 2 |
| [edge-ai-computer-vision](../content/articles/edge-ai-computer-vision.md) | 553 | 2 | 2 |
| [evaluate-ai-accuracy-before-deployment](../content/articles/evaluate-ai-accuracy-before-deployment.md) | 534 | 2 | 2 |
| [face-recognition-attendance](../content/articles/face-recognition-attendance.md) | 524 | 2 | 2 |
| [fixed-price-vs-time-and-materials](../content/articles/fixed-price-vs-time-and-materials.md) | 533 | 2 | 2 |
| [generative-ai-use-cases-business](../content/articles/generative-ai-use-cases-business.md) | 537 | 2 | 2 |
| [how-to-choose-a-software-house](../content/articles/how-to-choose-a-software-house.md) | 534 | 2 | 2 |
| [hr-payroll-system-automation](../content/articles/hr-payroll-system-automation.md) | 511 | 2 | 2 |
| [inventory-management-system-features](../content/articles/inventory-management-system-features.md) | 521 | 2 | 2 |
| [kpi-dashboards-for-executives](../content/articles/kpi-dashboards-for-executives.md) | 518 | 2 | 2 |
| [mobile-app-maintenance](../content/articles/mobile-app-maintenance.md) | 516 | 2 | 2 |
| [multi-warehouse-inventory-sync](../content/articles/multi-warehouse-inventory-sync.md) | 521 | 2 | 2 |
| [mvp-guide-launch-in-90-days](../content/articles/mvp-guide-launch-in-90-days.md) | 522 | 2 | 2 |
| [nextjs-for-business-websites](../content/articles/nextjs-for-business-websites.md) | 539 | 2 | 2 |
| [pos-system-build-or-buy](../content/articles/pos-system-build-or-buy.md) | 519 | 2 | 2 |
| [ppe-detection-safety-monitoring](../content/articles/ppe-detection-safety-monitoring.md) | 520 | 2 | 2 |
| [predictive-analytics-sales-forecasting](../content/articles/predictive-analytics-sales-forecasting.md) | 525 | 2 | 2 |
| [prompt-engineering-for-teams](../content/articles/prompt-engineering-for-teams.md) | 536 | 2 | 2 |
| [real-time-dashboards](../content/articles/real-time-dashboards.md) | 512 | 2 | 2 |
| [retail-cctv-analytics](../content/articles/retail-cctv-analytics.md) | 533 | 2 | 2 |
| [sales-dashboard-guide](../content/articles/sales-dashboard-guide.md) | 516 | 2 | 2 |
| [software-requirements-document-template](../content/articles/software-requirements-document-template.md) | 544 | 2 | 2 |
| [ui-ux-design-principles-conversions](../content/articles/ui-ux-design-principles-conversions.md) | 518 | 2 | 2 |
| [uu-pdp-compliance-apps](../content/articles/uu-pdp-compliance-apps.md) | 524 | 2 | 2 |
| [voice-ai-call-centers](../content/articles/voice-ai-call-centers.md) | 517 | 2 | 2 |
| [website-redesign-without-losing-seo](../content/articles/website-redesign-without-losing-seo.md) | 515 | 2 | 2 |
| [website-security-checklist](../content/articles/website-security-checklist.md) | 524 | 2 | 2 |
| [what-is-computer-vision](../content/articles/what-is-computer-vision.md) | 516 | 2 | 2 |
| [what-is-rag](../content/articles/what-is-rag.md) | 529 | 2 | 2 |
| [workflow-automation](../content/articles/workflow-automation.md) | 626 | 3 | 2 |
| [website-accessibility-audit-business](../content/articles/website-accessibility-audit-business.md) | 631 | 2 | 2 |
| [secure-contact-form-lead-capture](../content/articles/secure-contact-form-lead-capture.md) | 641 | 3 | 2 |
| [cloudflare-workers-nextjs-deployment](../content/articles/cloudflare-workers-nextjs-deployment.md) | 616 | 3 | 2 |
| [article-schema-company-blog](../content/articles/article-schema-company-blog.md) | 644 | 2 | 2 |
| [search-console-launch-checklist](../content/articles/search-console-launch-checklist.md) | 632 | 3 | 2 |
| [website-content-migration-plan](../content/articles/website-content-migration-plan.md) | 636 | 3 | 2 |
| [b2b-service-page-content](../content/articles/b2b-service-page-content.md) | 637 | 2 | 2 |
| [software-discovery-workshop](../content/articles/software-discovery-workshop.md) | 594 | 2 | 2 |
| [acceptance-criteria-business-software](../content/articles/acceptance-criteria-business-software.md) | 593 | 2 | 2 |
| [software-maintenance-service-levels](../content/articles/software-maintenance-service-levels.md) | 568 | 2 | 2 |
| [vendor-handover-checklist](../content/articles/vendor-handover-checklist.md) | 562 | 2 | 2 |
| [api-webhook-reliability](../content/articles/api-webhook-reliability.md) | 574 | 2 | 2 |
| [role-based-access-control-business-apps](../content/articles/role-based-access-control-business-apps.md) | 539 | 2 | 2 |
| [database-backup-restore-plan](../content/articles/database-backup-restore-plan.md) | 512 | 2 | 2 |
| [offline-first-field-service-app](../content/articles/offline-first-field-service-app.md) | 560 | 2 | 2 |
| [mobile-push-notification-strategy](../content/articles/mobile-push-notification-strategy.md) | 545 | 2 | 2 |
| [secure-mobile-authentication](../content/articles/secure-mobile-authentication.md) | 561 | 2 | 2 |
| [dashboard-metric-definitions](../content/articles/dashboard-metric-definitions.md) | 555 | 2 | 2 |
| [manufacturing-production-dashboard](../content/articles/manufacturing-production-dashboard.md) | 552 | 2 | 2 |
| [warehouse-barcode-traceability](../content/articles/warehouse-barcode-traceability.md) | 505 | 2 | 2 |
| [restaurant-kitchen-order-workflow](../content/articles/restaurant-kitchen-order-workflow.md) | 517 | 2 | 2 |
| [clinic-appointment-workflow-software](../content/articles/clinic-appointment-workflow-software.md) | 575 | 2 | 2 |
| [insurance-claim-review-workbench](../content/articles/insurance-claim-review-workbench.md) | 557 | 2 | 2 |
| [retail-stockout-alert-workflow](../content/articles/retail-stockout-alert-workflow.md) | 575 | 2 | 2 |
| [logistics-route-change-approval](../content/articles/logistics-route-change-approval.md) | 592 | 2 | 2 |
| [document-ai-human-review](../content/articles/document-ai-human-review.md) | 602 | 2 | 2 |
| [rag-evaluation-business-questions](../content/articles/rag-evaluation-business-questions.md) | 593 | 2 | 2 |
| [ai-agent-tool-permissions](../content/articles/ai-agent-tool-permissions.md) | 588 | 2 | 2 |
| [camera-analytics-pilot-plan](../content/articles/camera-analytics-pilot-plan.md) | 551 | 2 | 2 |
| [digital-twin-layout-simulation](../content/articles/digital-twin-layout-simulation.md) | 580 | 2 | 2 |
| [software-total-cost-of-ownership](../content/articles/software-total-cost-of-ownership.md) | 577 | 2 | 2 |
