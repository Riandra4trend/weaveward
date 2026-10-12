import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Project-specific editorial compositions. Synthetic interfaces are explicitly
// labelled; the two embedded source assets retain their screenshot/demo context.
// Do not point this script at application uploads, screenshots of private data,
// or runtime directories. Inputs below are reviewed public portfolio assets.
const E = (s) =>
	String(s)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll('"', "&quot;");
const R = (x, y, w, h, fill = "#fff", r = 24, extra = "") =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const T = (x, y, s, size = 28, fill = "#172b30", weight = 500, extra = "") =>
	`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${E(s)}</text>`;
const C = (x, y, r, fill, extra = "") =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const L = (x, y, x2, y2, color, width = 2, extra = "") =>
	`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
const P = (d, fill, stroke = "none", width = 2, extra = "") =>
	`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const tag = (x, y, label, fill, ink, w = 220) =>
	R(x, y, w, 42, fill, 21) + T(x + 18, y + 28, label, 20, ink, 650);
const card = (x, y, w, h, fill = "#fff", r = 24) =>
	`<g filter="url(#shadow)">${R(x, y, w, h, fill, r)}</g>`;
function scene(
	title,
	bg,
	body,
	disclosure = "INTERFACE ILLUSTRATION / DEMO DATA",
) {
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 900" role="img" aria-labelledby="title desc"><title id="title">${E(title)}</title><desc id="desc">${E(disclosure === "REVIEWED SYNTHETIC SCENE / DEMO DATA" ? "A synthetic cafe scene from the project's simulator, presented with illustrative event-review controls. No real people or camera footage." : disclosure === "ACTUAL WEAVEWARD WEBSITE / LOCAL CAPTURE" ? "A screenshot of the Weaveward company website captured locally, with no visitor or enquiry data." : "An original project-specific interface illustration. All amounts, people and events are synthetic. This is not an application screenshot.")}</desc><defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="22" flood-color="#14242d" flood-opacity=".12"/></filter><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity=".15"/></pattern></defs><g font-family="Arial, Helvetica, sans-serif">${R(0, 0, 1200, 900, bg, 0)}${body}${T(54, 866, disclosure, 16, bg === "#0c2f27" || bg === "#112d40" || bg === "#2c224f" ? "#c2d4d1" : "#536473", 600, 'letter-spacing="1.5"')}</g></svg>`;
}

function finly() {
	let s =
		C(1130, 95, 230, "#315343") +
		C(85, 910, 320, "#173f31") +
		T(60, 110, "finly.", 60, "#e2f2b6", 750) +
		T(60, 154, "A little clarity for everyday money.", 27, "#c8dbd0");
	s +=
		card(78, 225, 435, 510, "#f6f8ed", 30) +
		T(112, 280, "Dinner, shared fairly", 32, "#234a39", 700) +
		T(112, 320, "DEMO SPLIT BILL", 18, "#6d7d61", 600, 'letter-spacing="2"') +
		R(108, 348, 375, 110, "#dfecaf", 18) +
		T(133, 388, "TOTAL TO SPLIT", 17, "#5c703b", 600) +
		T(133, 433, "Rp 450.000", 38, "#2b4b30", 750);
	["Member A", "Member B", "Member C"].forEach((n, i) => {
		const y = 510 + i * 70;
		s +=
			C(135, y, 20, ["#cdddaa", "#c8ddd0", "#e8d9bc"][i]) +
			T(135, y + 7, "ABC"[i], 20, "#3a5d40", 700, 'text-anchor="middle"') +
			T(170, y + 7, n, 24, "#39563c", 600) +
			T(455, y + 7, "150.000", 23, "#39563c", 600, 'text-anchor="end"');
	});
	s +=
		R(568, 110, 408, 690, "#081f19", 52) +
		R(580, 122, 384, 666, "#fcfdf7", 42) +
		R(696, 139, 152, 30, "#081f19", 15) +
		T(611, 218, "Your money", 35, "#244b3a", 750) +
		T(611, 253, "Sample wallet", 22, "#758270");
	s +=
		R(610, 280, 324, 162, "#205740", 24) +
		T(637, 322, "BALANCE", 18, "#c6d8bd", 600) +
		T(637, 377, "Rp 2.450.000", 35, "#fff", 700) +
		T(637, 414, "Demo account", 21, "#c6d8bd");
	s += T(612, 490, "Recent spending", 27, "#244b3a", 700);
	[
		["Coffee", "45.000", "#d9e9b2"],
		["Groceries", "125.000", "#d4e4dd"],
		["Shared dinner", "150.000", "#efdfc1"],
	].forEach(([n, v, f], i) => {
		const y = 524 + i * 71;
		s +=
			R(610, y, 44, 44, f, 12) +
			T(670, y + 28, n, 23, "#3c5944", 500) +
			T(932, y + 28, v, 21, "#3c5944", 600, 'text-anchor="end"');
	});
	s +=
		R(988, 492, 150, 139, "#ddebaf", 23) +
		T(1063, 547, "SPLIT", 22, "#3a562e", 700, 'text-anchor="middle"') +
		T(1063, 585, "TOGETHER", 18, "#3a562e", 600, 'text-anchor="middle"');
	return scene(
		"Finly: personal wallet and shared dinner bill illustration",
		"#0c2f27",
		s,
	);
}

