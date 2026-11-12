import { C, CONCEPT, E, L, P, R, T, card, scene } from "./svg.mjs";

// Covers for the projects added in the portfolio expansion. The eleven products
// being built use the default interface illustration disclosure. Continuum
// alone keeps the CONCEPT disclosure, because it is a proposed product that is
// not built yet. Rukisa shows only features its repository implements. Every
// name, plate, amount and score is synthetic, and no real company name or logo
// appears.

const MID = 'text-anchor="middle"';
const END = 'text-anchor="end"';
const SERIF = `font-family="Georgia, 'Palatino Linotype', serif"`;
const MONO = `font-family="Consolas, 'Courier New', monospace"`;
const ROUND = 'stroke-linecap="round" stroke-linejoin="round"';
const stroke = (color, width = 2, extra = "") =>
	`stroke="${color}" stroke-width="${width}" ${extra}`;

// Seeded pseudo-random numbers keep every render identical.
const random = (seed) => {
	let state = seed;
	return () => {
		state = (state * 16807) % 2147483647;
		return (state - 1) / 2147483646;
	};
};

const head = (title, promise, ink, muted) =>
	T(60, 100, title, 48, ink, 750) + T(60, 148, promise, 27, muted);
const caps = (x, y, s, fill, extra = "") =>
	T(x, y, s, 17, fill, 700, `letter-spacing="2" ${extra}`);
const chip = (x, y, w, label, fill, ink, h = 36, size = 18, extra = "") =>
	R(x, y, w, h, fill, h / 2, extra) +
	T(x + w / 2, y + h / 2 + size * 0.36, label, size, ink, 700, MID);
// Text made of differently styled runs: [[text, attributes?], ...].
const runs = (x, y, size, fill, weight, extra, parts) =>
	`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${parts
		.map(([text, attrs]) =>
			attrs ? `<tspan ${attrs}>${E(text)}</tspan>` : E(text),
		)
		.join("")}</text>`;
const phone = (x, y, w, h, frame, screen) =>
	R(x, y, w, h, frame, 48) +
	R(x + 12, y + 12, w - 24, h - 24, screen, 38) +
	R(x + w / 2 - 58, y + 26, 116, 28, frame, 14);
const tick = (x, y, color, width = 3) =>
	P(`M${x - 7} ${y}l5 5 9-10`, "none", color, width, ROUND);
const cross = (x, y, color, width = 3) =>
	P(
		`M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12`,
		"none",
		color,
		width,
		ROUND,
	);
const polygon = (cx, cy, r, sides, fill, turn = 0, extra = "") =>
	`<polygon points="${Array.from({ length: sides }, (_, i) => {
		const a = -Math.PI / 2 + turn + (i * 2 * Math.PI) / sides;
		return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
	}).join(" ")}" fill="${fill}" ${extra}/>`;
const octagon = (cx, cy, r, fill, extra = "") =>
	polygon(cx, cy, r, 8, fill, Math.PI / 8, extra);
const triangle = (cx, cy, r, fill) => polygon(cx, cy, r, 3, fill);
const star = (cx, cy, r, fill, extra = "") =>
	`<polygon points="${Array.from({ length: 10 }, (_, i) => {
		const a = -Math.PI / 2 + (i * Math.PI) / 5;
		const d = i % 2 ? r * 0.46 : r;
		return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
	}).join(" ")}" fill="${fill}" ${extra}/>`;
// The point at t on a quadratic curve from a through control b to c, with the
// heading in degrees, so a marker can sit on a road and face along it.
const alongCurve = ([ax, ay], [bx, by], [cx, cy], t) => {
	const u = 1 - t;
	const dx = 2 * u * (bx - ax) + 2 * t * (cx - bx);
	const dy = 2 * u * (by - ay) + 2 * t * (cy - by);
	return [
		u * u * ax + 2 * u * t * bx + t * t * cx,
		u * u * ay + 2 * u * t * by + t * t * cy,
		(Math.atan2(dy, dx) * 180) / Math.PI,
	];
};
// A QR-style block: random modules around three finder squares. It is
// decorative and does not encode anything.
const qr = (x, y, cell, ink, paper, seed) => {
	const n = 21;
	const rnd = random(seed);
	const finder = (r, c) =>
		(r < 8 && c < 8) || (r < 8 && c >= n - 8) || (r >= n - 8 && c < 8);
	let d = "";
	for (let r = 0; r < n; r++)
		for (let c = 0; c < n; c++)
			if (!finder(r, c) && rnd() < 0.5)
				d += `M${x + c * cell} ${y + r * cell}h${cell}v${cell}h-${cell}Z`;
	let s = R(x - cell, y - cell, (n + 2) * cell, (n + 2) * cell, paper, cell);
	s += P(d, ink, "none", 0);
	for (const [r, c] of [
		[0, 0],
		[0, n - 7],
		[n - 7, 0],
	])
		s +=
			R(x + c * cell, y + r * cell, 7 * cell, 7 * cell, ink, cell) +
			R(x + (c + 1) * cell, y + (r + 1) * cell, 5 * cell, 5 * cell, paper, 1) +
			R(x + (c + 2) * cell, y + (r + 2) * cell, 3 * cell, 3 * cell, ink, 1);
	return s;
};

function haulDispatch() {
	const ink = "#1f2933";
	const muted = "#6b7280";
	const orange = "#c2410c";
	const teal = "#0f766e";
	const warn = "#b45309";
	let s = head(
		"Mining Haul Dispatch",
		"Send each truck where the plan needs it most.",
		ink,
		muted,
	);
	s +=
		card(60, 196, 700, 604) +
		T(92, 248, "Pit road graph", 28, ink, 700) +
		T(92, 280, "Shift B / demo pit", 20, muted) +
		R(84, 300, 652, 476, "#efe9df", 18);
	for (const [rx, ry, fill] of [
		[300, 196, "#e7dfd2"],
		[226, 146, "#ddd3c2"],
		[150, 98, "#d3c7b2"],
		[76, 50, "#c9bba3"],
	])
		s += `<ellipse cx="410" cy="572" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#c8baa2" stroke-width="1.5"/>`;
	const roads = [
		"M164 336H656",
		"M410 336V600",
		"M196 560Q230 470 410 452Q590 470 624 560",
		"M300 690Q320 610 410 600Q500 610 520 690",
	];
	for (const d of roads) s += P(d, "none", "#c3b49b", 22, ROUND);
	for (const d of roads) s += P(d, "none", "#fbf8f3", 15, ROUND);
	s += P(
		"M410 418V600Q500 610 520 690",
		"none",
		teal,
		5,
		`${ROUND} stroke-dasharray="2 11"`,
	);
	// A truck drawn facing its heading, cab forward, so it follows the road.
	const truck = ([x, y, heading = 0]) =>
		`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${heading.toFixed(1)})">${R(-15, -10, 30, 20, orange, 5)}${R(6, -10, 9, 20, "#7c2d12", 3)}</g>`;
	// Three trucks queue on the branch into EX-02; one heads for EX-04.
	const intoEx02 = [
		[410, 600],
		[320, 610],
		[300, 690],
	];
	const towardEx04 = [
		[410, 452],
		[590, 470],
		[624, 560],
	];
	s +=
		truck([270, 336, 180]) +
		truck([548, 336, 0]) +
		truck(alongCurve(...towardEx04, 0.5)) +
		truck(alongCurve(...intoEx02, 0.22)) +
		truck(alongCurve(...intoEx02, 0.47)) +
		truck(alongCurve(...intoEx02, 0.72));
	const node = (x, y, label, fill, ink2, w = 86) =>
		R(x - w / 2, y - 18, w, 36, fill, 18, stroke("#fff", 3)) +
		T(x, y + 7, label, 18, ink2, 700, MID);
	// Fixed facilities share one neutral style; warning amber is kept for the queue.
	s +=
		node(196, 560, "EX-01", teal, "#fff") +
		node(300, 690, "EX-02", teal, "#fff") +
		node(520, 690, "EX-03", teal, "#fff") +
		node(624, 560, "EX-04", teal, "#fff") +
		node(150, 336, "DUMP", ink, "#fff", 92) +
		node(660, 336, "FUEL BAY", ink, "#fff", 124);
	s +=
		chip(234, 718, 132, "3 waiting", "#fbead2", warn, 34, 18) +
		R(362, 379, 96, 44, "#ffffff", 22, stroke(teal, 3)) +
		R(370, 386, 80, 30, orange, 15) +
		T(410, 407, "HT-14", 18, "#fff", 700, MID);
	s +=
		card(796, 196, 344, 604) +
		T(828, 248, "DISPATCH DECISION", 17, muted, 700, 'letter-spacing="2"') +
		T(828, 298, "HT-14 → EX-03", 34, ink, 750) +
		chip(828, 318, 248, "Furthest behind plan", "#fbe7dc", orange, 40, 20);
	s += T(828, 398, "Tonnes against plan, this hour", 18, muted);
	[
		["EX-01", 0.92],
		["EX-02", 0.98],
		["EX-03", 0.61],
		["EX-04", 0.85],
	].forEach(([name, v], i) => {
		const y = 434 + i * 34;
		const hot = name === "EX-03";
		s +=
			T(828, y, name, 19, ink, 700) +
			R(906, y - 11, 140, 10, "#efeae2", 5) +
			R(906, y - 11, Math.round(140 * v), 10, hot ? orange : "#9ca3af", 5) +
			T(1108, y, `${Math.round(v * 100)}%`, 19, hot ? orange : ink, 700, END);
	});
	s +=
		R(828, 562, 280, 50, teal, 14) +
		T(968, 594, "Confirm dispatch", 21, "#fff", 700, MID) +
		L(828, 636, 1108, 636, "#efeae2");
	[
		["Loads / hour", "38", ""],
		["Avg queue", "4.2", "min"],
	].forEach(([label, value, unit], i) => {
		const x = 828 + i * 148;
		s +=
			R(x, 656, 132, 120, "#f6f3ee", 14) +
			T(x + 16, 684, label, 17, muted, 600) +
			T(x + 16, 724, value, 32, ink, 750) +
			(unit
				? T(x + 16 + value.length * 15 + 8, 724, unit, 18, muted, 600)
				: "") +
			chip(x + 16, 736, 70, "DEMO", "#fff", muted, 26, 17);
	});
	return scene(
		"Mining Haul Dispatch: pit road graph with an excavator queue and a dispatch decision",
		"#f6f3ee",
		s,
	);
}

