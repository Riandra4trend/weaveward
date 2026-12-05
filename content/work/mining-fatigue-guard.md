---
title: "Alarm in the cab, action in the control room."
slug: mining-fatigue-guard
project: "Mining Fatigue Guard"
summary: "In-cab fatigue and driving monitoring for open-pit haul trucks: a microsleep alarm in the cab and a control-room console where supervisors see, acknowledge and act on each alarm."
client: ""
industry: "Mining"
services: [computer-vision, ai-solutions, web-apps]
year: 2026
status: "Prototype"
stack: ["Python", "MediaPipe Face Landmarker", "OpenCV", "ONNX Runtime", "YOLOX-Nano", "NumPy", "FastAPI", "SQLAlchemy", "SQLite", "WebSockets", "React", "TypeScript", "TanStack Query", "Vite"]
stackLayers:
  frontend: ["React", "TypeScript", "Vite", "TanStack Router", "TanStack Query", "ts-pattern", "CSS Modules", "SVG", "Lucide icons"]
  backend: ["Python", "FastAPI", "Uvicorn", "Pydantic", "WebSockets", "HTTPX"]
  data: ["SQLite", "SQLAlchemy"]
  ai: ["MediaPipe Face Landmarker", "OpenCV", "NumPy", "ONNX Runtime", "YOLOX-Nano"]
  infrastructure: ["uv", "Docker Compose", "nginx", "pytest", "Vitest", "Playwright", "Ruff", "mypy", "Biome"]
designPalette:
  - name: "Night background"
    hex: "#0b1117"
    role: "Page background for a control room kept dim around the clock, and the text colour on filled severity badges"
  - name: "Panel surface"
    hex: "#111a22"
    role: "Panels, the top bar and the navigation rail, outlined with #22303c borders"
  - name: "Off-white text"
    hex: "#e6edf3"
    role: "Primary text, softer than pure white to limit glare"
  - name: "Critical red"
    hex: "#ff4d4f"
    role: "Microsleeps, head nods, stops in a no-stop zone and the cab ALARM state; the only colour that blinks, and only while unacknowledged"
  - name: "Warning amber"
    hex: "#ffb020"
    role: "Eyes off the road, phone use, rising PERCLOS, an operator the camera cannot see, overspeeding, the CAUTION state and delayed links"
  - name: "Normal green"
    hex: "#2ecc71"
    role: "Trucks reporting within limits and online links, kept small so it never competes with an alarm"
  - name: "Info cyan"
    hex: "#22d3ee"
    role: "Records kept for coaching, calibration, focus rings and the selected option"
  - name: "Muted grey"
    hex: "#8b9bab"
    role: "Secondary text, labels and trucks whose status is unknown"
gallery:
  - src: "/work/mining-fatigue-guard/screen-1.png"
    alt: "Live control room of the fatigue console: an alarm queue with two unacknowledged critical alarms, a head nod on truck HT-104 and a stop in a no-stop zone on HT-107, an overspeed warning and a shelved camera fault, beside a pit map with zones and trucks and a truck list with state, speed, zone, PERCLOS and link status"
    caption: "The live control room on synthetic demo data: the alarm queue, a shelved camera fault, the pit map and the state of every truck."
  - src: "/work/mining-fatigue-guard/screen-2.png"
    alt: "Acknowledge dialog for a critical head nod on HT-104: the suggested response, a trace of eye closure and head pitch from the cab in the seconds before the event, and the actions radio call, stop truck, operator swap and false alarm, with an optional note"
    caption: "Acknowledging a synthetic head-nod alarm records the action taken, beside the signal trace the cab sends instead of video."
  - src: "/work/mining-fatigue-guard/screen-3.png"
    alt: "Shift report for a night shift: totals for alerts, critical alerts and records, the median time to acknowledge, the share acknowledged within 60 seconds and the peak alarms in ten minutes, a stacked chart of events by hour of shift, the responses taken and a table per operator"
    caption: "The shift report for a synthetic night shift, by hour of shift and by operator. Its response figures come from the demo's scripted control room."
  - src: "/work/mining-fatigue-guard/screen-4.png"
    alt: "Fleet page listing ten haul trucks with operator, state, open alarms, link, last heartbeat, speed, zone, PERCLOS, baseline, outbox backlog, configuration version and agent version, with one truck showing no signal and an unknown state"
    caption: "Fleet health for ten synthetic cabs: heartbeats, links, the outbox backlog and the threshold version each cab runs."
