import { readFileSync } from "node:fs";
import { A, D } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { describe, expect, it } from "vitest";
import {
	CAPABILITY_COPY,
	CAPABILITY_ORDER,
	type TCapabilityCopy,
	type TCapabilityKey,
} from "./capabilities";
import {
	CARD_SIZE,
	HUB_CORE_RADIUS,
	HUB_POINT,
	NODE_DEPTH,
	NODE_LAYOUT,
	STAGE_SIZE,
	type TStagePoint,
} from "./hero-stage";

type TBox = { left: number; top: number; right: number; bottom: number };

type TPillMetrics = { chrome: number; character: number; height: number };

const EM_DASH = "—";
const BLACK_ALPHA = "rgba(0,0,0";
const BLACK_ALPHA_SPACED = "rgb(0 0 0";
const MAX_BODY_LENGTH = 140;
const EDGE_MARGIN = 5;
const CARD_MARGIN = 6;
const CORE_MARGIN = 8;
const PAIR_MARGIN = 8;
const MOBILE_WIDTH = 324;
const MOBILE_SCALE = MOBILE_WIDTH / STAGE_SIZE.WIDTH;
const MOBILE_CORE_RADIUS = 30;
const DESKTOP_PILL: TPillMetrics = { chrome: 48, character: 6.6, height: 36 };
const FAR_PILL: TPillMetrics = { chrome: 43, character: 6.3, height: 32 };
const MOBILE_PILL: TPillMetrics = { chrome: 38, character: 6, height: 30 };
const STAGE_FOLDER = "src/app/_components/hero-stage/";
const STYLE_FILES = [
	"hero-stage.module.css",
	"hero-hub.module.css",
	"hero-node.module.css",
	"hero-threads.module.css",
	"hero-pulse.module.css",
	"scenes/hero-scenes.module.css",
];

const boxAround = (
	center: TStagePoint,
	width: number,
	height: number,
): TBox => ({
	left: center.x - width / 2,
	top: center.y - height / 2,
	right: center.x + width / 2,
	bottom: center.y + height / 2,
});

const scaled = (point: TStagePoint, scale: number): TStagePoint => ({
	x: point.x * scale,
	y: point.y * scale,
});

const pillBox = (key: TCapabilityKey, mobile: boolean): TBox => {
	const layout = NODE_LAYOUT[key];
	const far = layout.depth === NODE_DEPTH.FAR;
	const metrics = match({ mobile, far })
		.with({ mobile: true }, (): TPillMetrics => MOBILE_PILL)
		.with({ far: true }, (): TPillMetrics => FAR_PILL)
		.otherwise((): TPillMetrics => DESKTOP_PILL);
	const width =
		metrics.chrome + CAPABILITY_COPY[key].label.length * metrics.character;
	return boxAround(
		scaled(layout.point, mobile ? MOBILE_SCALE : 1),
		width,
		metrics.height,
	);
};

const coreBox = (mobile: boolean): TBox => {
	const radius = mobile ? MOBILE_CORE_RADIUS : HUB_CORE_RADIUS;
	return boxAround(
		scaled(HUB_POINT, mobile ? MOBILE_SCALE : 1),
		radius * 2,
		radius * 2,
	);
};

const cardBox = (key: TCapabilityKey): TBox => ({
	left: NODE_LAYOUT[key].card.x,
	top: NODE_LAYOUT[key].card.y,
	right: NODE_LAYOUT[key].card.x + CARD_SIZE.WIDTH,
	bottom: NODE_LAYOUT[key].card.y + CARD_SIZE.HEIGHT,
});

const apart = (a: TBox, b: TBox, margin: number): boolean =>
	a.right + margin <= b.left ||
	b.right + margin <= a.left ||
	a.bottom + margin <= b.top ||
	b.bottom + margin <= a.top;

const inside = (box: TBox, scale: number, margin: number): boolean =>
	box.left >= margin &&
	box.top >= margin &&
	box.right <= STAGE_SIZE.WIDTH * scale - margin &&
	box.bottom <= STAGE_SIZE.HEIGHT * scale - margin;

describe("hero layout", (): void => {
	it.each([false, true])(
		"keeps every pill clear of the edges, the core and each other (mobile: %s)",
		(mobile: boolean): void => {
			A.forEach(CAPABILITY_ORDER, (key: TCapabilityKey): void => {
				const box = pillBox(key, mobile);
				expect(inside(box, mobile ? MOBILE_SCALE : 1, EDGE_MARGIN), key).toBe(
					true,
				);
				expect(apart(box, coreBox(mobile), CORE_MARGIN), key).toBe(true);
				A.forEach(CAPABILITY_ORDER, (other: TCapabilityKey): void => {
					if (other !== key) {
						expect(
							apart(box, pillBox(other, mobile), PAIR_MARGIN),
							`${key} vs ${other}`,
						).toBe(true);
					}
				});
			});
		},
	);

	it("keeps every scene card inside the stage, off the core and off every pill", (): void => {
		A.forEach(CAPABILITY_ORDER, (key: TCapabilityKey): void => {
			const box = cardBox(key);
			expect(inside(box, 1, CARD_MARGIN), key).toBe(true);
			expect(apart(box, coreBox(false), 0), key).toBe(true);
			A.forEach(CAPABILITY_ORDER, (other: TCapabilityKey): void => {
				expect(apart(box, pillBox(other, false), 0), `${key} vs ${other}`).toBe(
					true,
				);
			});
		});
	});
});

describe("hero copy", (): void => {
	it("gives every capability a label, a short sentence and a real link", (): void => {
		A.forEach(D.values(CAPABILITY_COPY), (copy: TCapabilityCopy): void => {
			expect(copy.label.length).toBeGreaterThan(0);
			expect(copy.body.length).toBeLessThanOrEqual(MAX_BODY_LENGTH);
			expect(copy.href.startsWith("/")).toBe(true);
			expect(
				`${copy.label}${copy.title}${copy.body}${copy.link}`,
			).not.toContain(EM_DASH);
		});
	});

	it("keeps the stage styles on the palette", (): void => {
		A.forEach(STYLE_FILES, (file: string): void => {
			const source = readFileSync(`${STAGE_FOLDER}${file}`, "utf8");
			expect(source, file).not.toContain(BLACK_ALPHA);
			expect(source, file).not.toContain(BLACK_ALPHA_SPACED);
			expect(source, file).not.toContain(EM_DASH);
		});
	});
});
