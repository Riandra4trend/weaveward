---
title: "Wait nearby. Come in when it is your turn."
slug: clinic-queue-appointments
project: "Clinic Queue"
summary: "A queue and appointment app for Indonesian clinics: online booking, QR check-in and one fair line shared by the front desk, doctors, a talking waiting-room TV and each patient's phone, with honest wait ranges."
client: ""
industry: "Healthcare"
industrySlug: healthcare
services: [web-apps, business-systems]
year: 2026
status: "Prototype"
stack: ["TypeScript", "React", "Vite", "TanStack Query", "Tailwind CSS", "Hono", "Node.js", "SQLite", "Zod", "Server-Sent Events", "Web Speech API", "fast-check", "Playwright"]
stackLayers:
  frontend: ["React", "TypeScript", "Vite", "React Router", "TanStack Query", "Tailwind CSS", "qrcode.react", "Web Speech API", "Web Audio API", "Screen Wake Lock API", "Service worker (PWA)"]
  backend: ["Node.js", "Hono", "TypeScript", "Zod", "ts-pattern", "Server-Sent Events"]
  data: ["SQLite (node:sqlite)", "Append-only event log"]
  ai: []
  infrastructure: ["Node.js 24", "Rolldown", "Vitest", "fast-check", "Playwright", "Biome"]
designPalette:
  - name: "Clinic teal"
    hex: "#0f766e"
    role: "Brand, primary buttons, selected states, the focus ring and the live dot"
  - name: "Mist"
    hex: "#f0fdfa"
    role: "Page background"
  - name: "Ink"
    hex: "#134e4a"
    role: "Body text and headings, and the TV background"
  - name: "Coral"
    hex: "#e8505b"
    role: "Your turn: the call frame, rings, dots and the call pulse, plus the dot in the logo, and never text"
  - name: "Amber"
    hex: "#b45309"
    role: "Delays, a doctor who has not started and reconnecting states"
  - name: "Danger"
    hex: "#b42318"
    role: "Errors and the no-show and cancel buttons"
  - name: "White"
    hex: "#ffffff"
    role: "Cards, inputs and the TV spotlight card"
gallery:
  - src: "/work/clinic-queue-appointments/screen-1.png"
    alt: "Waiting-room TV of a synthetic demo clinic: ticket A-017 called to Ruang 1 in a large coral-framed card, each room's current ticket and next two tickets with initials only, and the recent calls"
    caption: "The waiting-room TV calls A-017 to Ruang 1 and lists each room's next tickets with initials only."
  - src: "/work/clinic-queue-appointments/screen-2.png"
    alt: "Front desk console with waiting, in-service, done and no-show counts, each room's line with ordering-basis and priority badges and wait ranges, and the rotating self check-in QR code"
    caption: "The front desk console: every room's line with its ordering basis, wait ranges and the rotating check-in QR code."
  - src: "/work/clinic-queue-appointments/screen-3.png"
    alt: "Doctor console with the called patient B-012, one-tap actions to finish and call the next, start, recall, skip, record a no-show or move rooms, and the next eight patients with wait ranges"
    caption: "The doctor console: one tap finishes a visit and calls the next patient, with the line and its wait ranges beside it."
  - src: "/work/clinic-queue-appointments/screen-4.png"
    alt: "Insights page with no-show rates per slot type against the clinic average, consultation lengths per doctor, and overbooking advice for each upcoming session with its overflow risk"
    caption: "Insights: no-show rates per slot type, consultation lengths per doctor and overbooking advice with the overflow risk it accepts."