function fatigueGuard() {
	const bg = "#0b1117";
	const surface = "#111a22";
	const border = "#22303c";
	const text = "#e6edf3";
	const muted = "#8b9bab";
	const crit = "#ff4d4f";
	const warn = "#ffb020";
	const ok = "#2ecc71";
	const info = "#22d3ee";
	const panel = (x, y, w, h) => R(x, y, w, h, surface, 24, stroke(border, 2));
	let s = head(
		"Mining Fatigue Guard",
		"Spot fatigue early. Make sure someone responds.",
		text,
		muted,
	);
	s +=
		panel(60, 196, 600, 604) +
		T(92, 248, "Live alerts", 28, text, 700) +
		T(268, 248, "2 open", 20, muted) +
		C(560, 240, 6, info) +
		caps(574, 247, "LIVE", info);
	s +=
		R(84, 276, 552, 296, "#2a1417", 18, stroke(crit, 2)) +
		octagon(130, 322, 23, crit) +
		T(130, 331, "!", 26, bg, 800, MID) +
		caps(168, 314, "CRITICAL", crit) +
		T(168, 358, "Microsleep", 36, text, 750) +
		T(168, 396, "HT-07 · Ramp B", 24, text, 650) +
		T(168, 428, "Driver camera · 21:42:07", 19, muted) +
		chip(
			168,
			448,
			178,
			"Unacknowledged",
			"#3d1a1e",
			crit,
			36,
			18,
			stroke(crit, 1.5),
		) +
		T(112, 538, "Escalates in 0:42", 19, muted) +
		R(412, 506, 200, 50, crit, 12) +
		T(512, 538, "Acknowledge", 22, bg, 750, MID);
	s +=
		R(84, 596, 552, 180, "#211b0e", 18, stroke(warn, 1.5)) +
		triangle(130, 644, 25, warn) +
		T(130, 655, "!", 20, bg, 800, MID) +
		caps(168, 634, "WARNING", warn) +
		T(168, 672, "Overspeed", 30, text, 700) +
		T(168, 706, "HT-11 · Haul road 2 · 48 km/h in a 40 zone", 19, muted) +
		tick(178, 742, ok, 2.5) +
		T(196, 748, "Acknowledged by dispatcher · 21:40", 18, muted);
	// Pit map. Benches ring the pit floor; Ramp B climbs the west wall inside a
	// highlighted zone and Haul road 2 leaves the east rim for the dump.
	s +=
		panel(692, 196, 448, 300) +
		T(724, 244, "Pit map", 24, text, 700) +
		T(1108, 244, "Shift B", 18, muted, 600, END) +
		R(716, 262, 400, 210, "#0d151c", 14);
	for (const [rx, ry, fill] of [
		[124, 80, "#111b24"],
		[88, 56, "#15212b"],
		[52, 32, "#1a2733"],
	])
		s += `<ellipse cx="846" cy="382" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${border}" stroke-width="2"/>`;
	// Every truck uses the same shape as its status in the fleet list.
	const [rampX, rampY] = [726 + 0.45 * 74, 318 + 0.45 * 54];
	s +=
		'<clipPath id="pit-map"><rect x="716" y="262" width="400" height="210" rx="14"/></clipPath>' +
		`<g clip-path="url(#pit-map)">${L(704, 302, 796, 369, "#2a3a48", 12, 'stroke-linecap="round"')}</g>` +
		`<rect x="-38" y="-15" width="76" height="30" rx="10" fill="#ff4d4f26" ${stroke(crit, 2, 'stroke-dasharray="6 5"')} transform="translate(${rampX.toFixed(1)} ${rampY.toFixed(1)}) rotate(36.1)"/>` +
		P("M962 378C1000 372 1046 352 1058 318", "none", "#2a3a48", 12, ROUND) +
		R(1012, 272, 96, 44, "#16222c", 8, stroke(border, 2));
	s +=
		T(726, 296, "Ramp B", 18, crit, 700) +
		T(852, 386, "Pit floor", 17, muted, 600, MID) +
		T(1078, 300, "Dump", 17, muted, 600, MID) +
		T(1108, 404, "Haul road 2", 17, muted, 600, END);
	s +=
		C(rampX, rampY, 20, "#ff4d4f33") +
		octagon(rampX, rampY, 10, crit, stroke(bg, 2)) +
		T(790, 330, "HT-07", 17, text, 700) +
		triangle(1020, 360, 11, warn, stroke(bg, 2)) +
		C(852, 402, 8, ok, stroke(bg, 2)) +
		C(1034, 294, 8, ok, stroke(bg, 2));
	// Fleet list: status is carried by shape, colour and text together.
	s +=
		panel(692, 520, 448, 280) +
		T(724, 566, "Fleet", 24, text, 700) +
		T(1108, 566, "4 trucks", 18, muted, 600, END);
	const shapes = {
		Critical: (x, y) => octagon(x, y, 11, crit),
		Warning: (x, y) => triangle(x, y + 1, 11, warn),
		Normal: (x, y) => C(x, y, 8, ok),
	};
	const colour = { Critical: crit, Warning: warn, Normal: ok };
	[
		["HT-07", "Critical", "Ramp B"],
		["HT-11", "Warning", "Haul road 2"],
		["HT-03", "Normal", "Pit floor"],
		["HT-15", "Normal", "Dump"],
	].forEach(([id, state, where], i) => {
		const y = 612 + i * 46;
		s +=
			T(724, y, id, 20, text, 700) +
			shapes[state](822, y - 7) +
			T(842, y, state, 19, colour[state], 700) +
			T(1108, y, where, 18, muted, 500, END) +
			(i < 3 ? L(724, y + 18, 1108, y + 18, border, 1.5) : "");
	});
	return scene(
		"Mining Fatigue Guard: a control room alert queue, pit map and fleet status",
		bg,
		s,
	);
}

function trayek() {
	const bg = "#fff8f0";
	const teal = "#0f4c5c";
	const orange = "#f28f3b";
	const ink = "#1b2a33";
	const sold = "#9aa5ab";
	const muted = "#5e6e76";
	let s = `<defs><pattern id="seat-held" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="#e4eef0"/><rect width="3.5" height="9" fill="#7fa0a8"/></pattern></defs>`;
	s += head(
		"Trayek Bus Booking",
		"Pick a seat and keep it while you pay.",
		teal,
		muted,
	);
	// The phone shares the cards' top and bottom edges (196 to 800).
	s +=
		phone(90, 196, 360, 604, ink, "#ffffff") +
		T(122, 282, "Choose your seat", 24, ink, 700) +
		T(122, 308, "Bandung → Cikampek · Mon 19 Oct", 18, muted);
	// A countdown, worded so it cannot be read as the time of day.
	s +=
		R(116, 322, 308, 48, "#fde8d4", 14) +
		C(142, 346, 11, "none", stroke("#9a4a0c", 2.5)) +
		P("M142 339v7l5 3", "none", "#9a4a0c", 2.5, ROUND) +
		T(164, 352, "Seat held", 18, "#8a4510", 700) +
		T(404, 353, "09:41 left", 22, "#8a4510", 750, END);
	s += R(126, 384, 288, 306, "#f6f1ea", 26);
	for (const [label, x] of [
		["A", 174],
		["B", 226],
		["C", 314],
		["D", 366],
	])
		s += T(x, 408, label, 17, muted, 700, MID);
	const states = {
		"1A": "sold",
		"1B": "sold",
		"2A": "held",
		"2D": "sold",
		"3C": "yours",
		"3D": "held",
		"4A": "sold",
		"5C": "sold",
		"5D": "sold",
		"6B": "sold",
		"6C": "held",
	};
	const seat = (x, y, state, w = 44, h = 36) => {
		if (state === "sold")
			return R(x, y, w, h, sold, 9) + cross(x + w / 2, y + h / 2, "#fff", 2.5);
		if (state === "yours")
			return (
				R(x, y, w, h, orange, 9) + tick(x + w / 2 + 1, y + h / 2 - 1, "#fff")
			);
		if (state === "held")
			return R(x, y, w, h, "url(#seat-held)", 9, stroke(teal, 1.5));
		return R(x, y, w, h, "#fff", 9, stroke(teal, 2));
	};
	for (let r = 0; r < 6; r++) {
		const y = 420 + r * 44;
		s += T(270, y + 24, r + 1, 17, muted, 700, MID);
		["A", "B", "C", "D"].forEach((col, c) => {
			s += seat([152, 204, 292, 344][c], y, states[`${r + 1}${col}`]);
		});
	}
	[
		["Available", "free", 122, 728],
		["Yours", "yours", 274, 728],
		["Held", "held", 122, 764],
		["Sold", "sold", 274, 764],
	].forEach(([label, state, x, y]) => {
		s += seat(x, y - 20, state, 28, 24) + T(x + 38, y - 1, label, 18, ink, 600);
	});
	// Route with the selected leg
	s +=
		card(490, 196, 650, 230) +
		caps(522, 246, "ROUTE", muted) +
		T(1108, 246, "Bus 07 · Executive 2-2", 18, muted, 600, END) +
		chip(626, 266, 110, "Your leg", "#fde8d4", "#8a4510", 30, 17) +
		L(556, 318, 806, 318, orange, 8, 'stroke-linecap="round"') +
		L(
			806,
			318,
			1040,
			318,
			"#c9d1d5",
			4,
			'stroke-dasharray="1 10" stroke-linecap="round"',
		);
	[
		["Bandung", "07.30", 556, true],
		["Cikampek", "09.10", 806, true],
		["Jakarta", "10.45", 1040, false],
	].forEach(([name, time, x, onLeg]) => {
		s +=
			C(x, 318, 13, "#fff", stroke(onLeg ? orange : sold, 4)) +
			T(x, 364, name, 21, onLeg ? ink : muted, 700, MID) +
			T(x, 392, time, 18, muted, 500, MID);
	});
	// E-ticket, with perforation notches cut into its outline
	const [tx, ty, tw, th, tr, nx, nr] = [490, 456, 650, 344, 24, 880, 16];
	s +=
		`<g filter="url(#shadow)"><path d="M${tx + tr} ${ty}H${nx - nr}A${nr} ${nr} 0 0 0 ${nx + nr} ${ty}H${tx + tw - tr}A${tr} ${tr} 0 0 1 ${tx + tw} ${ty + tr}V${ty + th - tr}A${tr} ${tr} 0 0 1 ${tx + tw - tr} ${ty + th}H${nx + nr}A${nr} ${nr} 0 0 0 ${nx - nr} ${ty + th}H${tx + tr}A${tr} ${tr} 0 0 1 ${tx} ${ty + th - tr}V${ty + tr}A${tr} ${tr} 0 0 1 ${tx + tr} ${ty}Z" fill="#fff"/></g>` +
		caps(522, 506, "E-TICKET", muted) +
		T(522, 552, "Bandung → Cikampek", 30, teal, 750);
	[
		["Date", "Mon, 19 Oct", 522, 600],
		["Departs", "07.30", 700, 600],
		["Seat", "3C", 522, 672],
		["Passenger", "Dewi K.", 700, 672],
	].forEach(([label, value, x, y]) => {
		s += T(x, y, label, 17, muted, 600) + T(x, y + 30, value, 23, ink, 700);
	});
	s +=
		T(522, 760, "TRY-4K7Q2", 19, muted, 700, MONO) +
		L(880, 484, 880, 772, "#d9dde0", 2, 'stroke-dasharray="6 7"') +
		qr(918, 524, 8, ink, "#fff", 11) +
		T(1002, 734, "Show at boarding", 18, muted, 600, MID);
	return scene(
		"Trayek Bus Booking: a 2-2 seat map with a held seat, the selected route leg and an e-ticket",
		bg,
		s,
	);
}

