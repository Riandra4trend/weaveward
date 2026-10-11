# Project catalog

Owner record updated 12 October 2026. The source inventory covers twelve folders under `C:\Users\riand\Project\AI`: eleven owned products or integrations and one upstream CVAT checkout. The website includes those eleven cases plus IT Skill Meter, a credited prior team project.

The five existing private GitHub repositories keep their original URLs and local changes. All six additional repositories are now **PRIVATE**, with their reviewed source revisions pushed to `main` and remote commits verified against the local source.

## Local projects and repositories

| Exact local folder | Portfolio case | GitHub repository | Publication record |
| --- | --- | --- | --- |
| AI Venue & Event Decor Visualizer | [Venue & Event Decor Visualizer](../content/work/ai-venue-event-decor-visualizer.md) | [Riandra4trend/ai-venue-event-decor-visualizer](https://github.com/Riandra4trend/ai-venue-event-decor-visualizer) | New PRIVATE repository — main push verified |
| coach-AI | [Football Coach AI](../content/work/football-coach-ai.md) | [Riandra4trend/coach-AI](https://github.com/Riandra4trend/coach-AI) | Existing PRIVATE repository — unchanged |
| Customer-Service | [AI Customer Service Platform](../content/work/ai-customer-service-platform.md) | [Riandra4trend/Customer-Service](https://github.com/Riandra4trend/Customer-Service) | Existing PRIVATE repository — unchanged |
| cvat | Upstream dependency of the ball auto-labelling case; no separate owned case | [cvat-ai/cvat](https://github.com/cvat-ai/cvat) | Upstream checkout — own publication skipped |
| cvat-ball-autolabel | [Ball Auto-Labelling for CVAT](../content/work/ball-auto-labelling-cvat.md) | [Riandra4trend/cvat-ball-autolabel](https://github.com/Riandra4trend/cvat-ball-autolabel) | New PRIVATE repository — main push verified |
| Finly | [Finly](../content/work/finly-personal-finance-split-bill-app.md) | [Riandra4trend/finly](https://github.com/Riandra4trend/finly) | Existing PRIVATE repository — unchanged |
| Insurance Automated Claim Processing | [Claim Triage](../content/work/motor-insurance-claim-triage.md) | [Riandra4trend/insurance-automated-claim-processing](https://github.com/Riandra4trend/insurance-automated-claim-processing) | New PRIVATE repository — main push verified |
| Logistics Intelligent | [Logistics Intelligent](../content/work/last-mile-delivery-fleet-optimization.md) | [Riandra4trend/logistics-intelligent](https://github.com/Riandra4trend/logistics-intelligent) | New PRIVATE repository — main push verified |
| RAG-Finance | [RAG Finance](../content/work/finance-tax-regulatory-research-assistant.md) | [Riandra4trend/RAG-Finance](https://github.com/Riandra4trend/RAG-Finance) | Existing PRIVATE repository — unchanged |
| Retail CCTV AI | [Store & Workforce Vision](../content/work/retail-cctv-ai.md) | [Riandra4trend/retail-cctv-ai](https://github.com/Riandra4trend/retail-cctv-ai) | Existing PRIVATE repository — unchanged |
| Spatial Digital Twin | [Spatial Digital Twin](../content/work/spatial-digital-twin.md) | [Riandra4trend/spatial-digital-twin](https://github.com/Riandra4trend/spatial-digital-twin) | New PRIVATE repository — main push verified |
| Weaveward | [Weaveward company website](../content/work/weaveward-company-website.md) | [Riandra4trend/weaveward](https://github.com/Riandra4trend/weaveward) | New PRIVATE repository — main push verified |

CVAT belongs to its upstream authors. The owned contribution is the detector adapter, tiling and deployment workflow in `cvat-ball-autolabel`; CVAT, pretrained models and their licences remain separately attributed.

## Prior team project: IT Skill Meter

[IT Skill Meter's case](../content/work/it-skill-meter-ai-interview-practice.md) is a 2024 Compfest Letsgo123 team collaboration, with Riandra credited alongside teammates. It is neither an owned local-folder project nor a commissioned Weaveward client engagement.

- [Team web application and credits](https://github.com/compfest-letsgo123/it-skill-meter)
- [Team retrieval service](https://github.com/compfest-letsgo123/rag-it-skill-meter)
- [Team data collection tool](https://github.com/compfest-letsgo123/webcrawler-it-skill-meter)
- [Riandra's existing public fork](https://github.com/Riandra4trend/it-skill-meter)
- [Hosted web page](https://cfletsgo123.netlify.app/)

The hosted landing page was reachable during the review. A complete live interview, provider connectivity and feedback quality were not verified.

**Owner security follow-up:** the public team retrieval repository's [`main.py`, line 25](https://github.com/compfest-letsgo123/rag-it-skill-meter/blob/master/main.py#L25) contains a hardcoded `LANGCHAIN_API_KEY`. Its value is intentionally omitted here and from the public portfolio. The repository metadata confirms the `master` default branch. If active, the responsible owner should rotate or revoke it, move configuration to a private environment and review repository history. This finding belongs in the private owner record, not the public case narrative.

## Source boundaries and preserved work

Publishable source includes application code, manifests and lockfiles, migrations, documentation, tests, configuration templates with placeholder values, and reviewed assets with appropriate attribution. Source inspection does not establish redistribution rights for every third-party file.

Real configuration and runtime material are excluded: `.env` / `.dev.vars`, credentials and signing keys, databases, uploads, lead records, financial documents, claim documents, customer conversations, real camera or training footage, tracked-person information, logs and browser traces. Dependency environments, caches, build output, local assistant state and downloaded binaries/model weights are also excluded. Reviewed bundled OpenCV classifier archives with licence headers are an explicit source exception, not permission to include arbitrary model downloads.

The public website uses original interface illustrations labelled as illustrations, plus reviewed synthetic demo assets with clear captions. These do not represent real customer data or verified live application screenshots.

Existing repository URLs, branches and working changes are preserved. The initial read-only inventory recorded local changes in Finly, RAG-Finance and Retail CCTV AI; they were not reset, committed or republished by the new-repository preparation. Ahead/behind data in that inventory came from existing tracking refs, without a fetch.

The preparation report records clean source snapshots, initial commits and full staged secret scans with no unresolved findings for the five new application repositories outside Weaveward. The publication record confirms PRIVATE visibility and matching remote `main` revisions: Venue `9ab58ccb`, CVAT adapter `04c2af5e`, Claim Triage `a6b6a030`, Logistics `bc4c98ff` and Spatial Digital Twin `7aded45c`. Weaveward's 173-file source snapshot also passed the full secret scan, and its initial company-profile revision `5f610588` was pushed and verified in the sixth private repository. Subsequent publication-record changes are committed on the same `main` branch. These are source-publication checks, not application deployment checks.

Weaveward passed its Cloudflare build, production browser checks at desktop and mobile widths, automated accessibility checks, content-link audit and lead-storage tests. The exact commands and deployment prerequisites are in [the README](../README.md).

## Evidence and limits

The portfolio descriptions were checked against actual README files, package manifests, routes and domain services. The source audit did not launch every application or rerun every project's tests. Native-device paths, GPU models, external integrations and production usage remain unverified where the case says so. Historical benchmark numbers retain their synthetic/demo conditions; no client results or production status are invented.

Local audit records are retained in the ignored `.artifacts` directory:

- `project-git-inventory.json`: exact folders, original remotes, visibility and preservation baseline.
- `project-content-group-a.json` and `project-content-group-b.json`: implementation evidence, maturity and asset exclusions.
- `prepared-publications.json`: prepared source commits and scan evidence for the five new application repositories.
- `published-projects.json`: verified private repository URLs, `main` branches and exact pushed revisions for those five repositories.
- `weaveward-staged-scan.json` and `published-weaveward.json`: reviewed website source and verified private publication.

These local reports, private source snapshots and credential-bearing material are not included in the public website bundle.