galleryIntro: "Screens captured from the app's production build with its seeded synthetic demo clinics."
galleryLayout: landscape
results: []
featured: false
order: 190
evidence: ["README.md", "docs/architecture.md", "docs/api.md", "docs/design-system.md", "docs/status.md", "package.json", "api/package.json", "web/package.json", "api/migrations/0001_init.sql", "api/src/queue/decide.ts", "api/src/queue/reducer.ts", "api/src/queue/ordering.ts", "api/src/queue/walk-in-slots.ts", "api/src/queue/requeue.ts", "api/src/queue-app/queue-service.ts", "api/src/queue-app/replay-service.ts", "api/src/waiting/wait-estimator.ts", "api/src/waiting/duration-model.ts", "api/src/noshow/no-show-rates.ts", "api/src/noshow/overbooking.ts", "api/src/projections/display-view.ts", "api/src/appointments/self-check-in.ts", "api/src/auth/status-links.ts", "api/src/auth/attempt-limiter.ts", "api/src/platform/crypto/signing.ts", "api/src/platform/crypto/pin.ts", "api/src/http/sse.ts", "api/src/http/staff-guard.ts", "api/src/notify/notifier.ts", "api/src/notify/console-outbox-notifier.ts", "api/src/notify/dispatcher.ts", "api/src/scripts/bench-wait.ts", "api/test/queue/queue-properties.test.ts", "api/test/queue/queue-refusals.test.ts", "api/test/waiting/wait-estimator.test.ts", "api/test/noshow/overbooking.test.ts", "api/test/api/tenant-isolation.test.ts", "api/test/api/sse.test.ts", "web/public/sw.js", "web/src/styles/tokens.css", "web/src/styles/index.css", "web/src/styles/contrast.test.ts", "web/src/lib/speech/use-announcer.ts", "web/src/features/display/_hooks/use-kiosk.ts", "web/src/features/display/_components/display-screen.test.tsx", "web/src/components/button.tsx", "e2e/tests/journey.spec.ts", "e2e/tests/screenshots.spec.ts"]
cover: "/work/clinic-queue-appointments/interface-preview.png"
coverAlt: "Clinic Queue waiting-room TV in a browser window, for a synthetic demo clinic: ticket A-017 called to Ruang 1 in a large coral-framed card, each room's current ticket and next tickets with initials only, and the most recent calls."
coverCaption: "Captured from the running app · Synthetic demo data."
sharingImage: "/work/clinic-queue-appointments/interface-preview.png"
---

## The challenge

At small Indonesian clinics, patients can wait a long time in a crowded room without knowing when they will be called. The front desk juggles walk-ins and appointments by hand, doctors run late, and a patient who steps outside can miss their turn.

Clinics need booking, check-in and calling in one place, a queue order that staff can explain to anyone who asks, wait estimates that do not overpromise, and public screens that never show who is waiting.

## What we built

Clinic Queue is one installable web app with screens for patients, the front desk, doctors, the clinic admin and the waiting-room TV, all working from the same live queue. One installation serves several clinics, each with its own doctors, rooms, weekly sessions and staff.

- **Booking without an account.** Patients pick a doctor and a free slot on their phone with a name, phone number and birth year, then receive a booking code and a signed status link through which they can also cancel. A unique index allows one active booking per room and slot
- **Check-in at the desk or by QR.** The desk checks in bookings and registers walk-ins. Patients can also scan a QR code on the desk screen that changes every minute: a booked patient enters the booking code and the last four digits of their phone number, and a walk-in fills in their details and picks a room
- **A written ordering policy.** Bookings keep their slot within a 10 minute grace window, walk-ins take the next unbooked slot in arrival order, and an elderly, pregnant, disability or urgent flag moves a patient forward by a fixed offset with a recorded reason. Every row shows staff why a patient sits where they do
- **Consoles for the desk and the doctor.** Doctors open their room, call the next patient, and start and finish a visit with one tap, while staff can also recall, skip, move a patient to another room, cancel or record a no-show. A refused action says why, for example when a room already has a patient called
- **A waiting-room TV that speaks.** The TV shows the called ticket in large type with its room, each room's next two tickets with initials only and the recent calls. It plays a chime, announces every call in Indonesian, such as "Nomor antrean, A, dua belas. Silakan ke Ruang dua.", keeps the screen awake and hides the cursor
- **Live status on the patient's phone.** The status page shows the patient's ticket, place in line and a wait range, then changes colour and vibrates the phone when it is their turn
- **WhatsApp-style messages through an outbox.** Checked-in, almost-your-turn, called, recalled and moved messages, booking confirmations and day-before reminders are written to an outbox in the same transaction as the queue change, only for patients who agreed to messages. A notifier port delivers them: the built-in adapter logs each message, and the desk reads them in its Pesan WhatsApp tab
- **Insights, audit and replay.** The clinic admin sees no-show rates per slot type with overbooking advice, consultation lengths per doctor, an audit log of who did what and when, and a replay of the day's queue at any earlier moment

## How it works

### Book or check in

