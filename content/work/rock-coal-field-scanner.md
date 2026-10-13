---
title: "Screen in the field and let the lab decide."
slug: rock-coal-field-scanner
project: "Rock & Coal Field Scanner"
summary: "An offline-first field app for Indonesian coal and mineral sites that turns a sample photo, field measurements and handheld XRF readings into an indicative screen with stated uncertainty."
client: ""
industry: "Mining"
services: [mobile-apps, ai-solutions, computer-vision]
year: 2026
status: "Prototype"
stack: ["Expo", "React Native", "TypeScript", "Python", "FastAPI", "ONNX Runtime", "scikit-learn", "skl2onnx", "NumPy", "SciPy", "SQLite", "Pydantic"]
stackLayers:
  frontend: ["Expo", "React Native", "TypeScript", "Expo Router", "expo-camera", "expo-location", "expo-image-picker", "expo-document-picker"]
  backend: ["Python", "FastAPI", "Pydantic", "Uvicorn"]
  data: ["SQLite", "expo-sqlite"]
  ai: ["ONNX Runtime", "scikit-learn", "skl2onnx", "NumPy", "SciPy", "Pillow"]
  infrastructure: ["uv", "pytest", "Hypothesis", "Vitest", "Biome", "Ruff", "mypy"]
designPalette:
  - name: "Basalt"
    hex: "#1c1917"
    role: "Text and icons, including every label on lime and gold fills"
  - name: "Chalk"
    hex: "#fafaf9"
    role: "Screen background, and banner text on coal"
  - name: "Sandstone"
    hex: "#d6c7a1"
    role: "Input and chip fills, range tracks and dividers under basalt text"
  - name: "Coal"
    hex: "#262626"
    role: "The permanent screening banner and photo backgrounds"
  - name: "Ore gold"
    hex: "#b8860b"
    role: "Mineral flags only, as a fill behind basalt text, never as text on chalk"
  - name: "Signal lime"
    hex: "#65a30d"
    role: "The single primary action on each screen, with basalt text and a basalt outline"
  - name: "Alert red"
    hex: "#dc2626"
    role: "Errors, failed checks and lab values outside their interval, always with a label"
results: []
featured: false
order: 100
evidence: ["package.json", "pyproject.toml", "api/pyproject.toml", "ml/pyproject.toml", "libs/scanner-core/pyproject.toml", "mobile/package.json", "mobile/app.config.ts", "libs/scanner-core/src/scanner_core/conformal.py", "libs/scanner-core/src/scanner_core/guard.py", "libs/scanner-core/src/scanner_core/features.py", "libs/scanner-core/src/scanner_core/preprocess.py", "ml/src/scanner_ml/synth.py", "ml/src/scanner_ml/train.py", "models/rock-texture/model-card.json", "api/src/field_scanner/vision/bundle.py", "api/src/field_scanner/vision/screening.py", "api/src/field_scanner/coal/bases.py", "api/src/field_scanner/coal/net.py", "api/src/field_scanner/coal/rank.py", "api/src/field_scanner/coal/rank_estimate.py", "api/src/field_scanner/coal/calibration.py", "api/src/field_scanner/coal/estimator.py", "api/src/field_scanner/xrf/parser.py", "api/src/field_scanner/xrf/flags.py", "api/src/field_scanner/services/intake.py", "api/src/field_scanner/services/custody.py", "api/src/field_scanner/services/lab_import.py", "api/src/field_scanner/services/reconciliation.py", "api/src/field_scanner/store/calibrations.py", "mobile/src/lib/queue/queue.ts", "mobile/src/lib/queue/sync.ts", "mobile/src/lib/queue/sqlite-store.ts", "mobile/src/features/capture/scan-screen.tsx", "mobile/src/components/indicative-banner.tsx", "mobile/src/theme/tokens.ts", "mobile/src/theme/tokens.test.ts"]
cover: "/work/rock-coal-field-scanner/interface-preview.png"
coverAlt: "Field Scanner illustration: a phone frames a coal sample with a scale bar under an 'Indicative screening, not an assay' banner, beside a two-class prediction set and an indicative calorific range."
coverCaption: "Original interface illustration · Synthetic demo data."
sharingImage: "/work/rock-coal-field-scanner/interface-preview.png"
---

## The challenge

Field geologists and quality-control staff at Indonesian coal and mineral sites wait days for laboratory assays, yet they decide on site which samples to bag, which to send for assay and where to look next. They need a first read in the field: what rock this is, the likely coal rank and calorific range, and whether a sample shows signs of gold, copper or nickel worth an assay.

A phone photo cannot measure calorific value or gold grade, so a useful screen has to say how much it knows. It has to combine the photo with field measurements and handheld XRF readings, state its uncertainty, keep each sample's chain of custody to the lab, and learn from the lab results that come back.

## What we built

Rock & Coal Field Scanner pairs an offline-first Expo app for the field with a Python screening service, and every value it returns carries its basis, its unit and its uncertainty.