galleryIntro: "Screens from the control-room console, captured with Playwright from the running demo: ten synthetic trucks with fictional operators on an invented open-pit coal mine."
galleryLayout: landscape
results: []
featured: false
order: 50
evidence: ["README.md", "docs/architecture.md", "docs/design-system.md", "docs/privacy.md", "docs/status.md", "package.json", "pyproject.toml", "edge/pyproject.toml", "central/pyproject.toml", "dashboard/package.json", "models/README.md", "scripts/download_models.py", "docker-compose.yml", "contracts/guard_contracts/catalog.py", "contracts/guard_contracts/config.py", "edge/edge_agent/landmarks/mediapipe_provider.py", "edge/edge_agent/signals/ratios.py", "edge/edge_agent/signals/head_pose.py", "edge/edge_agent/fatigue/calibration.py", "edge/edge_agent/runtime/calibration_step.py", "edge/edge_agent/fatigue/closure.py", "edge/edge_agent/fatigue/perclos.py", "edge/edge_agent/fatigue/monitor.py", "edge/edge_agent/fatigue/head.py", "edge/edge_agent/objects/yolox.py", "edge/edge_agent/objects/phone.py", "edge/edge_agent/alarm/state_machine.py", "edge/edge_agent/alarm/episodes.py", "edge/edge_agent/alarm/output.py", "edge/edge_agent/compliance/rules.py", "edge/edge_agent/compliance/zones.py", "edge/edge_agent/delivery/outbox.py", "edge/edge_agent/delivery/uplink.py", "edge/edge_agent/runtime/agent.py", "edge/edge_agent/runtime/pipeline.py", "edge/edge_agent/privacy.py", "edge/edge_agent/trace.py", "central/central_api/auth.py", "central/central_api/services/ingest.py", "central/central_api/services/alerts.py", "central/central_api/services/shelving.py", "central/central_api/services/fleet.py", "central/central_api/services/reports.py", "central/central_api/services/config.py", "central/central_api/api/ws.py", "dashboard/src/styles/tokens.css", "dashboard/src/styles/tokens.test.ts", "dashboard/src/styles/base.css", "dashboard/src/lib/alerts/queue.ts", "dashboard/src/lib/map/labels.ts", "dashboard/src/components/status-shape.tsx", "dashboard/src/routes/live/_components/ack-dialog.tsx", "dashboard/src/routes/reports/_components/hour-chart.tsx", "dashboard/scripts/capture-screenshots.ts", "simulator/fleet_sim/evaluate.py", "simulator/fleet_sim/scenario.py", "e2e/test_end_to_end.py", "docs/screenshots/01-live-control-room.png", "docs/screenshots/02-acknowledge-alarm.png", "docs/screenshots/04-shift-report.png", "docs/screenshots/05-fleet-health.png"]
cover: "/work/mining-fatigue-guard/interface-preview.png"
coverAlt: "Mining Fatigue Guard control room in a dark browser window, on synthetic demo data: an alarm queue with critical head-nod and no-stop-zone alarms above an overspeed warning, a shelved camera fault, the pit map with zones and trucks, and a truck table with state, speed, zone, PERCLOS and link status."
coverCaption: "Captured from the running app · Synthetic demo data."
sharingImage: "/work/mining-fatigue-guard/interface-preview.png"
---

## The challenge

