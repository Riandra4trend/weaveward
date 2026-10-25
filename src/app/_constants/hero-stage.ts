import { CAPABILITY_KEY, type TCapabilityKey } from "./capabilities";

export const STAGE_SIZE = { WIDTH: 540, HEIGHT: 384 } as const;

export type TStagePoint = { x: number; y: number };

export const HUB_POINT: TStagePoint = { x: 270, y: 200 };

export const HUB_CORE_RADIUS = 42;

export const CARD_SIZE = { WIDTH: 132, HEIGHT: 72 } as const;

export const NODE_DEPTH = { FAR: "far", MID: "mid", NEAR: "near" } as const;

export type TNodeDepth = (typeof NODE_DEPTH)[keyof typeof NODE_DEPTH];

export const CARD_SIDE = {
	ABOVE: "above",
	BELOW: "below",
	LEFT: "left",
	RIGHT: "right",
} as const;

export type TCardSide = (typeof CARD_SIDE)[keyof typeof CARD_SIDE];

export type TNodeLayout = {
	point: TStagePoint;
	depth: TNodeDepth;
	travel: number;
	card: TStagePoint;
	side: TCardSide;
	floatSeconds: number;
	floatDelay: number;
};

export const NODE_LAYOUT: Readonly<Record<TCapabilityKey, TNodeLayout>> = {
	[CAPABILITY_KEY.AI]: {
		point: { x: 240, y: 300 },
		depth: NODE_DEPTH.NEAR,
		travel: 18,
		card: { x: 68, y: 282 },
		side: CARD_SIDE.LEFT,
		floatSeconds: 5.6,
		floatDelay: 0,
	},
	[CAPABILITY_KEY.AUTOMATION]: {
		point: { x: 96, y: 236 },
		depth: NODE_DEPTH.MID,
		travel: 12,
		card: { x: 39, y: 262 },
		side: CARD_SIDE.BELOW,
		floatSeconds: 6.8,
		floatDelay: -3.4,
	},
	[CAPABILITY_KEY.WEB_APPS]: {
		point: { x: 424, y: 262 },
		depth: NODE_DEPTH.NEAR,
		travel: 16,
		card: { x: 376, y: 288 },
		side: CARD_SIDE.BELOW,
		floatSeconds: 6.4,
		floatDelay: -2.1,
	},
	[CAPABILITY_KEY.IOT]: {
		point: { x: 122, y: 130 },
		depth: NODE_DEPTH.FAR,
		travel: 7,
		card: { x: 88, y: 32 },
		side: CARD_SIDE.ABOVE,
		floatSeconds: 7.4,
		floatDelay: -4.2,
	},
	[CAPABILITY_KEY.COMPUTER_VISION]: {
		point: { x: 296, y: 104 },
		depth: NODE_DEPTH.FAR,
		travel: 6,
		card: { x: 230, y: 6 },
		side: CARD_SIDE.ABOVE,
		floatSeconds: 7.8,
		floatDelay: -5.5,
	},
	[CAPABILITY_KEY.MOBILE_APPS]: {
		point: { x: 440, y: 170 },
		depth: NODE_DEPTH.MID,
		travel: 11,
		card: { x: 376, y: 72 },
		side: CARD_SIDE.ABOVE,
		floatSeconds: 7.2,
		floatDelay: -1.3,
	},
};

export const ORBIT_TONE = { CYAN: "cyan", BLUE: "blue" } as const;

export type TOrbitTone = (typeof ORBIT_TONE)[keyof typeof ORBIT_TONE];

export type THubOrbit = {
	tone: TOrbitTone;
	rx: number;
	ry: number;
	tilt: number;
	seconds: number;
	reverse: boolean;
};

export const HUB_ORBITS: readonly THubOrbit[] = [
	{
		tone: ORBIT_TONE.CYAN,
		rx: 82,
		ry: 31,
		tilt: -24,
		seconds: 18,
		reverse: false,
	},
	{
		tone: ORBIT_TONE.BLUE,
		rx: 98,
		ry: 37,
		tilt: 38,
		seconds: 28,
		reverse: true,
	},
];

export const THREAD = { BOW: 0.08, STRAND_OFFSET: 2 } as const;

export const STRAND_OPACITY = {
	BLUE_NEAR: 0.55,
	BLUE_FAR: 0.22,
	CYAN_NEAR: 0.45,
	CYAN_FAR: 0.15,
} as const;

export const PULSE = {
	STAGGER_SECONDS: 0.87,
	TAIL_BEHIND: -17,
	TAIL_AHEAD: 3,
} as const;

export const TOUR = {
	START_MS: 1600,
	STEP_MS: 5200,
	RESUME_MS: 6000,
	RESUME_TOUCH_MS: 10000,
} as const;

export const PARALLAX = {
	RETAIN_PER_FRAME: 0.92,
	FRAME_MS: 16.7,
	SETTLE: 0.0005,
	REACH: 0.9,
} as const;

export const LAYER_TRAVEL = { GROUND: -4, THREADS: 9, CARD_EXTRA: 2 } as const;

export const LAYER_DEPTH = {
	GROUND: 0,
	THREADS: 12,
	HUB: 44,
	CARD: 72,
} as const;

export const DEPTH_Z: Readonly<Record<TNodeDepth, number>> = {
	[NODE_DEPTH.FAR]: 24,
	[NODE_DEPTH.MID]: 64,
	[NODE_DEPTH.NEAR]: 92,
};

export const PRESENCE_THRESHOLD = 0.1;