function football() {
	let s =
		T(60, 99, "Football Coach AI", 48, "#173d2b", 750) +
		T(60, 142, "Training, with a plan behind it.", 28, "#5b735e");
	s +=
		card(65, 200, 700, 580, "#326a43", 25) +
		R(92, 228, 646, 522, "none", 0, 'stroke="#d7e5c5" stroke-width="3"') +
		L(415, 228, 415, 750, "#d7e5c5", 3) +
		C(415, 489, 80, "none", 'stroke="#d7e5c5" stroke-width="3"') +
		R(92, 378, 95, 220, "none", 0, 'stroke="#d7e5c5" stroke-width="3"') +
		R(643, 378, 95, 220, "none", 0, 'stroke="#d7e5c5" stroke-width="3"') +
		C(415, 489, 5, "#d7e5c5");
	s += P(
		"M205 568 338 340 467 586 612 386",
		"none",
		"#dcec9e",
		5,
		'stroke-dasharray="12 10" stroke-linecap="round"',
	);
	[
		[205, 568],
		[338, 340],
		[467, 586],
		[612, 386],
		[330, 658],
		[560, 655],
	].forEach(([x, y], i) => {
		s +=
			C(
				x,
				y,
				25,
				i < 4 ? "#f5f7de" : "#d8bc68",
				'stroke="#234e31" stroke-width="4"',
			) + T(x, y + 9, i + 1, 24, "#234e31", 700, 'text-anchor="middle"');
	});
	s += tag(105, 250, "PASSING & MOVEMENT", "#eef4e0", "#2c5331", 300);
	s +=
		card(810, 243, 325, 490, "#fff", 24) +
		T(844, 295, "This week", 32, "#254d34", 700) +
		tag(842, 325, "U14 / DEMO SQUAD", "#edf3e8", "#658153", 254);
	[
		["MON", "Passing & movement", "Coach approved"],
		["WED", "Small-sided games", "Draft session"],
		["SAT", "Match preparation", "Ready to review"],
	].forEach(([d, n, a], i) => {
		const y = 415 + i * 105;
		s +=
			T(845, y, d, 18, "#7c8e70", 700) +
			T(845, y + 33, n, 22, "#2e5037", 600) +
			T(845, y + 61, a, 19, "#7c8e70");
		if (i < 2) s += L(845, y + 77, 1099, y + 77, "#e3ebde");
	});
	return scene(
		"Football Coach AI: training pitch and coach-approved weekly sessions",
		"#e6eee0",
		s,
	);
}

