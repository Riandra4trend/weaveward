// The 4:3 cover around a product screen: a browser window for web apps, a row
// of three phones for mobile apps, or a laptop, tablet and phone together for
// products that ship on all three, on a backdrop tinted from the product's own
// accent colour. Screens arrive as data URLs at their native pixel size; the
// browser and phones layouts show them at 1:1, so text stays as sharp as in the
// app, and the devices layout scales whole devices down to fit them together.

export const COVER_WIDTH = 1600;
export const COVER_HEIGHT = 1200;
export const BROWSER_SCREEN = { width: 1440, height: 900 };
export const TABLET_SCREEN = { width: 820, height: 1180 };
export const PHONE_SCREEN = { width: 390, height: 844 };

// The screen each layout expects, in order; the count is the number of screens.
export const LAYOUT_SCREENS = {
	browser: [BROWSER_SCREEN],
	phones: [PHONE_SCREEN, PHONE_SCREEN, PHONE_SCREEN],
	devices: [BROWSER_SCREEN, TABLET_SCREEN, PHONE_SCREEN],
};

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

const addressBar = (cover) => `<div class="bar">
	<span class="dots"><i></i><i></i><i></i></span>
	<span class="address">${htmlText(cover.title)}</span>
</div>`;

const browserWindow = (
	cover,
	screen,
) => `<div class="window${cover.chrome === "dark" ? " dark" : ""}">
	${addressBar(cover)}
	<img src="${screen.src}" width="${screen.width}" height="${screen.height}" alt="">
</div>`;

// A phone or tablet: a dark bezel around a fixed-size screen, filled below a
// shorter capture with the capture's own page colour.
const handheld = (kind) => (screen) =>
	`<div class="${kind}">
	<div class="screen" style="background:${screen.fill}">
		<img src="${screen.src}" width="${screen.width}" alt="">
	</div>
</div>`;

const phone = handheld("phone");
const tablet = handheld("tablet");

const laptop = (cover, screen) => `<div class="laptop">
	<div class="lid">
		<div class="window${cover.chrome === "dark" ? " dark" : ""}">
			${addressBar(cover)}
			<div class="display" style="background:${screen.fill}">
				<img src="${screen.src}" width="${screen.width}" alt="">
			</div>
		</div>
	</div>
	<div class="deck"></div>
</div>`;

const devices = (cover, [wide, middle, small]) =>
	`<div class="devices">${laptop(cover, wide)}${tablet(middle)}${phone(small)}</div>`;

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
.phone,.tablet{background:#0c0e12;
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .14),0 0 0 1px rgb(15 23 42 / .22),0 48px 90px -30px rgb(15 23 42 / .5),0 16px 34px -18px rgb(15 23 42 / .35)}
.phone{width:${PHONE_SCREEN.width + 24}px;height:${PHONE_SCREEN.height + 24}px;padding:12px;border-radius:60px}
.phones .phone:nth-child(2){transform:translateY(-40px)}
.phones .phone:nth-child(odd){transform:translateY(28px)}
.screen{overflow:hidden}
.phone .screen{width:${PHONE_SCREEN.width}px;height:${PHONE_SCREEN.height}px;border-radius:48px}
.tablet{width:${TABLET_SCREEN.width + 40}px;height:${TABLET_SCREEN.height + 40}px;padding:20px;border-radius:58px}
.tablet .screen{width:${TABLET_SCREEN.width}px;height:${TABLET_SCREEN.height}px;border-radius:38px}
.devices{position:relative;width:${COVER_WIDTH}px;height:${COVER_HEIGHT}px}
.devices>*{position:absolute;transform-origin:0 0}
.laptop{width:${BROWSER_SCREEN.width + 260}px;left:222px;top:140px;transform:scale(.68)}
.lid{width:${BROWSER_SCREEN.width + 48}px;margin:0 auto;padding:24px;border-radius:36px 36px 8px 8px;background:#0c0e12;
  box-shadow:inset 0 0 0 2px rgb(255 255 255 / .12),0 0 0 1px rgb(15 23 42 / .22),0 40px 100px -40px rgb(15 23 42 / .4)}
.lid .window{border-radius:6px;box-shadow:none}
.display{height:${BROWSER_SCREEN.height}px;overflow:hidden}
.deck{position:relative;height:30px;border-radius:3px 3px 30px 30px/3px 3px 24px 24px;background:linear-gradient(#eef0f3,#c3c8cf 55%,#9aa1aa);
  box-shadow:0 70px 120px -40px rgb(15 23 42 / .5),0 24px 44px -24px rgb(15 23 42 / .4)}
.deck::before{content:"";position:absolute;left:50%;top:0;width:260px;height:12px;margin-left:-130px;border-radius:0 0 14px 14px;background:#b3b9c1}
.devices .tablet{left:120px;top:470px;transform:scale(.5)}
.devices .phone{left:1232px;top:540px;transform:scale(.6)}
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
			: cover.layout === "devices"
				? devices(cover, screens)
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