function rockScanner() {
	const chalk = "#fafaf9";
	const basalt = "#1c1917";
	const sandstone = "#d6c7a1";
	const coal = "#262626";
	const gold = "#b8860b";
	const lime = "#65a30d";
	const muted = "#6b6358";
	const rnd = random(142);
	let s = head(
		"Rock & Coal Field Scanner",
		"A first read in the field, before the lab.",
		basalt,
		muted,
	);
	// The phone shares the cards' top and bottom edges (196 to 800).
	s +=
		phone(80, 196, 400, 604, basalt, coal) +
		R(106, 262, 348, 50, "#f5e6b8", 12) +
		C(130, 287, 11, gold) +
		C(130, 281.5, 1.8, "#fff") +
		R(128.5, 285, 3, 9, "#fff", 1.5) +
		T(150, 294, "Indicative screening, not an assay", 18, basalt, 700) +
		T(110, 352, "Sample S-0142", 24, chalk, 700) +
		T(450, 352, "10:42", 18, "#a8a29e", 500, END);
	// An abstract coal-like rock on dark ground
	s += R(106, 370, 348, 320, "#4a4339", 16);
	for (let i = 0; i < 70; i++)
		s += C(
			Math.round(118 + rnd() * 324),
			Math.round(378 + rnd() * 300),
			(1 + rnd() * 2.5).toFixed(1),
			"#5c5447",
		);
	const outline = Array.from({ length: 15 }, (_, i) => {
		const a = (i / 15) * Math.PI * 2;
		const r = 118 + rnd() * 26;
		return [280 + r * Math.cos(a) * 1.08, 530 + r * Math.sin(a) * 0.86];
	});
	const pts = outline
		.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
		.join(" ");
	s += `<defs><clipPath id="rock-clip"><polygon points="${pts}"/></clipPath><radialGradient id="rock-light" cx="32%" cy="28%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
	s += `<polygon points="${pts}" fill="#1e1e1e"/><g clip-path="url(#rock-clip)">`;
	// Jittered facets in near-black greys read as a fractured coal surface.
	const corners = Array.from({ length: 8 }, (_, r) =>
		Array.from({ length: 9 }, (_, c) => [
			120 + c * 40 + (rnd() - 0.5) * 24,
			396 + r * 38 + (rnd() - 0.5) * 24,
		]),
	);
	for (let r = 0; r < 7; r++)
		for (let c = 0; c < 8; c++) {
			const shade = Math.round(24 + rnd() * 36)
				.toString(16)
				.padStart(2, "0");
			const quad = [
				corners[r][c],
				corners[r][c + 1],
				corners[r + 1][c + 1],
				corners[r + 1][c],
			];
			s += P(
				`M${quad.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`,
				`#${shade}${shade}${shade}`,
				"#141414",
				1,
			);
		}
	for (let i = 0; i < 9; i++) {
		const x = 160 + rnd() * 230;
		const y = 430 + rnd() * 190;
		const a = rnd() * Math.PI;
		const len = 12 + rnd() * 22;
		s += P(
			`M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}l${(-Math.sin(a) * 4).toFixed(1)} ${(Math.cos(a) * 4).toFixed(1)}Z`,
			"#d6d6d6",
			"none",
			0,
			'opacity=".55"',
		);
	}
	s += `<rect x="120" y="396" width="320" height="268" fill="url(#rock-light)"/></g><polygon points="${pts}" fill="none" stroke="#0d0d0d" stroke-width="2"/>`;
	for (const [x, y, dx, dy] of [
		[134, 396, 1, 1],
		[426, 396, -1, 1],
		[134, 652, 1, -1],
		[426, 652, -1, -1],
	])
		s += P(`M${x} ${y + dy * 28}V${y}H${x + dx * 28}`, "none", lime, 4, ROUND);
	s +=
		R(122, 666, 30, 10, chalk, 0) +
		R(152, 666, 30, 10, basalt, 0, stroke(chalk, 1)) +
		T(192, 677, "2 cm", 17, chalk, 600) +
		C(280, 740, 27, "none", stroke(chalk, 4)) +
		C(280, 740, 19, chalk);
	// Screening result
	s +=
		card(516, 228, 624, 532, chalk) +
		caps(552, 282, "SCREENING RESULT", muted) +
		T(552, 334, "Likely: coal,", 38, basalt, 750) +
		T(552, 380, "medium-rank appearance", 38, basalt, 750) +
		T(552, 444, "Prediction set at 90% coverage", 19, muted, 600);
	// The likeliest label is filled; the other member of the set is outlined.
	s +=
		R(552, 462, 246, 46, "#f3e8cc", 23) +
		C(576, 485, 7, coal) +
		T(592, 492, "Coal, medium rank", 20, basalt, 700) +
		R(812, 462, 244, 46, chalk, 23, stroke(sandstone, 2)) +
		T(934, 492, "Carbonaceous shale", 20, basalt, 700, MID) +
		L(552, 540, 1104, 540, "#e7e1d4", 2);
	s +=
		T(552, 584, "Indicative calorific value", 20, muted, 700) +
		chip(1032, 562, 72, "DEMO", "#efe8d8", muted, 30, 17) +
		T(552, 638, "5,300 to 6,100 kcal/kg", 32, basalt, 750) +
		R(552, 664, 552, 14, "#ece6d8", 7) +
		R(790, 664, 148, 14, gold, 7);
	[
		["4,000", 552],
		["5,000", 736],
		["6,000", 920],
		["7,000", 1104],
	].forEach(([label, x], i) => {
		s +=
			L(x, 686, x, 694, "#c9c0ae", 2) +
			T(x, 718, label, 17, muted, 500, i === 0 ? "" : i === 3 ? END : MID);
	});
	return scene(
		"Rock and Coal Field Scanner: a field photo of sample S-0142 with an indicative screening result",
		"#efe9dc",
		s,
	);
}