function logistics() {
	let s =
		T(58, 100, "Logistics Intelligent", 47, "#fff", 750) +
		T(58, 145, "A clear route through a changing day.", 27, "#b4cad4") +
		R(58, 190, 1085, 590, "#e5eef0", 28);
	s += P(
		"M770 190C640 340 865 385 764 530S645 660 675 780",
		"none",
		"#b4d9db",
		90,
	);
	for (let i = 0; i < 6; i++) {
		s += P(`M${75 + i * 185} 195 ${115 + i * 185} 780`, "none", "#fff", 14);
		s += P(`M58 ${236 + i * 93} 1143 ${251 + i * 93}`, "none", "#fff", 12);
	}
	for (let r = 0; r < 5; r++)
		for (let c = 0; c < 6; c++) {
			const x = 92 + c * 175,
				y = 225 + r * 95;
			s += R(x, y, 80 + (c % 2) * 25, 44, "#ccdbda", 7);
		}
	s +=
		P(
			"M162 681 345 421 553 510 734 361 1001 449",
			"none",
			"#fff",
			17,
			'stroke-linecap="round" stroke-linejoin="round"',
		) +
		P(
			"M162 681 345 421 553 510 734 361 1001 449",
			"none",
			"#087a82",
			7,
			'stroke-linecap="round" stroke-linejoin="round"',
		);
	[
		[162, 681],
		[345, 421],
		[553, 510],
		[734, 361],
		[1001, 449],
	].forEach(([x, y], i) => {
		s +=
			C(x, y, 23, "#fff", 'stroke="#087a82" stroke-width="4"') +
			T(x, y + 8, i + 1, 24, "#087a82", 750, 'text-anchor="middle"');
	});
	s +=
		card(87, 215, 370, 137) +
		T(115, 260, "Wave 03 / Van A", 30, "#264650", 700) +
		T(115, 301, "5 stops • Example route", 24, "#67858c");
	s +=
		card(746, 589, 366, 156) +
		C(780, 626, 10, "#da8a43") +
		T(803, 635, "Dispatch draft", 27, "#264650", 700) +
		T(776, 679, "Urgent stop added", 25, "#67858c") +
		T(776, 717, "Review before applying →", 22, "#087a82", 650);
	return scene(
		"Logistics Intelligent: dispatch route map and a change awaiting review",
		"#112d40",
		s,
	);
}

function claims() {
	let s =
		T(60, 105, "Claim Triage", 50, "#422f26", 750) +
		T(60, 153, "Evidence first. A person decides.", 28, "#8b7061");
	s +=
		card(71, 217, 542, 559, "#fffdf8", 22) +
		T(109, 274, "Claim evidence", 32, "#4c392e", 700) +
		tag(108, 301, "SYNTHETIC FILE", "#f1e8dc", "#8b7061", 244);
	s +=
		R(108, 378, 467, 238, "#f1f1e9", 15) +
		P(
			"M179 505 210 454 291 438 405 444 460 479 492 491 492 543 163 543 163 514Z",
			"#e0e3dc",
			"#859086",
			3,
		) +
		P("M229 454 271 447 395 452 427 479 215 479Z", "#b9cac5", "#859086", 3) +
		C(231, 542, 33, "#4d5a55") +
		C(426, 542, 33, "#4d5a55") +
		C(231, 542, 17, "#dae1d9") +
		C(426, 542, 17, "#dae1d9") +
		R(
			426,
			489,
			75,
			52,
			"none",
			6,
			'stroke="#c86846" stroke-width="4" stroke-dasharray="7 5"',
		) +
		T(130, 591, "Example damage region", 22, "#826f61");
	s +=
		L(111, 650, 572, 650, "#e5ddd1") +
		T(110, 692, "Photo + repair details", 26, "#5c493d", 600) +
		T(110, 729, "Source documents remain linked", 22, "#917f71");
	s +=
		card(661, 269, 470, 453, "#eee4d4", 24) +
		T(695, 322, "Officer review", 32, "#5b4431", 700);
	[
		["Documents organised", "#6f825b"],
		["Policy details checked", "#6f825b"],
		["Recommendation ready", "#b78340"],
	].forEach(([v, c], i) => {
		const y = 381 + i * 85;
		s +=
			C(713, y, 18, c) +
			T(713, y + 8, "✓", 24, "#fff", 700, 'text-anchor="middle"') +
			T(748, y + 8, v, 25, "#624f3e", 600);
	});
	s +=
		R(695, 624, 400, 56, "#77533a", 14) +
		T(895, 661, "Review evidence →", 24, "#fff", 650, 'text-anchor="middle"');
	return scene(
		"Claim Triage: annotated vehicle evidence and officer review checklist",
		"#f3eee4",
		s,
	);
}

