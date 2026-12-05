// The 4:3 cover around a product screen: a browser window for web apps and a
// row of three phones for mobile apps, on a backdrop tinted from the product's
// own accent colour. Screens arrive as data URLs at their native pixel size and
// are shown at 1:1, so text in a cover stays as sharp as in the app.

export const COVER_WIDTH = 1600;
export const COVER_HEIGHT = 1200;
export const BROWSER_SCREEN = { width: 1440, height: 900 };
export const PHONE_SCREEN = { width: 390, height: 844 };

const WHITE = [255, 255, 255];
const NIGHT = [9, 12, 17];

const rgb = (hex) => {
	const value = Number.parseInt(hex.replace("#", ""), 16);
	return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
};

const mix = (hex, base, weight) => {
	const [r, g, b] = rgb(hex).map((channel, index) =>
		Math.round(channel * weight + base[index] * (1 - weight)),
	);
	return `rgb(${r} ${g} ${b})`;
};

const htmlText = (text) =>
	text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const backdrop = (accent, tone) =>
	tone === "dark"
		? {
				base: mix(accent, NIGHT, 0.16),
				glow: mix(accent, NIGHT, 0.42),
				shade: "rgb(0 0 0 / .35)",
			}
		: {
				base: mix(accent, WHITE, 0.11),
				glow: mix(accent, WHITE, 0.03),
				shade: mix(accent, WHITE, 0.2),
			};

const browserWindow = (cover, screen) => {
	const dark = cover.chrome === "dark";
	return `<div class="window${dark ? " dark" : ""}">
	<div class="bar">
		<span class="dots"><i></i><i></i><i></i></span>
		<span class="address">${htmlText(cover.title)}</span>
	</div>
	<img src="${screen.src}" width="${screen.width}" height="${screen.height}" alt="">
</div>`;
};

const phone = (screen) => `<div class="phone">
	<div class="screen" style="background:${screen.fill}">
		<img src="${screen.src}" width="${PHONE_SCREEN.width}" alt="">
	</div>
</div>`;

const STYLE = `
*{box-sizing:border-box}
html,body{margin:0;width:${COVER_WIDTH}px;height:${COVER_HEIGHT}px;overflow:hidden}
body{display:grid;place-items:center;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
img{display:block}
.window{width:${BROWSER_SCREEN.width}px;border-radius:14px;overflow:hidden;background:#fff;
  box-shadow:0 56px 110px -34px rgb(15 23 42 / .42),0 18px 40px -20px rgb(15 23 42 / .28),0 0 0 1px rgb(15 23 42 / .09)}
.bar{position:relative;height:40px;display:flex;align-items:center;padding:0 16px;background:#f1f3f6;border-bottom:1px solid #e1e5ea}
.dots{display:flex;gap:8px}
.dots i{width:12px;height:12px;border-radius:50%;background:#ff5f57}
.dots i:nth-child(2){background:#febc2e}
.dots i:nth-child(3){background:#28c840}
.address{position:absolute;left:50%;transform:translateX(-50%);min-width:440px;height:26px;padding:0 18px;border-radius:7px;
  display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #e1e5ea;color:#4b5563;font-size:13px;font-weight:500;white-space:nowrap}
.window.dark{background:#0d1117;box-shadow:0 56px 110px -34px rgb(0 0 0 / .7),0 18px 40px -20px rgb(0 0 0 / .5),0 0 0 1px rgb(255 255 255 / .08)}
.window.dark .bar{background:#1c2027;border-bottom-color:#2a2f38}
.window.dark .address{background:#262b33;border-color:#323843;color:#aab2bf}
.phones{display:flex;gap:52px;align-items:center}
.phone{width:${PHONE_SCREEN.width + 24}px;height:${PHONE_SCREEN.height + 24}px;padding:12px;border-radius:60px;background:#0c0e12;
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .14),0 0 0 1px rgb(15 23 42 / .22),0 48px 90px -30px rgb(15 23 42 / .5),0 16px 34px -18px rgb(15 23 42 / .35)}
.phone:nth-child(2){transform:translateY(-40px)}
.phone:nth-child(odd){transform:translateY(28px)}
.screen{width:${PHONE_SCREEN.width}px;height:${PHONE_SCREEN.height}px;border-radius:48px;overflow:hidden}
`;

/**
 * Returns the cover document for one project. `screens` are already sized and,
 * like `font` (the Inter woff2 for the title bar), are data URLs, so the
 * document needs no file access.
 */
export const coverDocument = (cover, screens, font) => {
	const tone = backdrop(cover.accent, cover.tone);
	const stage =
		cover.layout === "phones"
			? `<div class="phones">${screens.map(phone).join("")}</div>`
			: browserWindow(cover, screens[0]);
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>@font-face{font-family:Inter;src:url(${font}) format("woff2");font-weight:100 900}</style>
<style>${STYLE}
body{background:radial-gradient(1100px 760px at 16% 4%,${tone.glow},transparent 72%),radial-gradient(1000px 760px at 94% 104%,${tone.shade},transparent 70%),${tone.base}}
</style>
</head>
<body>${stage}</body>
</html>`;
};