function assetHealth() {
	const ink = "#1b2430";
	const muted = "#5b6675";
	const line = "#d9dde3";
	const warn = "#f79009";
	const warnInk = "#a14a07";
	const warnTint = "#fef0d7";
	const grey = "#98a2b3";
	let s = head(
		"Asset Health Monitor",
		"Notice the drift before the breakdown.",
		ink,
		muted,
	);
	s +=
		card(60, 196, 380, 604) +
		T(92, 248, "Assets", 28, ink, 700) +
		T(408, 248, "Line 2", 19, muted, 600, END);
	[
		["P-101", "Pump"],
		["P-102", "Pump"],
		["P-103", "Pump"],
		["P-104", "Pump"],
		["C-201", "Compressor"],
		["C-202", "Compressor"],
		["F-301", "Fan"],
		["M-401", "Motor"],
	].forEach(([id, type], i) => {
		const x = 92 + (i % 2) * 166;
		const y = 280 + Math.floor(i / 2) * 124;
		const hot = id === "P-104";
		s +=
			R(
				x,
				y,
				150,
				108,
				hot ? warnTint : "#f4f5f7",
				14,
				stroke(hot ? warn : line, hot ? 3 : 1.5),
			) +
			T(x + 18, y + 38, id, 22, ink, 700) +
			T(x + 18, y + 64, type, 18, muted) +
			(hot
				? triangle(x + 25, y + 88, 8, warn) +
					T(x + 40, y + 94, "Warning", 17, warnInk, 700)
				: C(x + 25, y + 88, 5, grey) +
					T(x + 38, y + 94, "Normal", 17, muted, 600));
	});
	s +=
		card(470, 196, 670, 604) +
		T(502, 248, "P-104 · Cooling water pump", 28, ink, 700) +
		chip(992, 222, 116, "Warning", warnTint, warnInk, 36, 18) +
		T(502, 292, "Vibration, drive-end bearing (mm/s)", 18, muted, 600);
	// Signal chart: grey while normal, amber once it leaves the expected band.
	const x0 = 540;
	const x1 = 1100;
	const yOf = (v) => 444 - (v - 1) * 24;
	for (const v of [2, 4, 6]) {
		s +=
			L(x0, yOf(v), x1, yOf(v), "#eef0f3", 1.5) +
			T(528, yOf(v) + 6, v, 17, muted, 500, END);
	}
	s += R(x0, yOf(3.7), x1 - x0, yOf(2.3) - yOf(3.7), "#eceff3", 4);
	const rnd = random(104);
	const points = Array.from({ length: 41 }, (_, i) => {
		const drift = i > 29 ? ((i - 29) / 11) ** 1.7 * 3.1 : 0;
		return [x0 + i * 14, yOf(3 + (rnd() - 0.5) * 0.9 + drift)];
	});
	const path = (list) =>
		`M${list.map(([x, y]) => `${x} ${y.toFixed(1)}`).join("L")}`;
	// The amber fill only shows where the signal rises above the expected band.
	s +=
		`<clipPath id="above-band"><rect x="${x0}" y="296" width="${x1 - x0}" height="${yOf(3.7) - 296}"/></clipPath>` +
		P(
			`${path(points.slice(30))}L${x1} ${yOf(3.7)}L${points[30][0]} ${yOf(3.7)}Z`,
			"#fde7c4",
			"none",
			0,
			'clip-path="url(#above-band)"',
		) +
		P(path(points.slice(0, 33)), "none", "#7d8796", 3, ROUND) +
		P(path(points.slice(32)), "none", warn, 4, ROUND);
	// The anomaly score shares the chart's time axis: one cell per step between
	// readings, so its amber cells begin where the signal leaves the band.
	s += T(502, 452, "Anomaly score", 17, muted, 600);
	for (let i = 0; i < 40; i++) {
		const score = i < 30 ? 0.1 + rnd() * 0.15 : 0.35 + (i - 30) * 0.065;
		const fill = score > 0.5 ? warn : score > 0.3 ? "#fbc571" : "#e4e7ec";
		s += R(x0 + i * 14, 462, 12, 18, fill, 2);
	}
	s +=
		T(x0, 504, "30 days ago", 17, muted) +
		T(x1, 504, "Today", 17, muted, 500, END);
	s +=
		L(502, 532, 1108, 532, "#eef0f3", 2) +
		T(502, 570, "Contributing signals", 20, ink, 700);
	[
		["Vibration, drive end", 0.62, warn],
		["Bearing temperature", 0.24, grey],
		["Motor current", 0.14, grey],
	].forEach(([name, share, fill], i) => {
		const y = 610 + i * 52;
		s +=
			T(502, y, name, 19, ink, 600) +
			T(800, y, `${Math.round(share * 100)}%`, 19, ink, 700, END) +
			R(502, y + 12, 298, 9, "#eef0f3", 4.5) +
			R(502, y + 12, Math.round(298 * share), 9, fill, 4.5);
	});
	s +=
		R(832, 552, 276, 224, "#f4f5f7", 16, stroke(line, 1.5)) +
		T(854, 588, "Remaining useful life", 19, muted, 700) +
		chip(854, 602, 72, "DEMO", "#e4e7ec", muted, 28, 17) +
		T(854, 676, "18 to 32 days", 32, ink, 750) +
		R(854, 696, 232, 10, "#e4e7ec", 5) +
		R(924, 696, 54, 10, warn, 5) +
		T(854, 730, "0", 17, muted) +
		T(1086, 730, "60 days", 17, muted, 500, END) +
		T(854, 760, "80% interval", 17, muted, 600);
	return scene(
		"Asset Health Monitor: an asset grid with one pump in warning, its drifting signal and a remaining-life range",
		"#f4f5f7",
		s,
	);
}

function textToSql() {
	const paper = "#fbfaf7";
	const ink = "#1f2328";
	const indigo = "#4338ca";
	const amber = "#b45309";
	const muted = "#5f6368";
	const okabeIto = ["#0072B2", "#E69F00", "#009E73", "#CC79A7"];
	let s = head(
		"Text-to-SQL Copilot",
		"Ask in plain language. See the query behind it.",
		ink,
		muted,
	);
	s +=
		card(60, 196, 540, 604, paper) +
		R(140, 228, 428, 104, "#e5e3fb", 22) +
		T(166, 270, "Berapa penjualan bersih", 24, "#312e81", 650) +
		T(166, 306, "per cabang bulan lalu?", 24, "#312e81", 650) +
		T(92, 372, "Generated SQL", 18, muted, 700) +
		R(92, 388, 476, 214, ink, 16) +
		R(101, 485, 4, 24, "#f59e0b", 2);
	const keyword = 'fill="#a5b4fc"';
	const literal = 'fill="#fcd34d"';
	const param = 'fill="#6ee7b7"';
	[
		[
			0,
			[
				["SELECT", keyword],
				[" branch, "],
				["SUM", keyword],
				["(net_sales) "],
				["AS", keyword],
				[" net_sales"],
			],
		],
		[0, [["FROM", keyword], [" sales"]]],
		[0, [["WHERE", keyword], [" sale_month = "], ["'2026-09'", literal]]],
		[
			2,
			[
				["AND", keyword],
				[" branch "],
				["IN", keyword],
				[" ("],
				[":allowed_branches", param],
				[")"],
			],
		],
		[0, [["GROUP BY", keyword], [" branch"]]],
		[0, [["ORDER BY", keyword], [" net_sales "], ["DESC", keyword]]],
		[0, [["LIMIT", keyword], [" "], ["500", literal], [";"]]],
	].forEach(([indent, parts], i) => {
		s += runs(
			114 + indent * 9.9,
			424 + i * 26,
			18,
			"#e6edf3",
			400,
			MONO,
			parts,
		);
	});
	s += T(92, 642, "Guardrails", 18, muted, 700);
	const guard = (x, y, w, label) =>
		R(x, y, w, 40, "#ebe9fd", 20) +
		tick(x + 24, y + 20, indigo, 2.5) +
		T(x + 40, y + 27, label, 18, indigo, 700);
	s +=
		guard(92, 658, 146, "Read-only") +
		guard(250, 658, 144, "LIMIT 500") +
		guard(92, 710, 240, "Branch filter applied");
	// Answer chart
	s +=
		card(632, 196, 508, 604, paper) +
		T(664, 248, "Net sales by branch", 26, ink, 700) +
		T(664, 280, "September 2026 · Rp million", 19, muted) +
		chip(1032, 224, 76, "DEMO", "#fbeedd", amber, 30, 17);
	const base = 712;
	const scale = 380 / 700;
	for (const v of [0, 200, 400, 600]) {
		const y = base - v * scale;
		s +=
			L(700, y, 1104, y, v ? "#ebe8df" : "#c9c5bb", v ? 1.5 : 2) +
			T(690, y + 6, v, 17, muted, 500, END);
	}
	[
		["Surabaya", 615],
		["Bandung", 482],
		["Medan", 391],
		["Makassar", 274],
	].forEach(([branch, v], i) => {
		const cx = 754 + i * 100;
		const h = Math.round(v * scale);
		s +=
			R(cx - 33, base - h, 66, h, okabeIto[i], 6) +
			R(cx - 33, base - 8, 66, 8, okabeIto[i], 0) +
			T(cx, base - h - 12, v, 20, ink, 700, MID) +
			T(cx, base + 30, branch, 18, ink, 600, MID);
	});
	return scene(
		"Text-to-SQL Copilot: an Indonesian question, the generated read-only SQL and a bar chart by branch",
		"#efede6",
		s,
	);
}

function ledger() {
	const paper = "#f7f9fc";
	const navy = "#0b2545";
	const mint = "#0f9d7a";
	const amber = "#c27c0e";
	const red = "#c0362c";
	const line = "#dbe2ea";
	const muted = "#5a6b85";
	let s = head(
		"Ledger & Reconciliation",
		"Every rupiah matched, every gap explained.",
		navy,
		muted,
	);
	s +=
		card(60, 196, 1080, 604) +
		T(96, 248, "Bank statement", 24, navy, 700) +
		T(96, 276, "Operating account · 12 Oct", 18, muted) +
		T(724, 248, "Ledger", 24, navy, 700) +
		T(724, 276, "Receivables · 12 Oct", 18, muted);
	const row = (x, y, desc, amount, meta, edge = line) =>
		R(x, y, 380, 72, paper, 12, stroke(edge, 1.5)) +
		T(x + 20, y + 30, desc, 19, navy, 650) +
		T(x + 360, y + 30, amount, 19, navy, 700, END) +
		(meta ? T(x + 20, y + 56, meta, 17, muted) : "");
	const curve = (y0, y1, color, extra) =>
		P(`M476 ${y0}C600 ${y0} 600 ${y1} 724 ${y1}`, "none", color, 3, extra);
	const dashed = 'stroke-dasharray="7 6"';
	s +=
		curve(336, 336, amber, dashed) +
		curve(336, 416, amber, dashed) +
		curve(336, 496, amber, dashed) +
		curve(520, 576, mint, "") +
		curve(612, 656, mint, "");
	s +=
		C(600, 548, 14, mint) +
		tick(600, 548, "#fff", 2.5) +
		C(600, 634, 14, mint) +
		tick(600, 634, "#fff", 2.5) +
		C(476, 336, 6, amber) +
		C(476, 520, 6, mint) +
		C(476, 612, 6, mint);
	s +=
		row(96, 300, "QRIS settlement", "Rp 297.900", "Batch 0712 · 23:59", amber) +
		row(96, 392, "Transfer, no ref.", "Rp 1.250.000", "", red) +
		chip(116, 428, 214, "Exception: no match", "#fbe4e1", red, 28, 17) +
		row(96, 484, "Transfer INV-2288", "Rp 860.000", "09:15 · matched", mint) +
		row(96, 576, "Transfer INV-2291", "Rp 415.000", "13:40 · matched", mint);
	s +=
		row(724, 300, "QRIS #A-118", "Rp 120.000", "Order payment", amber) +
		row(724, 380, "QRIS #A-119", "Rp 85.000", "Order payment", amber) +
		row(724, 460, "QRIS #A-121", "Rp 95.000", "Order payment", amber) +
		row(724, 540, "INV-2288 payment", "Rp 860.000", "Invoice", mint) +
		row(724, 620, "INV-2291 payment", "Rp 415.000", "Invoice", mint);
	s +=
		R(96, 708, 1008, 76, "#fbf3e2", 14, stroke(amber, 1.5)) +
		caps(124, 738, "SUGGESTED BATCH MATCH", "#8a5a0a") +
		T(124, 768, "3 QRIS payments, fee Rp 2.100", 22, navy, 700) +
		R(886, 726, 104, 40, navy, 10) +
		T(938, 752, "Confirm", 18, "#fff", 700, MID) +
		R(1000, 726, 88, 40, "#fff", 10, stroke(line, 1.5)) +
		T(1044, 752, "Review", 18, navy, 700, MID);
	return scene(
		"Ledger and Reconciliation: statement lines matched to ledger items, a suggested batch match and one exception",
		"#e8eef6",
		s,
	);
}