function spatial() {
	let s =
		T(58, 101, "Spatial Digital Twin", 47, "#362d50", 750) +
		T(58, 149, "Explore the layout before moving it.", 27, "#817595");
	s += '<g transform="translate(0,135) scale(1,.8)">';
	s +=
		P("M149 434 575 227 1044 459 620 698Z", "#ddd8eb", "#9c8eb7", 3) +
		P("M149 434V591L620 825V698Z", "#c6bedb", "#9c8eb7", 3) +
		P("M620 698V825L1044 588V459Z", "#b7afcd", "#9c8eb7", 3);
	s +=
		P("M149 434V287L575 81V227", "#eeeaf5", "#9c8eb7", 3) +
		P("M575 227V81L1044 314V459", "#e4deee", "#9c8eb7", 3);
	s += P(
		"M210 417 580 255 979 465 623 647Z",
		"none",
		"#fcfbfe",
		4,
		'stroke-dasharray="12 8"',
	);
	const table = (x, y) =>
		P(`M${x} ${y}l95-44 118 60-93 48Z`, "#fffaf1", "#bbaeb5", 2) +
		P(`M${x} ${y}v28l120 62v-26Z`, "#d9ccd0", "#bbaeb5", 2) +
		P(`M${x + 120} ${y + 62}l93-48v-28l-93 50Z`, "#c6b9ca", "#bbaeb5", 2);
	s += table(375, 393) + table(654, 526);
	[
		[326, 376],
		[499, 335],
		[475, 485],
		[648, 446],
		[606, 510],
		[778, 468],
		[751, 614],
		[928, 566],
	].forEach(([x, y]) => {
		s +=
			P(`M${x} ${y}l31-15 39 19-31 18Z`, "#8e78ad", "#716086", 2) +
			P(`M${x} ${y}v30l39 21v-29Z`, "#b39dc6", "#716086", 2);
	});
	s += P(
		"M291 474 600 318 901 471",
		"none",
		"#64a5a0",
		9,
		'stroke-linecap="round" stroke-dasharray="12 9"',
	);
	s += "</g>";
	s +=
		card(731, 204, 396, 126) +
		T(761, 251, "Layout B", 30, "#4b3e63", 700) +
		T(761, 293, "Clearance / Compare / Export", 22, "#8b7f9d");
	s +=
		tag(72, 706, "ILLUSTRATIVE FLOOR PLAN", "#fff", "#736088", 353) +
		tag(72, 760, "Check the walking route", "#d8ece6", "#447f74", 323);
	return scene(
		"Spatial Digital Twin: isometric room layout with a highlighted walking route",
		"#f0ecf6",
		s,
	);
}

function finance() {
	let s =
		T(60, 103, "RAG Finance", 49, "#21484b", 750) +
		T(60, 151, "An answer is stronger with its sources.", 27, "#708b8a");
	s +=
		card(92, 215, 601, 562, "#fff", 26) +
		T(127, 269, "Research workspace", 32, "#264c4b", 700) +
		R(125, 303, 535, 91, "#e8f1ef", 16) +
		T(149, 340, "What does the regulation say?", 24, "#3c6561", 600) +
		T(149, 373, "Example research question", 20, "#72948d");
	s +=
		T(127, 447, "A source-grounded response", 28, "#315451", 700) +
		T(127, 492, "Review the relevant articles,", 25, "#6a837e") +
		T(127, 530, "their context and any uncertainty", 25, "#6a837e") +
		T(127, 568, "before making a decision.", 25, "#6a837e");
	s +=
		tag(127, 610, "[1] Official source", "#dbece6", "#447367", 240) +
		tag(127, 666, "[2] Article evidence", "#e6eceb", "#57706c", 260);
	s +=
		card(746, 270, 367, 481, "#f7f4e9", 22) +
		T(779, 329, "Source library", 30, "#6a6855", 700) +
		T(779, 376, "REGULATION", 18, "#9a9681", 700, 'letter-spacing="2"') +
		L(780, 410, 1074, 410, "#d8d7c4", 3) +
		L(780, 448, 1026, 448, "#d8d7c4", 3) +
		L(780, 486, 1063, 486, "#d8d7c4", 3) +
		R(775, 520, 303, 87, "#e6ecd5", 13) +
		T(795, 552, "Article-level citation", 22, "#727e54", 650) +
		T(795, 584, "Context stays attached", 20, "#727e54") +
		T(779, 668, "Open the source ↗", 24, "#597d68", 650);
	return scene(
		"RAG Finance: a research answer paired with article-level source citations",
		"#e8f0eb",
		s,
	);
}