A microsleep at the wheel of a loaded haul truck can end in a serious incident, and nobody in the control room can watch every cab. Operators in Indonesian open-pit coal mines drive 10 to 12 hour shifts, many of them at night, while eyes off the road, a phone in the hand, overspeeding on a ramp or a stop in the wrong place add to the risk.

Mining Fatigue Guard makes the safety decision in the cab, where the cab agent sounds the alarm as soon as the eyes have stayed closed for half a second. It then gives supervisors one console to see, acknowledge and answer every alarm across the fleet, and no alarm is lost when the pit network drops.

## What we built

A cab agent, a site server and a control-room console work as one system, with a simulator that drives a synthetic fleet for the demo and the tests.

- **In-cab fatigue detection.** Face landmarks from MediaPipe Face Landmarker give eye closure, blinks, PERCLOS, yawning and head pose against each operator's own baseline. A microsleep (eyes closed for 0.5 s by default) sounds the cab alarm while the eyes are still closed, and head nods, eyes off the road and an operator the camera cannot see raise their own alerts
- **Phone use while driving.** A YOLOX-Nano detector on ONNX Runtime looks for a phone near the operator three times a second, and phone use raises an alarm only while the truck is moving
- **Driving compliance.** GNSS and accelerometer telemetry are checked against per-zone speed limits, for harsh braking and acceleration, and for stops inside no-stop zones such as a ramp or a busy junction
- **One alert per episode.** A NORMAL, CAUTION and ALARM state machine with hysteresis, minimum durations and cooldowns turns flickering signals into episodes, so repeats raise a count on one alert instead of flooding the queue
- **Store-and-forward delivery.** Every event is written to a SQLite outbox in the cab before it is sent, then delivered with an idempotency key, critical events first, and retried with backoff through coverage gaps
- **Control-room console.** A live alarm queue, an SVG pit map with zones and trucks, a truck list with heartbeat status and an acknowledgement dialog that records who acted, when and how: a radio call, stopping the truck, an operator swap or a false alarm. Nuisance alarms from faulty equipment can be shelved for up to four hours, and the console runs in English and Bahasa Indonesia
- **Reports, fleet health and thresholds.** Shift reports count alerts by hour of shift and per operator, with time to acknowledge and alarm floods. A fleet page shows heartbeats, links, outbox backlogs and the configuration each cab runs, and supervisors edit versioned, bounded thresholds that every cab fetches
- **Privacy by default.** No video leaves the cab: events carry measurements, fatigue events add a 12-second signal trace, and a snapshot travels only when site policy allows, downscaled and face-blurred unless evidence snapshots are switched on

## How it works

### Calibrate at shift start

For the first 30 seconds of each shift, the agent measures the operator's open-eye ratio, blink depth, resting mouth and forward head pose, then freezes that baseline for the shift. Until it finishes, eye closure is judged against a population baseline, so an early microsleep still sounds the alarm. MediaPipe Face Landmarker supplies the landmarks from a camera or video through OpenCV, behind a replaceable landmark provider interface.

### Decide in the cab

Eye aspect ratio, mouth aspect ratio, PERCLOS and head pose from OpenCV solvePnP feed the alarm state machine on every frame, and the phone detector runs three times a second. The driving rules run on the same device over GNSS and accelerometer telemetry, and the cab alarm is set on the same frame, before anything is written or sent.

### Deliver through coverage gaps

A separate delivery thread sends due outbox batches and settles each event only when the site server answers accepted, duplicate or rejected; anything else is retried with backoff. Heartbeats report each cab's state, its outbox backlog and the threshold version it runs, and cabs poll for new thresholds with the version as an ETag.

### Act in the control room

A FastAPI service authenticates each device against a stored token hash, stores every event once, rebuilds one alert per episode and pushes it over WebSockets to the React console. Supervisors acknowledge each alarm with the action taken, and the shift report shows alerts by hour of shift and by operator.

## Engineering insights

Every safety decision is made in the cab; everything after it is built to survive a weak pit network and a busy control room.