function gateway() {
	const graphite = "#111827";
	const violet = "#6d28d9";
	const pass = "#16a34a";
	const fail = "#dc2626";
	const muted = "#5b6474";
	const line = "#e3e6ee";
	let s = head(
		"Model Gateway & Evals",
		"Route, redact and test every model call.",
		graphite,
		muted,
	);
	s +=
		card(60, 196, 560, 604) +
		T(92, 248, "Request log", 26, graphite, 700) +
		T(588, 248, "claims-faq", 18, muted, 600, END);
	for (const [label, x, anchor] of [
		["TIME", 92, ""],
		["MODEL", 214, ""],
		["STATUS", 352, ""],
		["LATENCY", 588, END],
	])
		s += caps(x, 290, label, muted, anchor);
	s += R(76, 304, 528, 40, "#f1ecfd", 10) + R(76, 304, 5, 40, violet, 2);
	[
		["10:42:18", "Model B", "200", "1.2 s", pass],
		["10:42:11", "Model B", "200", "1.4 s", pass],
		["10:42:03", "Model A", "503", "8.0 s", fail],
		["10:41:57", "Model A", "503", "8.0 s", fail],
	].forEach(([time, model, status, latency, colour], i) => {
		const y = 331 + i * 44;
		s +=
			T(92, y, time, 18, graphite, 400, MONO) +
			T(214, y, model, 18, graphite, 600) +
			C(358, y - 6, 5, colour) +
			T(370, y, status, 18, colour, 700) +
			T(588, y, latency, 18, muted, 500, END);
	});
	s +=
		R(84, 512, 512, 264, "#f8fafc", 16, stroke(line, 1.5)) +
		caps(108, 548, "PROMPT AS SENT", muted) +
		chip(408, 526, 168, "2 fields redacted", "#ede9fe", violet, 30, 17);
	const cw = 10.45;
	const redacted = (x, y) =>
		R(x - 5, y - 20, 10 * cw + 10, 29, "#ddd6fe", 6) +
		T(x, y, "[REDACTED]", 19, violet, 700, MONO);
	// The closing full stop starts past the highlight's 5px padding.
	s +=
		T(108, 596, "Cek status klaim untuk", 19, graphite, 400, MONO) +
		T(108, 634, "NIK", 19, graphite, 700, MONO) +
		redacted(108 + 4 * cw, 634) +
		T(108 + 15 * cw, 634, "atas", 19, graphite, 400, MONO) +
		T(108, 672, "nama", 19, graphite, 400, MONO) +
		redacted(108 + 5 * cw, 672) +
		T(108 + 15 * cw + 6, 672, ".", 19, graphite, 400, MONO) +
		L(108, 702, 572, 702, line, 1.5) +
		T(108, 740, "Model B · fallback · 1.2 s", 18, muted, 600);
	// Routing chain with the circuit breaker state
	s +=
		card(652, 196, 488, 300) +
		T(684, 246, "Routing chain", 24, graphite, 700) +
		T(1108, 246, "claims-faq", 18, muted, 600, END);
	const arrow = (y) =>
		L(712, y, 712, y + 16, "#9aa3b2", 2.5) +
		P(`M706 ${y + 12}l6 7 6-7`, "none", "#9aa3b2", 2.5, ROUND);
	s +=
		R(684, 266, 424, 72, "#fef2f2", 12, stroke(fail, 1.5)) +
		T(704, 296, "Model A · primary", 19, graphite, 700) +
		T(704, 322, "5 errors in 30 s · probe in 25 s", 17, muted) +
		chip(968, 284, 126, "Circuit open", "#fee2e2", fail, 34, 17) +
		arrow(340) +
		R(684, 360, 424, 52, "#f0fdf4", 12, stroke(pass, 1.5)) +
		T(704, 393, "Model B · fallback", 19, graphite, 700) +
		chip(994, 369, 100, "Serving", "#dcfce7", "#15803d", 34, 17) +
		arrow(414) +
		R(684, 434, 424, 46, "#f8fafc", 12, stroke(line, 1.5)) +
		T(704, 464, "Cached answer", 19, graphite, 700) +
		T(1080, 464, "Standby", 17, muted, 600, END);
	// Eval comparison with a gate result
	s +=
		card(652, 524, 488, 276) +
		T(684, 572, "Eval: claims-faq v12", 22, graphite, 700) +
		chip(1032, 550, 76, "DEMO", "#ede9fe", violet, 30, 17) +
		caps(684, 606, "METRIC", muted) +
		T(950, 606, "v11", 17, muted, 700, END) +
		T(1040, 606, "v12", 17, muted, 700, END);
	[
		["Groundedness", "0.91", "0.94"],
		["Answer accuracy", "0.88", "0.90"],
		["PII leaks", "0", "0"],
	].forEach(([metric, before, after], i) => {
		const y = 640 + i * 32;
		s +=
			T(684, y, metric, 19, graphite, 600) +
			T(950, y, before, 19, muted, 500, END) +
			T(1040, y, after, 19, graphite, 700, END) +
			tick(1076, y - 6, pass, 2.5);
	});
	s +=
		R(684, 730, 424, 46, "#ecfdf3", 12) +
		tick(710, 752, "#15803d", 3) +
		T(728, 760, "Gate passed: ready to promote", 19, "#15803d", 700);
	return scene(
		"Model Gateway and Evals: a redacted request log, a routing chain with an open circuit and an eval gate",
		"#eceff6",
		s,
	);
}

function callQuality() {
	const ink = "#0f172a";
	const agent = "#2563eb";
	const customer = "#be185d";
	const pass = "#15803d";
	const flag = "#b91c1c";
	const muted = "#526173";
	const line = "#e2e8f0";
	let s = head(
		"Call Quality AI",
		"Review every call, not a random few.",
		ink,
		muted,
	);
	s +=
		card(60, 196, 1080, 272) +
		T(92, 244, "Call 4821", 24, ink, 700) +
		T(214, 244, "05:12 · Billing", 19, muted) +
		T(92, 336, "Agent", 18, agent, 700) +
		T(92, 398, "Customer", 18, customer, 700);
	const x0 = 200;
	const perSecond = 900 / 312;
	// Turns in seconds; every transcript timestamp below falls inside one.
	const agentTurns = [
		[3, 18],
		[42, 118],
		[182, 230],
		[252, 300],
	];
	const customerTurns = [
		[20, 40],
		[120, 180],
		[232, 250],
		[302, 312],
	];
	const talking = (turns, t) => turns.some(([a, b]) => t >= a && t <= b);
	const rnd = random(4821);
	let agentPath = "";
	let customerPath = "";
	for (let x = x0; x <= 1100; x += 6) {
		const t = (x - x0) / perSecond;
		const a = talking(agentTurns, t) ? 6 + rnd() * 38 : 2 + rnd() * 2;
		const c = talking(customerTurns, t) ? 6 + rnd() * 38 : 2 + rnd() * 2;
		agentPath += `M${x} ${(330 - a / 2).toFixed(1)}h3v${a.toFixed(1)}h-3Z`;
		customerPath += `M${x} ${(392 - c / 2).toFixed(1)}h3v${c.toFixed(1)}h-3Z`;
	}
	s += P(agentPath, agent) + P(customerPath, customer);
	for (const [time, label, colour, w, at] of [
		["00:12", "Greeting", pass, 150, 12],
		["03:41", "Disclosure missing", flag, 252, 221],
	]) {
		const x = Math.round(x0 + at * perSecond);
		s +=
			L(x, 294, x, 420, colour, 2, 'stroke-dasharray="4 4"') +
			R(x - 12, 260, w, 34, colour === pass ? "#dcfce7" : "#fee2e2", 17) +
			T(x + 4, 283, `${time} ${label}`, 17, colour, 700);
	}
	for (let m = 0; m <= 5; m++)
		s += T(
			Math.round(x0 + m * 60 * perSecond),
			450,
			`0${m}:00`,
			17,
			muted,
			500,
			MID,
		);
	// Transcript
	s += card(60, 492, 680, 308);
	const turns = [
		[
			"AGENT · 00:12",
			agent,
			"Selamat pagi, dengan Rina. Ada yang bisa saya bantu?",
		],
		[
			"CUSTOMER · 00:21",
			customer,
			"Saya mau bayar tagihan pakai kartu kredit.",
		],
		["CUSTOMER · 02:05", customer, "Nomor kartunya"],
		["AGENT · 03:41", agent, "Baik, pembayarannya saya proses sekarang."],
	];
	turns.forEach(([who, colour, words], i) => {
		const y = 536 + i * 68;
		s +=
			R(92, y - 16, 4, 50, colour, 2) +
			caps(112, y, who, colour) +
			T(112, y + 28, words, 19, ink, 500);
	});
	s +=
		chip(260, 680, 220, "Card number redacted", "#e0f2f7", "#0e7490", 30, 17) +
		chip(286, 719, 172, "Disclosure missing", "#fee2e2", flag, 28, 17);
	// Score
	s +=
		card(772, 492, 368, 308) +
		T(804, 540, "QA score", 22, ink, 700) +
		chip(1032, 516, 76, "DEMO", "#e0f2f7", "#0e7490", 30, 17) +
		T(804, 614, "82", 64, ink, 750) +
		T(888, 614, "/ 100", 24, muted, 600);
	[
		["Greeting", true],
		["Verification", true],
		["Disclosure", false],
		["Closing", true],
	].forEach(([check, ok], i) => {
		const y = 660 + i * 34;
		s +=
			(ok ? tick(814, y - 6, pass, 3) : cross(814, y - 6, flag, 3)) +
			T(836, y, check, 19, ink, 600) +
			T(1108, y, ok ? "Pass" : "Missing", 17, ok ? pass : flag, 700, END) +
			(i < 3 ? L(804, y + 13, 1108, y + 13, line, 1.5) : "");
	});
	return scene(
		"Call Quality AI: a two-channel call waveform with timestamped flags, a redacted transcript and a demo score",
		"#e9f1f5",
		s,
	);
}