A patient books a slot or checks in through the QR code, or the desk registers a walk-in. Each patient gets a status link signed for that clinic, service day and booking or ticket, valid until the end of that day, and every ticket number carries the room's prefix letter.

### Decide, then append

Every action goes through a pure decide function that returns either new events or a refusal code, without reading a clock or a database. One SQLite transaction appends the events, updates the read models, writes the outbox and records the audit row, and a writer that lost a race for the same sequence number reloads the log and decides again.

### Stream every change

After each commit the API pushes a full snapshot over Server-Sent Events to every open stream: the TV view with initials only, each patient's own ticket, and the staff view with masked phone numbers. Because every message is complete, a missed one is harmless.

### Simulate the wait

Each patient's wait is simulated 1,000 times from the doctor's recent consultation lengths, conditioned on how long the current visit has already run. The page shows the 50th to the 90th percentile rounded to five minutes, with the basis written underneath, and shows no estimate at all while the doctor has not started.

## Engineering insights

The queue is built so that every place in line can be explained, replayed and tested.

- **Events record their decisions.** The queue is a pure decide and reduce engine over an append-only log per clinic and service day, with 16 event types. Each event stores the slot a walk-in received, the sort key after a skip and the offset a flag applied, so the reducer only copies values and a later policy change cannot alter what an earlier log means
- **Properties checked on random days.** fast-check drives random sequences of bookings, walk-ins, flags, calls, skips, transfers, no-shows and day closes, 300 runs for each of three properties, and checks unique tickets, one patient per room, exactly one ending per ticket, and that replaying the log up to any earlier event rebuilds the state recorded at that moment
- **Wait ranges simulated, not added up.** Percentiles of a sum are not the sum of percentiles, so the range comes from a Monte Carlo simulation, and a unit test pins the difference. The random seed comes from the clinic, room and event sequence, so the same queue always shows the same range. In the repository's benchmark, 1,000 runs for a line of 20 took a median of 2.6 to 3.1 ms across four runs (120 synthetic durations, Node.js 24.19 on an AMD Ryzen 9 4900H laptop while other builds were running)
- **Overbooking advised, never applied.** No-show rates per slot type are shrunk toward the clinic rate with a Beta prior worth 20 bookings. A binomial newsvendor rule, which weighs an idle slot at 1 against an extra patient at 2, adds a booking while the chance of an empty slot stays above two thirds, capped at two per session and 15 percent of capacity, and staff see the overflow risk it accepts
- **Privacy on every shared screen.** The TV shows ticket numbers and initials only, and staff views mask phone numbers. Tokens are signed with HMAC-SHA256 using a separate key per purpose and compared in constant time, staff routes and repository reads are scoped by clinic, and tests show that a session or a forged link from one clinic cannot reach another clinic's data

## Design system

Calm care is a quiet, clinical design language for a stressful room: one loud colour for one message, large and steady numbers, and everything a patient needs readable from across the room or at a glance on a phone.

- **Colour.** Teal and ink on a mist background carry the brand and every action. Coral means your turn and is never used for text, amber marks delays and a doctor who has not started, and red is kept for errors and destructive actions. The TV uses the ink colour as its background, so it feels like the same product in a dark room
- **Typography.** Inter Variable, self-hosted so that no page calls a font service. Ticket numbers are extra bold with tabular figures and a slashed zero, so the board never shifts and 0 is never read as O, and the TV takes its sizes from nine clamp() steps tied to the screen's height and width
- **Components.** In-house React components on native elements, styled with Tailwind CSS v4 tokens: buttons in five tones and four sizes up to 64 px for the doctor's main action, word badges for status, ordering basis and priority flags, a native modal dialog, a live indicator, and loading, empty and error states that show the request ID
- **Accessibility.** One test checks 43 text and background pairs at 4.5:1, and another renders the TV screen and checks every visible text at 7:1. Focus shows a 3 px teal outline, touch targets are at least 44 px, calls are announced through live regions, and motion runs only when the device allows it

## Where this fits

Clinics, laboratories and other services with walk-in traffic can use the same pattern: one explainable line, live status on every screen and no patient details on public displays. Explore our [web apps](/services/web-apps) and [business systems](/services/business-systems), see our [healthcare work](/industries/healthcare), or [talk to us about your clinic](/contact).