function support() {
	let s =
		T(61, 102, "AI Customer Service", 48, "#352c57", 750) +
		T(61, 150, "Useful answers. A connected handoff.", 27, "#857796");
	s +=
		card(73, 215, 633, 568, "#fff", 27) +
		T(110, 274, "Support conversation", 31, "#443958", 700) +
		tag(485, 243, "DEMO", "#eee7f5", "#79648f", 168);
	s +=
		R(233, 328, 432, 97, "#e8ddf6", 20) +
		T(259, 370, "Can I change my order?", 28, "#624e7e", 600) +
		T(259, 403, "Example customer question", 19, "#927caa");
	s +=
		R(110, 456, 522, 157, "#f2f4f8", 22) +
		T(136, 499, "Let's check the order policy.", 27, "#4d5d70", 600) +
		T(136, 543, "The next step depends on its status.", 23, "#7d8898") +
		tag(135, 563, "Policy source attached", "#e1e8ee", "#6f8091", 327);
	s +=
		L(111, 657, 663, 657, "#e4e6ed") +
		R(110, 681, 552, 56, "#f7f8fa", 16) +
		T(136, 718, "Your message…", 23, "#98a0ae");
	s +=
		card(755, 319, 375, 333, "#49365d", 26) +
		C(804, 376, 20, "#c7b6db") +
		T(841, 386, "Human handoff", 28, "#fff", 650) +
		T(788, 446, "Conversation context", 25, "#d7cadd") +
		T(788, 487, "Policy checks", 25, "#d7cadd") +
		T(788, 528, "Agent CRM", 25, "#d7cadd") +
		R(788, 567, 306, 49, "#d4bbed", 13) +
		T(
			942,
			600,
			"Continue together →",
			22,
			"#49365d",
			650,
			'text-anchor="middle"',
		);
	return scene(
		"AI Customer Service: cited support conversation and a connected human handoff",
		"#eee8f5",
		s,
	);
}

async function retail() {
	const image = (
		await readFile(
			"public/work/retail-cctv-ai/simulated-cafe-occupancy-over-80-percent.jpg",
		)
	).toString("base64");
	let s =
		T(58, 95, "Store & Workforce Vision", 44, "#233e46", 750) +
		T(58, 141, "See the signal. Review the context.", 27, "#70868b") +
		card(57, 190, 1086, 610, "#fff", 25);
	s += `<image href="data:image/jpeg;base64,${image}" x="75" y="209" width="1050" height="590" preserveAspectRatio="xMidYMid slice"/>`;
	s +=
		R(76, 209, 1050, 60, "#122e36", 0) +
		C(107, 240, 8, "#aee1c5") +
		T(127, 248, "Cafe simulator / occupancy scenario", 24, "#fff", 600);
	s +=
		R(103, 635, 500, 130, "#fff", 20) +
		T(129, 679, "Occupancy event", 30, "#2d5158", 700) +
		T(129, 719, "Example alert / manager review", 22, "#6b878b") +
		tag(760, 718, "SYNTHETIC SCENE", "#112e37", "#fff", 308);
	return scene(
		"Store & Workforce Vision: a reviewed synthetic cafe occupancy scene",
		"#e6eff0",
		s,
		"REVIEWED SYNTHETIC SCENE / DEMO DATA",
	);
}