- **A personal baseline, frozen for the shift.** Fixed eye-ratio thresholds fail across faces, glasses and camera angles, so each operator is judged against their own open and closed eyes, calibrated at shift start and then frozen: a baseline that kept learning would slowly accept drowsy eyes as normal. In the synthetic evaluation (8 synthetic operators at 15 fps), it raised no false microsleep in 8 hours of normal driving, where a fixed threshold of 0.20 raised 95, and both caught all 120 injected microsleeps
- **Eye closure judged only facing the road.** A glance down at the dashboard lowers the eyelids much as drowsiness does, so closure counts only while the head faces the road, and head pose covers the rest: a fast head drop after closing eyes is a nod, one with open eyes is a look down. A closure starts at 80 percent and ends only after two frames below 60 percent, timed where it crossed each threshold, so one noisy frame cannot split a microsleep and the tests reach the same decision at 10, 15 and 30 fps
- **Phone use from imperfect detections.** One detection proves little, because detectors flicker and a radio handset can look like a phone for a frame. The rule needs a phone close to the operator in 60 percent of the detector runs over 2 s while the truck moves, and clears only after four empty runs in a row, so a hand briefly covering the phone does not end and restart the episode
- **One alarm per episode, each with a response.** Minimum durations and cooldowns turn a flickering condition into one state change, and repeats raise an occurrence count instead of new alerts. Following ANSI/ISA-18.2 alarm-management practice, only events that need a timely response require acknowledgement, slow blinks, yawning and harsh braking are recorded for coaching, and an acknowledged alert that escalates comes back for a new acknowledgement
- **Exactly once over a dropping network.** Each event keeps its idempotency key across every retry, with equal-jitter exponential backoff capped at five minutes, and a unique constraint on the server stores it once. Alerts are rebuilt from all events of an episode in the cab's sequence order, so duplicates and reordered arrivals give the same alert, and a truck whose heartbeat stops shows as unknown, never as normal. An end-to-end test drops a quarter of the requests and a fifth of the responses and still finds every event stored exactly once
- **Telemetry corrected for ramps and pit walls.** On a 10 percent descent gravity puts about 0.1 g on the accelerometer's forward axis, which reads like braking, so harsh braking uses filtered deceleration with the surveyed grade removed and must be confirmed by a drop in GNSS speed. Zone membership needs 5 m beyond a boundary to leave and holds its last state when a fix is less accurate than 15 m, so a truck near a high wall does not flicker between speed limits

## Design system

Control room: a dark theme for rooms kept dim around the clock, built on alarm-management practice. Off-white text on a near-black blue-grey limits glare through night shifts, and colour is reserved for status, so critical, warning, normal and info each keep one meaning across the queue, the truck list and the pit map.

- **Colour.** Status colours sit on quiet panels with thin borders, so a screen of normal trucks stays mostly grey with small green marks. Filled severity badges set dark text on the colour, and only an unacknowledged critical alarm blinks, in a one-second step that becomes a steady outline when reduced motion is on
- **Typography.** Inter Variable, bundled with the console instead of loaded from a CDN, with tabular numerals for times, speeds, counts and durations so live values keep their width as they update
- **Components.** In-house React components on CSS custom properties and CSS Modules, with no component library: the alarm queue with acknowledge and shelve dialogs on the native dialog element, an SVG pit map whose truck labels move aside to stay readable, a signal-trace chart and an hour-of-shift chart with an accessible table behind it
- **Accessibility.** Severity always pairs a shape, a colour and a text label: a diamond for critical, a triangle for warning, a filled circle for normal, a rounded square for info and a hollow dashed circle for unknown. Text and every status colour reach WCAG AA, checked in code, and every control shows a visible focus ring

## Where this fits

Sites that run heavy equipment around the clock need alarms that reach the right person and a record of what was done. We build [computer vision](/services/computer-vision) that runs at the edge, [AI solutions](/services/ai-solutions) around your safety rules and [web applications](/services/web-apps) for the people who respond. [Talk to us about your site](/contact).
