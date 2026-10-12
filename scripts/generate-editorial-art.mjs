import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const categories = [
	["ai", "AI", "Applied intelligence", "#5f4bba", "#eeeafa"],
	[
		"business-systems",
		"Business Systems",
		"A more connected operation",
		"#087973",
		"#e2f3ef",
	],
	[
		"computer-vision",
		"Computer Vision",
		"From a scene to an insight",
		"#327164",
		"#e7f3eb",
	],
	[
		"cost-and-process",
		"Cost & Process",
		"A clearer way to deliver",
		"#8d632b",
		"#f8f0e3",
	],
	[
		"data-and-dashboards",
		"Data & Dashboards",
		"Better questions. Useful data.",
		"#2564a8",
		"#e6f0fa",
	],
	[
		"digital-transformation",
		"Digital Transformation",
		"Turn the next idea into progress",
		"#0059d4",
		"#e4efff",
	],
	[
		"industry-guides",
		"Industry Guides",
		"Technology in the everyday work",
		"#645664",
		"#f2ebf2",
	],
	[
		"mobile-apps",
		"Mobile Apps",
		"Products that move with people",
		"#4c6b86",
		"#e9eff6",
	],
	[
		"security-and-cloud",
		"Security & Cloud",
		"Reliable foundations",
		"#375777",
		"#e6ecf4",
	],
	[
		"web-development",
		"Web Development",
		"Built for the way people work",
		"#1f7392",
		"#e3f2f6",
	],
];
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const rect = (x, y, w, h, fill, r = 14, extra = "") =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, color, width = 4) =>
	`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
function art(slug, color) {
	const stroke = `stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
	const card = rect(740, 160, 360, 330, "white", 22, 'filter="url(#shadow)"');
	if (slug === "mobile-apps")
		return `${rect(800, 112, 235, 408, "white", 35, 'filter="url(#shadow)"')}${rect(870, 126, 95, 12, color, 6)}${rect(825, 167, 184, 106, color, 15)}${rect(845, 190, 108, 10, "#fff", 5)}${rect(845, 213, 76, 24, "#fff", 6)}${[295, 352, 409].map((y, i) => `${rect(825, y, 40, 40, i ? "#e9eff6" : color, 10)}${rect(880, y + 6, 119, 9, "#9dafbd", 4)}${rect(880, y + 24, 87, 6, "#d8e0e7", 3)}`).join("")}${line(873, 498, 962, 498, "#b5c1cb", 5)}`;
	if (slug === "computer-vision")
		return `${card}${rect(765, 186, 310, 211, "#edf4ef", 9)}<path d="M785 367 843 298 897 333 979 254 1057 346V376H785Z" fill="#c9e0d3"/><circle cx="811" cy="219" r="14" fill="${color}" opacity=".3"/><path d="M884 219h-26v27m126-27h26v27m-152 95v26h26m100 0h26v-26" ${stroke}/>${rect(779, 427, 142, 12, color, 6)}${rect(779, 452, 210, 8, "#d2ded6", 4)}`;
	if (slug === "security-and-cloud")
		return `${card}<path d="M920 203 1001 234v70c0 52-38 88-81 114-43-26-81-62-81-114v-70Z" fill="${color}"/><path d="m884 305 24 25 51-59" stroke="white" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${rect(815, 450, 210, 11, "#bbcbd9", 5)}${rect(848, 471, 145, 7, "#dce4ec", 3)}`;
	if (slug === "data-and-dashboards")
		return `${card}${rect(765, 185, 98, 43, "#e6f0fa", 9)}${rect(877, 185, 87, 43, "#e6f0fa", 9)}${rect(978, 185, 97, 43, "#e6f0fa", 9)}${[65, 120, 90, 178, 144, 199].map((h, i) => rect(788 + i * 43, 451 - h, 25, h, i === 5 ? color : "#a3c7eb", 5)).join("")}${line(781, 454, 1060, 454, "#d0e1f0", 3)}`;
	if (slug === "ai")
		return `${card}${[
			[817, 243],
			[1020, 243],
			[817, 410],
			[1020, 410],
		]
			.map(
				([x, y]) =>
					`${line(x, y, 921, 326, "#bcb4e0", 5)}<circle cx="${x}" cy="${y}" r="25" fill="#ece8f8"/><circle cx="${x}" cy="${y}" r="7" fill="${color}"/>`,
			)
			.join(
				"",
			)}<circle cx="921" cy="326" r="62" fill="${color}"/><path d="m921 286 11 27 28 13-28 12-11 28-12-28-28-12 28-13Z" fill="white"/>`;
	if (slug === "web-development")
		return `${card}${rect(740, 160, 360, 54, color, 22)}${rect(740, 188, 360, 26, color, 0)}${[765, 784, 803].map((x) => `<circle cx="${x}" cy="186" r="5" fill="white" opacity=".8"/>`).join("")}${rect(765, 238, 97, 211, "#eaf2f6", 8)}${rect(884, 244, 156, 17, color, 7)}${rect(884, 280, 183, 9, "#b9d2dc", 4)}${rect(884, 307, 110, 9, "#b9d2dc", 4)}${rect(884, 353, 86, 92, "#d8eaf0", 9)}${rect(983, 353, 85, 92, "#edf4f7", 9)}`;
	if (slug === "cost-and-process")
		return `${card}${[240, 327, 414].map((y, i) => `${i < 2 ? line(793, y, 793, y + 88, "#d8c5a6", 4) : ""}<circle cx="793" cy="${y}" r="17" fill="${color}"/><path d="m786 ${y} 5 5 9-11" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>${rect(831, y - 13, 205, 12, i === 0 ? color : "#d7c7ab", 5)}${rect(831, y + 10, 156, 7, "#e6ddce", 3)}`).join("")}`;
	if (slug === "business-systems")
		return `${card}${rect(794, 281, 88, 88, color, 18)}${rect(964, 221, 91, 67, "#d7ece8", 13)}${rect(964, 355, 91, 67, "#d7ece8", 13)}${line(882, 324, 925, 324, color, 4)}<path d="M925 324v-70h39m-39 70v65h39" ${stroke}/>${[309, 332, 355].map((y) => line(815, y, 858, y, "white", 4)).join("")}`;
	if (slug === "industry-guides")
		return `${card}${[791, 893, 995].map((x, i) => `${rect(x, 244, 75, 166, ["#b3a6b3", color, "#d5cbd5"][i], 9)}${[269, 303, 337].map((y) => rect(x + 15, y, 13, 13, "white", 3) + rect(x + 44, y, 13, 13, "white", 3)).join("")}`).join("")}${line(785, 428, 1070, 428, "#d8cfd8", 5)}`;
	return `${card}${line(797, 386, 881, 301, color, 6)}${line(881, 301, 982, 344, color, 6)}${line(982, 344, 1050, 244, color, 6)}${[
		[797, 386],
		[881, 301],
		[982, 344],
		[1050, 244],
	]
		.map(
			([x, y], i) =>
				`<circle cx="${x}" cy="${y}" r="${i === 3 ? 27 : 18}" fill="${i === 3 ? color : "white"}" stroke="${color}" stroke-width="5"/>`,
		)
		.join("")}${rect(779, 452, 155, 11, "#bfd1ee", 5)}`;
}
await fs.mkdir("public/editorial", { recursive: true });
for (const [slug, title, subtitle, color, background] of categories) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="${color}" flood-opacity=".13"/></filter></defs>${rect(0, 0, 1200, 630, background, 0)}<circle cx="1070" cy="40" r="260" fill="white" opacity=".3"/><circle cx="125" cy="665" r="220" fill="white" opacity=".3"/>${rect(71, 69, 40, 40, color, 10)}<text x="91" y="98" fill="white" font-family="Arial,sans-serif" font-size="31" text-anchor="middle" font-weight="700">w</text><text x="127" y="99" fill="#142237" font-family="Arial,sans-serif" font-size="23" font-weight="700">weaveward.</text><text x="72" y="240" fill="${color}" font-family="Arial,sans-serif" font-size="16" letter-spacing="3">WEAVEWARD INSIGHTS</text><text x="70" y="317" fill="#142237" font-family="Arial,sans-serif" font-size="42" letter-spacing="-1.4" font-weight="700">${esc(title)}</text><text x="73" y="365" fill="#536377" font-family="Arial,sans-serif" font-size="21">${esc(subtitle)}</text>${line(74, 408, 133, 408, color, 5)}<text x="73" y="568" fill="#536377" font-family="Arial,sans-serif" font-size="14">PRACTICAL GUIDES · CLEARER DECISIONS</text>${art(slug, color)}</svg>`;
	await fs.writeFile(path.join("public/editorial", `${slug}.svg`), svg);
	await sharp(Buffer.from(svg))
		.png()
		.toFile(path.join("public/editorial", `${slug}.png`));
}
console.log(`Generated ${categories.length} editorial cover sets.`);