function clinicQueue() {
	const teal = "#0f766e";
	const ink = "#134e4a";
	const coral = "#e8505b";
	const muted = "#4b7a74";
	const mint = "#b8e6dd";
	let s = head(
		"Clinic Queue",
		"Wait anywhere. Walk in when it is your turn.",
		ink,
		muted,
	);
	s +=
		card(60, 204, 728, 568, "#0d2f2c", 26) +
		R(76, 220, 696, 536, teal, 14) +
		caps(108, 350, "NOMOR DIPANGGIL", mint) +
		T(104, 516, "A-012", 144, "#fff", 800) +
		R(108, 560, 252, 80, coral, 40) +
		T(234, 615, "Ruang 2", 44, "#fff", 750, MID);
	// The public list shows ticket numbers and initials only.
	s +=
		R(520, 236, 236, 504, "#0b5d57", 14) + caps(544, 280, "BERIKUTNYA", mint);
	[
		["A-013", "R. S."],
		["A-014", "D. P."],
		["A-015", "S. W."],
		["A-016", "M. A."],
		["A-017", "N. H."],
		["A-018", "T. K."],
	].forEach(([ticket, initials], i) => {
		const y = 340 + i * 70;
		s +=
			T(544, y, ticket, 28, "#fff", 700) +
			T(732, y, initials, 24, mint, 600, END) +
			(i < 5 ? L(544, y + 26, 732, y + 26, "#137a72", 1.5) : "");
	});
	s +=
		phone(820, 236, 300, 504, ink, "#fff") +
		T(852, 336, "Your ticket", 18, muted, 600) +
		T(852, 392, "A-015", 52, teal, 800) +
		R(846, 416, 248, 194, "#effbf8", 18) +
		T(868, 462, "You are 3rd", 28, ink, 750) +
		T(868, 496, "in line", 28, ink, 750) +
		T(868, 536, "about 15 to 25 min", 20, muted, 600) +
		L(880, 576, 944, 576, "#9fd3c9", 3) +
		C(880, 576, 9, teal) +
		C(912, 576, 9, teal) +
		C(944, 576, 12, coral) +
		T(966, 582, "You", 18, coral, 700) +
		T(852, 656, "Now serving", 17, muted, 600) +
		T(852, 684, "A-012 · Ruang 2", 20, ink, 700);
	return scene(
		"Clinic Queue: a waiting-room display calling ticket A-012 to Ruang 2, the next tickets by initials and a patient's phone",
		"#e3f4ef",
		s,
	);
}

function cloudKit() {
	const paper = "#f8fafc";
	const slate = "#0f172a";
	const sky = "#0284c7";
	const emerald = "#059669";
	const grid = "#cbd5e1";
	const muted = "#526075";
	let s = `<defs><pattern id="blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${grid}" stroke-width="1" opacity=".6"/></pattern></defs>`;
	s += head(
		"Cloud Platform Kit",
		"A repeatable baseline that stays in Jakarta.",
		slate,
		muted,
	);
	s +=
		card(60, 196, 744, 604, paper) +
		R(60, 196, 744, 604, "url(#blueprint-grid)", 24);
	s +=
		R(312, 222, 240, 52, "#fff", 12, stroke(sky, 2)) +
		C(344, 248, 11, "none", stroke(sky, 2)) +
		P("M333 248h22M344 237c-6 7-6 15 0 22c6-7 6-15 0-22", "none", sky, 1.5) +
		T(366, 255, "Edge cache", 20, slate, 700) +
		L(432, 274, 432, 344, sky, 2.5) +
		P("M425 336l7 9 7-9", "none", sky, 2.5, ROUND);
	s +=
		R(
			84,
			306,
			696,
			470,
			"#ffffff",
			18,
			`${stroke(slate, 2, 'stroke-dasharray="10 7"')} fill-opacity=".72"`,
		) +
		R(104, 290, 290, 34, slate, 17) +
		T(122, 313, "ap-southeast-3 (Jakarta)", 18, "#fff", 700) +
		R(244, 350, 376, 52, "#e0f2fe", 12, stroke(sky, 2)) +
		T(432, 383, "Load balancer", 20, "#075985", 700, MID);
	const task = (x, y) =>
		R(x, y, 76, 46, "#ecfdf5", 10, stroke(emerald, 1.5)) +
		T(x + 38, y + 29, "Task", 17, "#047857", 700, MID);
	const cylinder = (cx, top, dashed) => {
		const dash = dashed ? 'stroke-dasharray="6 5"' : "";
		return (
			P(
				`M${cx - 44} ${top}v62a44 13 0 0 0 88 0v-62`,
				dashed ? "#f8fafc" : "#e0f2fe",
				sky,
				2,
				dash,
			) +
			`<ellipse cx="${cx}" cy="${top}" rx="44" ry="13" fill="${dashed ? "#fff" : "#bae6fd"}" stroke="${sky}" stroke-width="2" ${dash}/>`
		);
	};
	["a", "b", "c"].forEach((zone, i) => {
		const x = 108 + i * 224;
		const cx = x + 100;
		s +=
			R(
				x,
				432,
				200,
				322,
				"none",
				14,
				stroke(grid, 2, 'stroke-dasharray="6 6"'),
			) +
			T(x + 18, 462, `AZ ${zone}`, 18, muted, 700) +
			L(cx, 402, cx, 488, "#7aa7c7", 2) +
			task(x + 18, 488) +
			task(x + 106, 488) +
			L(x + 56, 488, x + 144, 488, "#7aa7c7", 2);
	});
	// The sync label sits on its connector, covering the AZ borders behind it.
	s +=
		cylinder(208, 598, false) +
		T(208, 712, "DB primary", 18, slate, 700, MID) +
		cylinder(432, 598, true) +
		T(432, 712, "DB standby", 18, slate, 700, MID) +
		L(256, 630, 384, 630, sky, 2, 'stroke-dasharray="5 5"') +
		R(292, 616, 56, 28, "#fff", 14, stroke(sky, 1.5)) +
		T(320, 635, "sync", 17, "#075985", 700, MID);
	s +=
		card(836, 288, 304, 420) +
		T(868, 340, "Checks", 26, slate, 700) +
		T(868, 370, "Last plan · demo", 18, muted);
	[
		["Policy checks", "48 of 48 passed"],
		["Residency guard", "Jakarta region only"],
		["Burn-rate alarms", "2 alarms armed"],
	].forEach(([title, detail], i) => {
		const y = 436 + i * 100;
		s +=
			C(884, y - 7, 16, emerald) +
			tick(884, y - 7, "#fff", 2.5) +
			T(912, y, title, 21, slate, 700) +
			T(912, y + 28, detail, 18, muted) +
			(i < 2 ? L(868, y + 54, 1108, y + 54, "#e2e8f0", 1.5) : "");
	});
	return scene(
		"Cloud Platform Kit: a Jakarta-region blueprint across three availability zones with a checks summary",
		"#e6ebf2",
		s,
	);
}