function ball() {
	let s =
		T(60, 99, "Ball Auto-Labelling", 48, "#34452e", 750) +
		T(60, 147, "Small objects deserve a closer look.", 27, "#7b8869");
	s +=
		card(67, 219, 681, 546, "#446b41", 24) +
		R(95, 248, 625, 487, "none", 0, 'stroke="#b7cea6" stroke-width="3"') +
		L(407, 248, 407, 735, "#b7cea6", 3) +
		C(407, 490, 72, "none", 'stroke="#b7cea6" stroke-width="3"');
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 4; c++)
			s += R(
				95 + c * 156,
				248 + r * 162,
				156,
				162,
				"none",
				0,
				'stroke="#d6e7c7" stroke-opacity=".35" stroke-width="2" stroke-dasharray="8 7"',
			);
	s +=
		R(405, 391, 156, 162, "#ffffff13", 0, 'stroke="#ebefab" stroke-width="4"') +
		C(483, 478, 9, "#fff") +
		R(466, 461, 35, 35, "none", 2, 'stroke="#ffffb3" stroke-width="3"');
	[
		[250, 400],
		[622, 612],
	].forEach(([x, y]) => {
		s +=
			C(x, y, 14, "#9fbaba") +
			R(x - 12, y + 18, 24, 48, "#9fbaba", 8) +
			R(
				x - 24,
				y - 23,
				48,
				104,
				"none",
				2,
				'stroke="#9ee0cf" stroke-width="3"',
			);
	});
	s += P("M564 469 785 412", "none", "#83956c", 4, 'stroke-dasharray="9 8"');
	s +=
		card(803, 270, 327, 347, "#f8f9ef", 24) +
		T(836, 323, "Tile detail", 31, "#4f633d", 700) +
		R(830, 351, 274, 213, "#dce6cc", 15) +
		C(967, 455, 56, "#fff", 'stroke="#c2c9b4" stroke-width="2"') +
		P("M951 418 983 418 999 447 981 475 949 475 933 447Z", "#627653") +
		R(885, 371, 164, 163, "none", 5, 'stroke="#617e49" stroke-width="5"');
	s += tag(794, 664, "Editable CVAT boxes", "#fff", "#5d7449", 346);
	return scene(
		"Ball auto-labelling for CVAT: tiled football detection and an enlarged annotation",
		"#edf1e3",
		s,
	);
}

function venue() {
	let s =
		T(61, 97, "Venue & Decor Visualizer", 45, "#713244", 750) +
		T(61, 144, "From a space to a design direction.", 27, "#a37771");
	s += '<g transform="translate(0,70) scale(1,.9)">';
	s +=
		P("M114 625 466 415 1080 658 722 810Z", "#decbbb", "#c7af9b", 2) +
		P("M114 625V301L466 140V415Z", "#eddfd0", "#c7af9b", 2) +
		P("M466 415V140L1080 388V658Z", "#e5d4c2", "#c7af9b", 2);
	s +=
		P(
			"M366 589V403C366 236 576 262 576 457V670",
			"none",
			"#8d354d",
			44,
			'stroke-linecap="round"',
		) + P("M395 600V420C395 303 546 316 546 469V656", "none", "#d5ad75", 16);
	[
		[360, 395],
		[374, 347],
		[398, 307],
		[441, 292],
		[493, 303],
		[536, 340],
		[563, 388],
	].forEach(([x, y], i) => {
		s +=
			C(x, y, 28, ["#c67b7c", "#ebc2b3", "#ab626c"][i % 3]) +
			C(x + 8, y - 11, 10, "#f3dfc4");
	});
	[
		[706, 590],
		[864, 675],
		[639, 699],
	].forEach(([x, y]) => {
		s +=
			`<ellipse cx="${x}" cy="${y}" rx="81" ry="37" fill="#faf2df" stroke="#cebc9b" stroke-width="2"/>` +
			R(x - 5, y + 3, 10, 64, "#b29a79", 2) +
			C(x, y, 11, "#bb805d");
	});
	s += "</g>";
	s +=
		card(758, 213, 373, 127, "#fff9ef", 22) +
		T(788, 261, "Palette direction", 27, "#79434e", 700) +
		["#8d354d", "#c68a76", "#e6d2b0", "#b7ba93"]
			.map((f, i) => C(806 + i * 74, 303, 19, f))
			.join("");
	s += tag(61, 755, "ILLUSTRATIVE EVENT CONCEPT", "#fff7ed", "#96596a", 462);
	return scene(
		"Venue and Decor Visualizer: an original event-layout and decor concept illustration",
		"#f4e9dc",
		s,
	);
}

