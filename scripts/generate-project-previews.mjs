import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Code-native illustrations, not screenshots. All names, amounts and events are
// synthetic. Keep the disclosure in both the image and the portfolio caption.
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const box = (x, y, w, h, fill = "#fff", radius = 14, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" ${extra}/>`;
const text = (x, y, value, size = 16, fill = "#172537", weight = 400, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${escape(value)}</text>`;
const circle = (x, y, r, fill, extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, stroke = "#e5ebef", width = 1, extra = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
const pill = (x, y, label, fill = "#e8f3ef", ink = "#21684d", width = 110) => box(x, y, width, 28, fill, 14) + text(x + 13, y + 19, label, 11, ink, 600);
const nav = (brand, items, accent) => text(99, 139, brand, 23, "#172537", 750) + text(99, 161, "PRODUCT WORKSPACE", 9, "#657787", 600, 'letter-spacing="1.8"') + items.map((label, i) => `${i === 0 ? box(88, 198 + i * 49, 172, 38, accent + "13", 9) : ""}${box(104, 212 + i * 49, 12, 12, i === 0 ? accent : "#c9d4dc", 3)}${text(129, 223 + i * 49, label, 13, i === 0 ? accent : "#647585", i === 0 ? 650 : 400)}`).join("") + box(88, 590, 172, 62, "#f2f6f8", 10) + circle(110, 620, 11, accent) + text(132, 616, "Demo workspace", 11, "#2c3b48", 600) + text(132, 634, "Sample data only", 10, "#74838e");
function frame(title, brand, items, accent, backdrop, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 800" role="img" aria-labelledby="title desc"><title id="title">${escape(title)}</title><desc id="desc">Illustrative product interface using synthetic demo data. This is not a screenshot or a production performance claim.</desc><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="${backdrop}"/><stop offset="1" stop-color="#e6eef1"/></linearGradient><filter id="shadow" x="-20%" y="-25%" width="140%" height="160%"><feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#162438" flood-opacity=".15"/></filter></defs><g font-family="Arial, Helvetica, sans-serif">${box(0, 0, 1280, 800, "url(#bg)", 0)}${circle(1220, 0, 250, "#ffffff", 'opacity=".28"')}${circle(0, 790, 220, accent, 'opacity=".06"')}<g filter="url(#shadow)">${box(70, 90, 1140, 590, "#fff", 20)}</g>${box(70, 90, 208, 590, "#fafcfd", 20)}${box(258, 90, 20, 590, "#fafcfd", 0)}${line(278, 90, 278, 680)}${nav(brand, items, accent)}${text(310, 132, "WORKSPACE / OVERVIEW", 10, "#76848f", 600, 'letter-spacing="1.4"')}${circle(1152, 126, 14, accent + "25")}${text(1145, 131, "D", 12, accent, 650)}${line(278, 154, 1210, 154)}${content}${text(74, 735, brand.toUpperCase(), 12, "#43596b", 650, 'letter-spacing="2"')}${text(1208, 735, "INTERFACE ILLUSTRATION · DEMO DATA", 10, "#657987", 600, 'text-anchor="end" letter-spacing="1.2"')}</g></svg>`;
}

function football() {
  let s = text(310, 201, "A clearer week for your academy.", 27, "#16332b", 700) + text(310, 227, "Teams, training and matchday — together.", 13, "#6a7d76") + pill(1055, 181, "U14 squad", "#edf6e8", "#477724", 120);
  for (const [i, label, value] of [[0, "TEAMS", "5 age groups"], [1, "THIS WEEK", "3 sessions"], [2, "NEXT MATCH", "Saturday"]]) s += box(310 + i * 280, 254, 260, 82, "#f4f8f4", 12) + text(330 + i * 280, 279, label, 10, "#728279", 600) + text(330 + i * 280, 312, value, 22, "#234b36", 650);
  s += box(310, 359, 407, 268, "#fff", 13, 'stroke="#e1e9e2"') + text(333, 391, "Training calendar", 19, "#223b2c", 650) + pill(586, 372, "This week", "#eef4ec", "#517143", 106);
  const days = [["MON", "Passing & movement", "16:00 · 60 minutes", "Approved"], ["WED", "Small-sided games", "16:00 · 60 minutes", "Draft"], ["SAT", "Matchday preparation", "09:00 · U14 squad", "Scheduled"]];
  days.forEach(([day, title, note, status], i) => { const y = 417 + i * 64; s += box(332, y, 42, 43, "#f0f5ef", 8) + text(339, y + 27, day, 11, "#547849", 700) + text(388, y + 16, title, 13, "#274233", 600) + text(388, y + 35, note, 10, "#7a897f") + text(695, y + 22, status, 10, "#507b40", 500, 'text-anchor="end"'); if (i < 2) s += line(389, y + 52, 694, y + 52, "#eef2ec"); });
  s += box(739, 359, 433, 268, "#e6f0e3", 13) + text(762, 391, "Training board", 18, "#335e34", 650) + text(1148, 391, "PASSING", 10, "#65865a", 600, 'text-anchor="end"') + box(763, 412, 385, 190, "#4c7d54", 8) + box(775, 423, 361, 168, "none", 2, 'stroke="#b9d1b5" stroke-width="2"') + line(955, 423, 955, 591, "#b9d1b5", 2) + circle(955, 507, 36, "none", 'stroke="#b9d1b5" stroke-width="2"') + box(775, 463, 43, 85, "none", 0, 'stroke="#b9d1b5" stroke-width="2"') + box(1093, 463, 43, 85, "none", 0, 'stroke="#b9d1b5" stroke-width="2"') + `<path d="M840 487 931 551 1044 457 1073 536" fill="none" stroke="#e6e9a2" stroke-width="3" stroke-dasharray="7 7"/>`;
  [[840, 487], [931, 551], [1044, 457], [1073, 536]].forEach(([x, y], i) => { s += circle(x, y, 11, i % 2 ? "#e7edaf" : "#f9fbf6", 'stroke="#35543a" stroke-width="2"') + text(x, y + 4, i + 1, 10, "#305133", 700, 'text-anchor="middle"'); });
  return frame("Football Coach AI training and academy workspace illustration", "coach ai.", ["Overview", "Teams & players", "Training", "Matches", "Calendar", "AI assistant"], "#426f35", "#dfecdc", s);
}

function finly() {
  let s = text(310, 201, "Your money. A little clearer.", 28, "#183c35", 700) + text(310, 227, "Everyday spending and shared bills, in one place.", 13, "#6e827a");
  s += box(310, 254, 531, 153, "#1d5549", 14) + text(336, 287, "SAMPLE WALLET BALANCE", 10, "#bdd8cb", 600, 'letter-spacing="1.4"') + text(336, 331, "Rp 2.450.000", 36, "#fff", 650) + text(336, 363, "A demo balance, ready to review.", 12, "#c6ddd3") + circle(778, 307, 28, "#427667") + text(761, 316, "Rp", 24, "#dceca2", 600);
  s += box(310, 427, 254, 74, "#fff", 12, 'stroke="#e2eae4"') + text(330, 452, "INCOME", 10, "#74877d", 600) + text(330, 481, "Rp 3.000.000", 21, "#245b47", 650) + box(582, 427, 259, 74, "#fff", 12, 'stroke="#e2eae4"') + text(602, 452, "EXPENSES", 10, "#74877d", 600) + text(602, 481, "Rp 550.000", 21, "#245b47", 650);
  s += box(310, 521, 531, 115, "#f5f8f4", 12) + text(333, 550, "A simpler way to split dinner.", 18, "#275c4b", 650) + text(333, 578, "Capture a receipt. Review the total. Share fairly.", 12, "#77877d") + pill(333, 593, "Split a bill  →", "#dceca2", "#375337", 126) + text(818, 605, "01 / 03", 10, "#7f9385", 600, 'text-anchor="end"');
  s += box(876, 181, 281, 461, "#133c33", 34) + box(886, 190, 261, 442, "#fcfdf8", 27) + box(963, 199, 110, 18, "#133c33", 9) + text(911, 253, "Dinner together", 20, "#214f3f", 700) + text(911, 276, "SAMPLE SPLIT BILL", 9, "#839083", 600, 'letter-spacing="1.4"') + box(910, 297, 213, 96, "#edf4d7", 13) + text(930, 325, "Total to split", 11, "#758360") + text(930, 363, "Rp 450.000", 25, "#354f31", 700);
  ["Member A", "Member B", "Member C"].forEach((name, i) => { const y = 414 + i * 48; s += circle(924, y + 9, 13, ["#d8e6c2", "#cde5dd", "#e9e1c6"][i]) + text(923, y + 13, "ABC"[i], 10, "#507444", 600, 'text-anchor="middle"') + text(946, y + 13, name, 11, "#55705a") + text(1122, y + 13, "Rp 150.000", 11, "#375737", 600, 'text-anchor="end"'); });
  s += box(910, 577, 213, 34, "#1d5549", 10) + text(1016, 599, "Review split", 11, "#fff", 600, 'text-anchor="middle"');
  return frame("Finly finance dashboard and shared bill interface illustration", "finly.", ["Overview", "Accounts", "Transactions", "Split bills", "Review inbox"], "#287357", "#e2ecdc", s);
}

function logistics() {
  let s = text(310, 201, "Plan the route. Keep the day moving.", 26, "#193445", 700) + text(310, 227, "Live dispatch and last-mile planning.", 13, "#7a8894") + pill(1054, 182, "Dispatch view", "#e6f3f4", "#266770", 120);
  for (const [i, label, value] of [[0, "ACTIVE ROUTES", "6"], [1, "DEMO STOPS", "32"], [2, "DRAFT CHANGES", "3"]]) s += box(310 + i * 290, 253, 271, 73, "#f3f7fa", 11) + text(328 + i * 290, 277, label, 9, "#7c8c99", 600, 'letter-spacing="1"') + text(328 + i * 290, 310, value, 25, "#294859", 650);
  s += box(310, 344, 862, 291, "#eaf0f4", 14) + `<path d="M838 344c-76 67-30 139-57 178s-39 61-62 113" fill="none" stroke="#c5e0e5" stroke-width="47"/>`;
  for (let row = 0; row < 4; row++) for (let col = 0; col < 7; col++) { const x = 338 + col * 109, y = 369 + row * 60; s += box(x, y, 77, 35, col === 3 ? "#dce7de" : "#dce5ed", 5); }
  s += `<path d="M334 561 406 430 592 455 668 574 862 468 1031 410" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M334 561 406 430 592 455 668 574 862 468 1031 410" fill="none" stroke="#137983" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  [[406, 430], [592, 455], [668, 574], [862, 468], [1031, 410]].forEach(([x, y], i) => { s += circle(x, y, 13, "#fff", 'stroke="#137983" stroke-width="3"') + text(x, y + 4, i + 1, 11, "#137983", 700, 'text-anchor="middle"'); });
  s += box(333, 363, 185, 69, "#fff", 10) + text(349, 389, "Wave 03 · Van A", 13, "#294653", 650) + text(349, 412, "5 stops · Example route", 10, "#7d8d96") + box(932, 532, 219, 82, "#fff", 10) + text(948, 558, "A change needs review", 13, "#2c4757", 650) + text(948, 580, "Urgent stop added to draft", 10, "#7e8d95") + text(948, 602, "Review dispatch  →", 11, "#137983", 650);
  return frame("Logistics Intelligent fleet dispatch and sample route map illustration", "logistics.", ["Control tower", "Orders", "Routes", "Fleet", "Replenishment"], "#137983", "#dcebef", s);
}

const otherProjects = [
  ["motor-insurance-claim-triage", "Claims workspace", "claims.", ["Claims", "Evidence", "Review", "Audit trail"], "#366bb4", ["Evidence attached", "Damage review", "Human decision"]],
  ["spatial-digital-twin", "Spaces, ready to explore.", "spatial.", ["Projects", "Reconstruction", "Layout", "Export"], "#78619e", ["Capture & reconstruct", "Inspect a space", "Plan the layout"]],
  ["ai-venue-event-decor-visualizer", "Plan the space. Preview the idea.", "decor ai.", ["Venues", "Scenes", "Previews", "Quotes"], "#a27657", ["Venue foundation", "Scene composition", "Preview pipeline"]],
  ["ball-auto-labelling-cvat", "Small objects. Clearer annotations.", "ball lab.", ["Images", "Tiled detection", "Annotations", "Review"], "#617849", ["Image tiles", "Ball & person", "CVAT annotations"]],
  ["finance-tax-regulatory-research-assistant", "Find the source behind the answer.", "finance rag.", ["Research", "Documents", "Sources", "History"], "#4d7284", ["Ask a question", "Retrieve evidence", "Review citations"]],
  ["ai-customer-service-platform", "Support that stays connected.", "support.", ["Inbox", "Orders", "Knowledge", "Escalations"], "#6473b1", ["Customer question", "Verified context", "Agent handover"]],
  ["retail-cctv-ai", "See the event. Review the evidence.", "retail vision.", ["Stores", "Live view", "Alerts", "Reports"], "#536f78", ["Simulated stream", "Event signals", "Human review"]],
  ["weaveward-company-website", "Software, woven around your business.", "weaveward.", ["Company", "Services", "Projects", "Enquiries"], "#0066fb", ["Company profile", "Project portfolio", "Contact enquiries"]],
  ["it-skill-meter-ai-interview-practice", "Practice today. Prepare for tomorrow.", "skill meter.", ["Practice", "Interview", "Feedback", "Roadmap"], "#8c654a", ["Choose a role", "Practice an answer", "Review feedback"]],
];

function other(title, brand, items, accent, labels) {
  let s = text(310, 202, title, 26, "#263b4a", 700) + text(310, 227, "A focused look at the product workflow.", 13, "#778692");
  labels.forEach((label, i) => { const x = 310 + i * 290; s += box(x, 257, 273, 87, "#f4f7fa", 12) + circle(x + 25, 282, 6, accent) + text(x + 22, 321, label, 14, "#455866", 600); });
  s += box(310, 365, 557, 263, "#fff", 13, 'stroke="#e2e9ee"') + text(334, 401, "Project workspace", 19, "#324858", 650) + pill(739, 380, "Demo view", accent + "13", accent, 105);
  if (brand === "spatial.") {
    s += `<g transform="translate(452 448)" stroke="${accent}" fill="${accent}10" stroke-width="2"><path d="m0 41 132-59 156 67-133 63Z"/><path d="m0 41 0 88 155 70 133-66V49M132-18v89m23 70v-70m133-22-133 63L0 41"/><path d="m47 61 109-50 84 36-108 52Z" stroke-dasharray="4 4"/></g>`;
  } else if (brand === "ball lab." || brand === "retail vision.") {
    s += box(334, 426, 508, 178, "#edf2ef", 9) + `<path d="m350 580 217-125 243 119" fill="none" stroke="#cbdad0" stroke-width="2"/>` + box(432, 444, 54, 127, "none", 3, `stroke="${accent}" stroke-width="2"`) + circle(459, 466, 11, "#99ada2") + box(447, 482, 23, 59, "#99ada2", 8) + box(671, 508, 35, 34, "none", 3, `stroke="${accent}" stroke-width="2"`) + circle(688, 525, 6, "#a5bda7") + text(432, 439, "SIMULATED", 8, accent, 600);
  } else {
    for (let i = 0; i < 3; i++) { const y = 435 + i * 56; s += box(334, y, 36, 36, accent + "12", 8) + text(352, y + 24, `0${i + 1}`, 12, accent, 650, 'text-anchor="middle"') + text(386, y + 16, labels[i], 14, "#536470", 600) + box(386, y + 28, [238, 185, 212][i], 5, "#e8edf1", 2) + circle(810, y + 18, 5, accent + "99"); }
  }
  s += box(887, 365, 285, 263, accent + "0d", 13) + text(911, 399, "IN FOCUS", 10, accent, 650, 'letter-spacing="1.5"') + text(911, 438, items[1], 21, "#425665", 650) + text(911, 468, "Designed around the next", 12, "#7c8d97") + text(911, 488, "useful step in the workflow.", 12, "#7c8d97") + box(911, 517, 231, 1, accent + "24", 0) + text(911, 548, "Purpose-built software", 12, accent, 600) + text(911, 582, "Illustrative product view", 10, "#7c8d97");
  return frame(title, brand, items, accent, "#e4ebf2", s);
}

const images = [
  ["football-coach-ai", football()],
  ["finly-personal-finance-split-bill-app", finly()],
  ["last-mile-delivery-fleet-optimization", logistics()],
  ...otherProjects.map(([slug, title, brand, items, accent, labels]) => [slug, other(title, brand, items, accent, labels)]),
];
for (const [slug, svg] of images) {
  const directory = path.join("public", "work", slug);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "interface-preview.svg"), svg + "\n");
  await sharp(Buffer.from(svg)).resize(1200, 750).png({ compressionLevel: 9 }).toFile(path.join(directory, "interface-preview.png"));
}
console.log(`Generated ${images.length} project interface illustrations and PNG sharing images with synthetic data.`);
