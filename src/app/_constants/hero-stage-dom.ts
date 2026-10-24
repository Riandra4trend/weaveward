import type { TCapabilityKey } from "./capabilities";
import { STAGE_SIZE } from "./hero-stage";

export const STAGE_VAR = {
	PX: "--px",
	PY: "--py",
	X: "--x",
	Y: "--y",
	TRAVEL: "--travel",
	Z: "--z",
	FLOAT_SECONDS: "--float-seconds",
	FLOAT_DELAY: "--float-delay",
	START_ANGLE: "--a0",
	END_ANGLE: "--a1",
	RADIUS: "--r",
	DELAY: "--delay",
	TAIL: "--tail",
	CARD_X: "--cx",
	CARD_Y: "--cy",
	TILT: "--tilt",
	SQUASH: "--squash",
	ORBIT_RADIUS: "--rx",
	SECONDS: "--seconds",
	AIM: "--aim",
} as const;

export const STAGE_ATTRIBUTE = { LIVE: "data-live" } as const;

export const CSS_UNIT = { PERCENT: "%", DEGREES: "deg", SECONDS: "s" } as const;

export const STAGE_MEDIA = {
	REDUCED_MOTION: "(prefers-reduced-motion: reduce)",
	FINE_POINTER: "(hover: hover) and (pointer: fine)",
} as const;

export const STAGE_EVENT = {
	CHANGE: "change",
	POINTER_MOVE: "pointermove",
	POINTER_OUT: "pointerout",
	RESIZE: "resize",
	SCROLL: "scroll",
	VISIBILITY_CHANGE: "visibilitychange",
} as const;

export const POINTER_TYPE = { TOUCH: "touch" } as const;

export const KEYBOARD_KEY = { ESCAPE: "Escape" } as const;

export const VISIBILITY_STATE = { VISIBLE: "visible" } as const;

export const ARIA_LIVE = { POLITE: "polite" } as const;

export const VIEW_BOX = {
	STAGE: `0 0 ${STAGE_SIZE.WIDTH} ${STAGE_SIZE.HEIGHT}`,
	HUB: "-120 -120 240 240",
	MARK: "0 0 60 44",
	SCENE: "0 0 120 60",
} as const;

export const BRAND_MARK = {
	CYAN: "m17 15 7 23 9-18 8 18 9-23",
	BLUE: "m5 5 9 27 10-22 10 22L44 5",
	CYAN_WIDTH: 7,
	BLUE_WIDTH: 8,
} as const;

export const GRADIENT_UNITS = { USER_SPACE: "userSpaceOnUse" } as const;

const DESCRIPTION_PREFIX = "hero-capability-";
const GRADIENT_PREFIX = "hero-thread-";

export const capabilityDescriptionId = (key: TCapabilityKey): string =>
	`${DESCRIPTION_PREFIX}${key}`;

export const threadGradientId = (key: TCapabilityKey, tone: string): string =>
	`${GRADIENT_PREFIX}${key}-${tone}`;

export const svgUrl = (id: string): string => `url(#${id})`;
