// Small SVG helpers shared by every project cover composition. Each returns a
// markup string; scene() wraps a body in the 1200x900 cover frame with its
// title, accessible description and disclosure footer.
export const E = (s) =>
	String(s)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll('"', "&quot;");
export const R = (x, y, w, h, fill = "#fff", r = 24, extra = "") =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
export const T = (
	x,
	y,
	s,
	size = 28,
	fill = "#172b30",
	weight = 500,
	extra = "",
) =>
	`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${E(s)}</text>`;
export const C = (x, y, r, fill, extra = "") =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
export const L = (x, y, x2, y2, color, width = 2, extra = "") =>
	`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
export const P = (d, fill, stroke = "none", width = 2, extra = "") =>
	`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
export const tag = (x, y, label, fill, ink, w = 220) =>
	R(x, y, w, 42, fill, 21) + T(x + 18, y + 28, label, 20, ink, 650);
export const card = (x, y, w, h, fill = "#fff", r = 24) =>
	`<g filter="url(#shadow)">${R(x, y, w, h, fill, r)}</g>`;

export const INTERFACE = "INTERFACE ILLUSTRATION / DEMO DATA";
// A proposed interface for a product that has not been built yet.
export const CONCEPT = "CONCEPT ILLUSTRATION / DEMO DATA";

const DESCRIPTIONS = {
	[INTERFACE]:
		"An original project-specific interface illustration. All amounts, people and events are synthetic. This is not an application screenshot.",
	[CONCEPT]:
		"A concept illustration of a proposed interface for a product that is not built yet. All names, amounts and events are synthetic. This is not an application screenshot.",
	"REVIEWED SYNTHETIC SCENE / DEMO DATA":
		"A synthetic cafe scene from the project's simulator, presented with illustrative event-review controls. No real people or camera footage.",
	"ACTUAL WEAVEWARD WEBSITE / LOCAL CAPTURE":
		"A screenshot of the Weaveward company website captured locally, with no visitor or enquiry data.",
};

// WCAG relative luminance of a #rrggbb colour.
const luminance = (hex) =>
	[1, 3, 5]
		.map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
		.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
		.reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

// The disclosure footer switches to a light ink on dark backgrounds.
const footerInk = (bg) => (luminance(bg) < 0.2 ? "#c2d4d1" : "#536473");

export function scene(title, bg, body, disclosure = INTERFACE) {
	return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 900" role="img" aria-labelledby="title desc"><title id="title">${E(title)}</title><desc id="desc">${E(DESCRIPTIONS[disclosure] ?? DESCRIPTIONS[INTERFACE])}</desc><defs><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="16" stdDeviation="22" flood-color="#14242d" flood-opacity=".12"/></filter><pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#ffffff" opacity=".15"/></pattern></defs><g font-family="Arial, Helvetica, sans-serif">${R(0, 0, 1200, 900, bg, 0)}${body}${T(54, 866, disclosure, 16, footerInk(bg), 600, 'letter-spacing="1.5"')}</g></svg>`;
}