function skills() {
	let s =
		C(1150, 70, 270, "#443868") +
		C(80, 920, 300, "#382c58") +
		T(60, 102, "IT Skill Meter", 49, "#fff", 750) +
		T(60, 152, "Make the next interview a practice run.", 27, "#c4b6db");
	s +=
		card(76, 221, 672, 560, "#fcfafe", 28) +
		tag(111, 257, "PRACTICE / DEMO", "#ede4f6", "#9075a9", 278) +
		T(111, 365, "Explain a trade-off", 43, "#4b385e", 750) +
		T(111, 418, "you made in a project.", 43, "#4b385e", 750) +
		T(111, 473, "Example interview prompt", 23, "#a594b2");
	for (let i = 0; i < 22; i++) {
		const h = [
			32, 64, 95, 47, 126, 82, 145, 106, 54, 87, 134, 74, 46, 97, 126, 56, 144,
			88, 62, 110, 71, 30,
		][i];
		s += R(119 + i * 25, 626 - h / 2, 10, h, i < 14 ? "#906ac2" : "#d5c5e5", 5);
	}
	s +=
		R(112, 714, 590, 3, "#ede6f2", 0) +
		T(113, 751, "Spoken answer / Review feedback", 22, "#9781a8");
	s +=
		card(801, 358, 325, 283, "#e7d8f5", 25) +
		C(850, 410, 19, "#9b73bd") +
		T(886, 421, "Feedback", 29, "#624679", 700) +
		T(835, 484, "Structure", 25, "#85699c", 650) +
		T(835, 530, "Clarity", 25, "#85699c", 650) +
		T(835, 576, "Next practice step", 25, "#85699c", 650);
	return scene(
		"IT Skill Meter: spoken interview practice with a prompt and feedback illustration",
		"#2c224f",
		s,
	);
}

async function website() {
	const image = (
		await readFile(
			"public/work/weaveward-company-website/website-screenshot.png",
		)
	).toString("base64");
	let s =
		T(61, 100, "Weaveward", 54, "#103867", 750) +
		T(61, 149, "Clear services. Connected possibilities.", 28, "#6887a6");
	s +=
		card(57, 208, 1086, 561, "#fff", 25) +
		R(57, 208, 1086, 60, "#e5edfa", 25) +
		R(57, 241, 1086, 27, "#e5edfa", 0) +
		C(90, 239, 7, "#7da3d5") +
		C(115, 239, 7, "#a8c0e4") +
		C(140, 239, 7, "#c5d5ec") +
		T(190, 247, "Company website / actual page capture", 21, "#6a89b1", 600) +
		`<image href="data:image/png;base64,${image}" x="66" y="280" width="1068" height="483" preserveAspectRatio="xMidYMid meet"/>`;
	return scene(
		"Weaveward company website: actual locally captured homepage",
		"#e9f1fc",
		s,
		"ACTUAL WEAVEWARD WEBSITE / LOCAL CAPTURE",
	);
}

const images = [
	["finly-personal-finance-split-bill-app", finly()],
	["football-coach-ai", football()],
	["last-mile-delivery-fleet-optimization", logistics()],
	["motor-insurance-claim-triage", claims()],
	["spatial-digital-twin", spatial()],
	["finance-tax-regulatory-research-assistant", finance()],
	["ai-customer-service-platform", support()],
	["retail-cctv-ai", await retail()],
	["ball-auto-labelling-cvat", ball()],
	["ai-venue-event-decor-visualizer", venue()],
	["it-skill-meter-ai-interview-practice", skills()],
	["weaveward-company-website", await website()],
];
for (const [slug, svg] of images) {
	const directory = path.join("public", "work", slug);
	await mkdir(directory, { recursive: true });
	await writeFile(path.join(directory, "interface-preview.svg"), svg + "\n");
	await sharp(Buffer.from(svg))
		.resize(1200, 900)
		.png({ compressionLevel: 9 })
		.toFile(path.join(directory, "interface-preview.png"));
}
console.log(
	`Generated ${images.length} distinct project cover compositions and sharing PNGs.`,
);