- **Offline-first capture.** A sample photo from the camera or gallery, the sample ID scanned from a QR or barcode label, GPS with its reported accuracy, optional proximate measurements and a handheld XRF export are saved to a queue on the phone, which syncs when coverage returns
- **Rock type as a prediction set.** A texture classifier covers coal of low, medium and high rank appearance, sandstone, claystone, limestone, quartz vein and laterite, and returns every class that passes its conformal threshold at a target coverage, so an ambiguous photo yields two classes rather than one overconfident label
- **Coal quality with intervals.** Calorific value comes from a regression calibrated on the site's own field-to-lab pairs and is reported with a prediction interval as GAR, GAD and NAR in kcal/kg (GAR also in MJ/kg), together with the candidate ASTM D388 ranks across that interval
- **Mineral flags from handheld XRF.** Imported readings keep their detection limits and errors, and gold, copper, nickel, iron and sulfur are flagged against site-configurable thresholds as indicative anomalies. A gold flag is a request for fire assay, never a grade
- **Chain of custody.** Each sample is recorded as captured, synced, sent to the lab under a batch number and assayed, with every step kept against its sample ID
- **Lab reconciliation.** Lab results imported by sample ID are compared with the estimate the field team saw, each import refits the site calibration as a new version, and the lab view flags drift

## How it works

### Capture without signal

Each capture is written to a local queue under a client-generated capture ID, in SQLite through expo-sqlite on the phone. When coverage returns, the queue syncs in capture order and backs off on transient errors. The service treats the capture ID as the key of the sync, so a retry returns the stored result, while a different capture that reuses a sample ID is refused because two bags must never share a label.

### Screen on the server

When a sample syncs, the FastAPI service decodes the photo, crops it to a centred square and extracts colour, grey-level co-occurrence, local binary pattern and gradient features. ONNX Runtime scores the eight classes, and the conformal thresholds turn the scores into a prediction set. A feature guard flags photos that look unlike any rock surface the model was trained on, and photo hints call out low resolution and washed-out highlights.

### Estimate coal quality

The site calibration predicts GAR from dry, ash-free volatile matter, total moisture and as-received ash, with a Student-t prediction interval that widens away from the data the site has measured. Other bases convert through the ISO 1170 relationships, NAR follows the ISO 1928 calculation and rank follows ASTM D388 with the Parr formulas. Dulong's formula serves as a cross-check when an ultimate analysis comes with the sample.

### Reconcile with the lab

Samples go to the lab under a batch number, and the results come back as a CSV matched by sample ID. Each import closes the chain of custody and refits the calibration as a new version, so history is never rewritten. The lab view plots estimate minus assay for every sample, checks rock prediction sets against the logged lithology and reports drift when recent lab values fall inside their intervals less often than the stated level allows.

### Train, calibrate, bundle

The ml package renders procedural rock-surface textures for every class, with wet, dusty and shadowed variants and phone-camera effects, so the whole path from photo to prediction set can be trained, calibrated and tested end to end. It fits a scikit-learn classifier on the texture features, exports it to ONNX with skl2onnx and computes the conformal thresholds on a held-out split.

## Engineering insights

The scanner never returns a bare answer: rock type is a set, calorific value is an interval, and rank lists every ASTM D388 group the interval allows.

- **A prediction set per rock class.** Conformal thresholds are computed per class, so a rare, decisive class cannot hide behind a good average, and a class with too few calibration photos for a finite threshold is always included rather than dropped. A set of two classes tells the geologist that the photo alone cannot decide
- **Thresholds locked to their model.** The ONNX graph, its thresholds and the feature guard travel in one bundle, each pinned by SHA-256 in a model card, and the service refuses to start on a mismatched graph, feature recipe or class order. Conformal thresholds are valid only for the exact model they were computed on
- **Calibrated on field inputs.** The calorific regression is fitted on pairs of field measurements and lab results for the same sample, so its interval absorbs the error of the field kit and not just the lab's. Each refit is checked with whole pit blocks or drill holes held out, because neighbouring samples are correlated and a leave-one-out check would flatter the model
- **Every value carries its basis.** Values are stored with their basis and converted only through the dry basis, so a GAD lab value is compared with a GAR specification after conversion. NAR is never scaled from GAR, because it needs hydrogen: without an ultimate analysis it becomes a range drawn from the site's own hydrogen history, and rank uses the site's equilibrium moisture when the lab has measured it
- **Censored XRF stays censored.** A reading below its detection limit stays censored, never turned into zero or into the limit, and a flag counts the reported error, so only a reading whose lower bound clears the threshold is indicative. Arsenic is marked uncertain where lead is higher, because their main X-ray lines overlap

## Design system

Field kit treats the app as a field instrument rather than an office app: high contrast for direct sunlight, controls sized for gloved hands and one primary action per screen, so a geologist at a pit face or in a core shed can record a sample without hunting for controls.

- **Colour.** Basalt text on chalk, with colour reserved for meaning: signal lime only for the primary action, ore gold only for mineral flags and alert red only for problems, each paired with a text label. A coal banner reading "Indicative screening, not an assay" stays at the top of every screen
- **Typography.** Atkinson Hyperlegible, the Braille Institute's typeface for low-vision legibility, sets all text at large sizes with bold values. Its distinct letterforms keep sample IDs that mix letters and digits unambiguous, and every value prints with its basis and unit
- **Components.** A small in-house set on React Native primitives: a full-width lime primary button with a basalt outline, pinned in a footer below the scrolling content, segmented choices instead of dropdowns, numeric fields that show their unit, range bars for intervals, and chips for sync and sample status
- **Accessibility.** Touch targets are at least 48 dp, and 56 dp for the primary action. Tests check every text pairing against the WCAG 4.5:1 contrast minimum, and because lime alone barely separates from chalk, the primary button always carries a basalt outline

## Where this fits

Mining, quarrying and exploration teams that wait on assays can use the same pattern: a fast first read in the field, clear about its uncertainty and tied to the lab results that confirm it. Explore our [mobile apps](/services/mobile-apps), [AI solutions](/services/ai-solutions) and [computer vision](/services/computer-vision) services, or [talk to us about your field workflow](/contact).