function continuum() {
	const ink = "#10201c";
	const deep = "#0c2823";
	const muted = "#64748b";
	const soft = "#a7c4bb";
	// Risk badges follow the product's Badge component: tint, border and ink.
	const levels = {
		CRITICAL: ["#fef2f2", "#991b1b", 118, "#fecaca"],
		HIGH: ["#fffbeb", "#92400e", 72, "#fde68a"],
		MEDIUM: ["#f1f5f9", "#334155", 96, "#e2e8f0"],
		LOW: ["#ecfdf5", "#065f46", 64, "#a7f3d0"],
	};
	const level = (x, y, name) => {
		const [fill, colour, w, edge] = levels[name];
		return chip(x - w, y, w, name, fill, colour, 30, 17, stroke(edge, 1.5));
	};
	let s = head(
		"Continuum",
		"See where critical knowledge rests on one person.",
		ink,
		muted,
	);
	s +=
		card(60, 196, 600, 604) +
		T(92, 248, "Knowledge areas", 26, ink, 700) +
		T(92, 278, "Demo workspace · synthetic data", 18, muted);
	// Sorted by risk, with levels from the spec's effective-expert thresholds.
	// Production Line 4 is HIGH today, matching "before" in the simulation.
	[
		["Customs Clearance", "Procurement", 91, [100], "1.0", "CRITICAL"],
		[
			"Production Line 4 Troubleshooting",
			"Manufacturing",
			96,
			[95, 12, 5],
			"1.4",
			"HIGH",
		],
		["Month-End Closing", "Finance", 88, [90, 40, 20], "2.2", "MEDIUM"],
		["Authentication Service", "Engineering", 74, [84, 79, 72], "3.0", "LOW"],
	].forEach(([name, department, criticality, shares, experts, risk], i) => {
		const y = 300 + i * 120;
		const total = shares.reduce((a, b) => a + b, 0);
		s +=
			T(92, y + 30, name, 21, ink, 700) +
			level(628, y + 10, risk) +
			T(92, y + 56, `${department} · criticality ${criticality}%`, 17, muted);
		let x = 92;
		shares.forEach((share, j) => {
			const w = Math.round((220 * share) / total);
			s += R(x, y + 72, w - 3, 14, ["#065f46", "#34d399", "#a7f3d0"][j], 3);
			x += w;
		});
		s += T(330, y + 85, `${experts} effective experts`, 18, ink, 600);
		if (i < 3) s += L(92, y + 106, 628, y + 106, "#e2e8f0", 1.5);
	});
	// Key-person availability simulation
	s +=
		card(692, 196, 448, 604, deep) +
		caps(724, 248, "SIMULATION", "#6ee7b7") +
		T(724, 288, "Unavailable for 30 days", 26, "#fff", 700) +
		R(724, 306, 384, 70, "#16352f", 14, stroke("#2c5a4f", 1.5)) +
		C(760, 341, 20, "#d1fae5") +
		T(760, 347, "BS", 17, deep, 700, MID) +
		T(794, 334, "Budi S.", 20, "#fff", 700) +
		T(794, 360, "Senior maintenance engineer", 17, soft) +
		T(724, 420, "Affected knowledge areas", 18, soft, 600);
	[
		["Production Line 4 Troubleshooting", "HIGH", "CRITICAL"],
		["Hydraulic Calibration", "MEDIUM", "HIGH"],
	].forEach(([name, before, after], i) => {
		const y = 436 + i * 92;
		const [, , w] = levels[before];
		s +=
			R(724, y, 384, 80, "#13302a", 12) +
			T(744, y + 30, name, 19, "#fff", 700) +
			level(744 + w, y + 42, before) +
			T(744 + w + 18, y + 63, "→", 20, soft, 700) +
			level(744 + w + 48 + levels[after][2], y + 42, after);
	});
	s +=
		T(724, 660, "Organizational coverage", 18, soft, 600) +
		chip(1032, 638, 76, "DEMO", "#1f4a40", "#d1fae5", 30, 17);
	[
		["Before", 0.82, "#6ee7b7"],
		["After", 0.39, "#f59e0b"],
	].forEach(([label, v, fill], i) => {
		const y = 706 + i * 46;
		s +=
			T(724, y, label, 18, soft, 600) +
			R(800, y - 12, 228, 12, "#24483f", 6) +
			R(800, y - 12, Math.round(228 * v), 12, fill, 6) +
			T(1108, y, `${Math.round(v * 100)}%`, 22, "#fff", 750, END);
	});
	return scene(
		"Continuum: knowledge areas with concentration risk and a simulation of one key person being unavailable",
		"#eef1eb",
		s,
		CONCEPT,
	);
}

function rukisa() {
	const forest = "#232a24";
	const ivory = "#f5f0e7";
	const champagne = "#d8c7a9";
	const parchment = "#e9e1d3";
	const ink = "#25302a";
	const muted = "#58695b";
	const sage = "#a4b09a";
	const border = "#d5cebf";
	const names = (x, y, size) =>
		runs(x, y, size, forest, 400, SERIF, [
			["Laras "],
			["&", `font-style="italic" fill="${muted}"`],
			[" Bima"],
		]);
	const wordmark = (x, y) =>
		runs(x, y, 22, forest, 400, SERIF, [["rukisa"], [".", `fill="${muted}"`]]);
	let s =
		T(60, 104, "Rukisa", 56, forest, 400, SERIF) +
		T(
			60,
			150,
			"The moments you missed. The memories they made.",
			26,
			muted,
			400,
			`${SERIF} font-style="italic"`,
		);
	// The table QR a guest scans, centred on the phone beside it
	s +=
		card(64, 308, 232, 380, "#fbf8f2", 14) +
		R(78, 322, 204, 352, "none", 8, stroke(champagne, 1.5)) +
		runs(180, 378, 24, forest, 400, `${SERIF} ${MID}`, [
			["Laras "],
			["&", `font-style="italic" fill="${muted}"`],
			[" Bima"],
		]) +
		L(150, 398, 210, 398, champagne, 1.5) +
		qr(117, 432, 6, forest, "#fbf8f2", 2611);
	for (const [x, y, dx, dy] of [
		[98, 412, 1, 1],
		[262, 412, -1, 1],
		[98, 576, 1, -1],
		[262, 576, -1, -1],
	])
		s += P(`M${x} ${y + dy * 22}V${y}H${x + dx * 22}`, "none", muted, 3, ROUND);
	s +=
		T(180, 620, "Bagikan fotomu", 18, muted, 600, MID) +
		T(180, 644, "untuk mereka.", 18, muted, 600, MID);
	// Flow markers: the scan opens the guest page, and its photos reach the
	// couple's private gallery.
	const flow = (cx, cy) =>
		C(cx, cy, 13, forest) +
		P(
			`M${cx - 6} ${cy}H${cx + 5}M${cx + 1} ${cy - 5}l5 5-5 5`,
			"none",
			ivory,
			2.5,
			ROUND,
		);
	s += flow(314, 498) + flow(672, 498);
	// Guest upload screen, as the product's own guest page shows it. The phone
	// shares the gallery's band (196 to 800).
	s +=
		phone(332, 196, 320, 604, forest, ivory) +
		wordmark(364, 274) +
		caps(364, 308, "PERNIKAHAN · 14 NOV", muted) +
		names(364, 350, 32) +
		T(364, 390, "Mengirim 4 foto", 22, forest, 400, SERIF) +
		T(364, 416, "Setiap foto diperiksa server", 17, muted) +
		T(364, 438, "dulu sebelum ditandai tersimpan.", 17, muted);
	[
		[sage, "done", "Tersimpan", 1],
		[forest, "done", "Tersimpan", 1],
		[champagne, "sending", "Mengirim 64%", 0.64],
		[ink, "waiting", "Menunggu", 0],
	].forEach(([tone, state, label, progress], i) => {
		const x = 364 + (i % 2) * 140;
		const y = 458 + Math.floor(i / 2) * 156;
		s +=
			R(x, y, 124, 104, tone, 6, state === "waiting" ? 'opacity=".55"' : "") +
			R(x + 8, y + 8, 34, 24, "#f5f0e7eb", 4) +
			T(x + 25, y + 26, `0${i + 1}`, 17, forest, 700, MID) +
			(state === "done" ? tick(x + 8, y + 126, forest, 2.5) : "") +
			T(
				x + (state === "done" ? 20 : 0),
				y + 132,
				label,
				17,
				state === "waiting" ? muted : ink,
				600,
			) +
			R(x, y + 142, 124, 5, parchment, 2.5) +
			(progress
				? R(x, y + 142, Math.round(124 * progress), 5, forest, 2.5)
				: "");
	});
	// The couple's private gallery
	s +=
		card(692, 210, 448, 580, "#fbf9f4", 20) +
		wordmark(724, 258) +
		T(1108, 258, "Dasbor", 17, muted, 600, END) +
		L(692, 278, 1140, 278, border, 1.5) +
		caps(724, 316, "SABTU, 14 NOVEMBER 2026", muted) +
		names(724, 358, 30);
	for (const [label, x, active] of [
		["Ringkasan", 724, false],
		["Foto", 846, true],
		["Pengaturan", 916, false],
	])
		s += T(x, 402, label, 18, active ? forest : muted, active ? 700 : 500);
	s +=
		L(724, 416, 1108, 416, border, 1.5) +
		L(846, 416, 884, 416, forest, 3) +
		R(724, 436, 188, 46, forest, 12) +
		P("M748 449v14M742 457l6 6 6-6M740 469h16", "none", ivory, 2, ROUND) +
		T(768, 465, "Unduh foto asli", 18, ivory, 700) +
		T(926, 465, "ZIP · kualitas penuh", 17, muted);
	for (const [label, x, w, active] of [
		["Semua 128", 724, 110, true],
		["Favorit 12", 842, 106, false],
		["Tersembunyi 3", 956, 140, false],
	])
		s += chip(
			x,
			500,
			w,
			label,
			active ? forest : "#fbf9f4",
			active ? ivory : forest,
			34,
			17,
			active ? "" : stroke(border, 1.5),
		);
	[forest, champagne, sage, parchment, ink, sage].forEach((tone, i) => {
		const x = 724 + (i % 3) * 130;
		const y = 552 + Math.floor(i / 3) * 112;
		s += R(x, y, 120, 102, tone, 6);
		if (i === 1 || i === 4)
			s +=
				C(x + 98, y + 22, 15, "#f5f0e7eb") + star(x + 98, y + 22, 10, forest);
	});
	return scene(
		"Rukisa: a guest scans the table QR, sends photos from a phone, and the couple keeps favourites and downloads originals",
		ivory,
		s,
	);
}

function videoClipper() {
	const bg = "#0e1014";
	const surface = "#171a21";
	const border = "#2a2f3a";
	const text = "#f4f4f5";
	const muted = "#a1a1aa";
	const studio = "#1f2430";
	const floor = "#262b36";
	const speakerA = "#4b5563";
	const speakerB = "#64748b";
	const yellow = "#ffd400";
	const green = "#44aa77";
	const approved = "#d6f5d6";
	const panel = (x, y, w, h) => R(x, y, w, h, surface, 24, stroke(border, 2));
	const dome = (cx, top, half, bottom, fill) =>
		P(
			`M${cx - half} ${bottom}C${cx - half} ${top} ${cx + half} ${top} ${cx + half} ${bottom}Z`,
			fill,
		);
	const outline = `${MID} stroke="#000000" stroke-width="5" paint-order="stroke" stroke-linejoin="round"`;
	let s = head(
		"AI Video Clipper",
		"Long talks in. Reviewed 9:16 and 16:9 clips out.",
		text,
		muted,
	);
	// Source frame: the active speaker sits inside the dashed 9:16 crop window,
	// and everything outside the window is dimmed.
	s +=
		panel(60, 190, 640, 410) +
		caps(88, 228, "SOURCE 16:9", muted) +
		T(672, 228, "00:13:31", 18, muted, 600, END) +
		'<clipPath id="clipper-frame"><rect x="84" y="246" width="592" height="333" rx="12"/></clipPath>' +
		R(84, 246, 592, 333, studio, 12) +
		'<g clip-path="url(#clipper-frame)">' +
		R(84, 520, 592, 59, floor, 0) +
		C(230, 392, 38, speakerA) +
		dome(230, 400, 80, 600, speakerA) +
		C(520, 392, 38, speakerB) +
		dome(520, 400, 80, 600, speakerB) +
		R(84, 246, 342, 333, "#0e101499", 0) +
		R(614, 246, 62, 333, "#0e101499", 0) +
		"</g>" +
		R(184, 344, 92, 96, "none", 8, stroke(muted, 1.5)) +
		R(474, 344, 92, 96, "none", 8, stroke(yellow, 2.5)) +
		R(
			426,
			246,
			188,
			333,
			"none",
			4,
			stroke(yellow, 3, 'stroke-dasharray="10 8"'),
		) +
		chip(444, 268, 152, "Active speaker", yellow, "#111111", 32, 15);
	// Evidence timeline: waveform, diarized speaker lanes and the two selected clips.
	s +=
		panel(60, 620, 640, 200) +
		caps(88, 656, "EVIDENCE TIMELINE", muted) +
		T(672, 656, "21:24", 18, muted, 600, END);
	const rnd = random(11);
	const clips = [
		[180, 300, green],
		[430, 560, yellow],
	];
	for (let x = 88; x <= 668; x += 8) {
		const h = 4 + Math.round(rnd() * 22);
		const clip = clips.find(([a, b]) => x >= a && x <= b);
		s += R(x, 706 - h, 4, h * 2, clip ? clip[2] : "#3b4252", 2);
	}
	for (const [a, b, lane] of [
		[88, 172, 1],
		[178, 318, 0],
		[324, 422, 1],
		[428, 566, 0],
		[572, 668, 1],
	])
		s += R(a, 740 + lane * 12, b - a, 8, lane ? speakerA : speakerB, 4);
	s +=
		L(470, 672, 470, 762, text, 2) +
		C(470, 672, 5, text) +
		R(180, 770, 120, 32, green, 8) +
		T(240, 791, "c003 · 7.9", 15, "#0b1a12", 700, MID) +
		R(430, 770, 130, 32, yellow, 8) +
		T(495, 791, "c007 · 8.6", 15, "#111111", 700, MID);
	// The vertical clip: title overlay on top, bold-pop captions with the active word in yellow.
	s +=
		phone(756, 190, 300, 548, border, studio) +
		'<clipPath id="clipper-phone"><rect x="768" y="202" width="276" height="524" rx="38"/></clipPath>' +
		'<g clip-path="url(#clipper-phone)">' +
		R(768, 600, 276, 126, floor, 0) +
		C(906, 440, 66, speakerB) +
		dome(906, 450, 132, 760, speakerB) +
		"</g>" +
		R(790, 262, 232, 76, "#000000", 10) +
		T(906, 293, "Why the station", 22, "#ffffff", 750, MID) +
		T(906, 322, "is never quiet", 22, "#ffffff", 750, MID) +
		runs(906, 628, 30, "#ffffff", 800, outline, [["the station is"]]) +
		runs(906, 666, 30, "#ffffff", 800, outline, [
			["never", `fill="${yellow}"`],
			[" quiet"],
		]) +
		chip(
			756,
			756,
			150,
			"9:16 · 16:9",
			surface,
			text,
			36,
			17,
			stroke(border, 1.5),
		) +
		chip(918, 756, 222, "QA: 12 of 12 pass", approved, "#14532d", 36, 17);
	return scene(
		"AI Video Clipper: a 16:9 interview frame with the active speaker inside a 9:16 crop window, an evidence timeline with two selected clips, and the vertical clip with a title and word-highlight captions",
		bg,
		s,
	);
}

function competitionCms() {
	const paper = "#f4f6f3";
	const ink = "#141a14";
	const muted = "#5b6275";
	const line = "#d8ddd6";
	const green = "#47a03b";
	const navy = "#0b1d3a";
	const gold = "#f2b705";
	const blue = "#1f5fbf";
	const panel = (x, y, w, h) => R(x, y, w, h, "#ffffff", 24, stroke(line, 2));
	const field = (y, label) =>
		caps(88, y, label, muted) +
		R(88, y + 12, 404, 48, paper, 10, stroke(line, 1.5));
	let s = head(
		"Competition Management System",
		"One form in. A branded competition site out.",
		ink,
		muted,
	);
	// The organiser's form: four finished steps and the review step in progress.
	s +=
		panel(60, 190, 460, 610) +
		caps(88, 230, "NEW COMPETITION", muted) +
		T(492, 230, "Step 5 of 5", 17, green, 700, END);
	for (let i = 0; i < 5; i++) {
		const x = 104 + i * 93;
		if (i < 4) {
			s +=
				L(x + 16, 268, x + 77, 268, green, 3) +
				C(x, 268, 16, green) +
				tick(x + 1, 268, "#ffffff", 3);
		} else {
			s +=
				C(x, 268, 16, "#ffffff", stroke(green, 3)) +
				T(x, 274, "5", 16, green, 800, MID);
		}
	}
	s +=
		field(318, "COMPETITION") +
		T(106, 361, "Piala Kenari U-15", 21, ink, 650) +
		field(410, "ADDRESS") +
		runs(106, 453, 20, ink, 650, "", [
			["piala-kenari"],
			[".example.org", `fill="${muted}" font-weight="500"`],
		]) +
		tick(470, 446, green, 3) +
		T(88, 494, "Available", 16, green, 700) +
		caps(88, 530, "COLOURS", muted);
	[blue, navy, gold].forEach((tone, i) => {
		s +=
			R(88 + i * 136, 544, 124, 44, paper, 10, stroke(line, 1.5)) +
			C(112 + i * 136, 566, 12, tone) +
			T(132 + i * 136, 572, tone.toUpperCase(), 15, ink, 600);
	});
	s +=
		field(616, "DISPLAY FONT") +
		T(106, 659, "BEBAS NEUE", 22, ink, 800, 'letter-spacing="2"') +
		R(88, 712, 404, 56, green, 12) +
		T(290, 747, "Pay and create", 22, "#ffffff", 700, MID);
	// The rollout: every step recorded, ending with the owner's email.
	s +=
		panel(548, 190, 592, 310) +
		caps(576, 230, "ROLLOUT", muted) +
		T(1112, 230, "16 of 16 steps", 17, green, 700, END) +
		R(576, 246, 536, 8, green, 4);
	[
		"validate",
		"secrets",
		"repo",
		"repo files",
		"storage",
		"database",
		"broker",
		"hub",
		"image",
		"files",
		"init",
		"up",
		"route",
		"dns (wildcard)",
		"verify",
		"notify",
	].forEach((name, i) => {
		const x = i < 8 ? 586 : 864;
		const y = 284 + (i % 8) * 26;
		s +=
			C(x, y - 5, 9, green) +
			tick(x + 1, y - 5, "#ffffff", 2.2) +
			T(x + 20, y, name, 17, ink, 500);
	});
	// The new competition, live on its own subdomain.
	s +=
		panel(548, 524, 592, 276) +
		R(572, 544, 544, 36, paper, 18) +
		C(594, 562, 6, green) +
		T(610, 568, "piala-kenari.example.org", 17, ink, 600) +
		chip(1036, 548, 64, "LIVE", green, "#ffffff", 28, 14) +
		R(572, 592, 544, 60, navy, 10) +
		C(606, 622, 20, gold) +
		T(606, 628, "PK", 15, navy, 800, MID) +
		T(640, 631, "PIALA KENARI U-15", 22, "#ffffff", 800, 'letter-spacing="2"') +
		caps(588, 684, "STANDINGS", muted) +
		T(1000, 684, "P", 15, muted, 700, MID) +
		T(1080, 684, "PTS", 15, muted, 700, MID);
	[
		["1", "Kenari Muda", "3", "9"],
		["2", "Bintang Pantai", "3", "6"],
		["3", "Bukit Hijau FC", "3", "3"],
	].forEach(([pos, team, played, pts], i) => {
		const y = 716 + i * 30;
		s +=
			T(592, y, pos, 17, muted, 700) +
			T(620, y, team, 18, ink, 600) +
			T(1000, y, played, 17, ink, 500, MID) +
			T(1080, y, pts, 17, ink, 800, MID) +
			(i < 2 ? L(588, y + 11, 1100, y + 11, line, 1) : "");
	});
	return scene(
		"Competition Management System: a five-step competition form on its review step, a rollout panel with all sixteen steps done, and the new competition site live on its own subdomain",
		paper,
		s,
	);
}

export const newScenes = [
	["mining-haul-dispatch", haulDispatch],
	["mining-fatigue-guard", fatigueGuard],
	["trayek-intercity-bus-booking", trayek],
	["rock-coal-field-scanner", rockScanner],
	["predictive-maintenance-asset-health", assetHealth],
	["text-to-sql-analytics-copilot", textToSql],
	["payment-ledger-reconciliation", ledger],
	["llm-gateway-evaluation-platform", gateway],
	["call-quality-assurance-ai", callQuality],
	["clinic-queue-appointments", clinicQueue],
	["cloud-platform-kit-aws-jakarta", cloudKit],
	["continuum-knowledge-resilience", continuum],
	["rukisa-wedding-photo-sharing", rukisa],
	["ai-video-clipper", videoClipper],
	["competition-management-system", competitionCms],
];
