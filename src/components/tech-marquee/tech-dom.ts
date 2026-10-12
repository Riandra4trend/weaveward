import type { TTechGroupId, TTechIcon } from "@/content/tech-stack";

export const TECH_DOM_ID = {
	PAUSE_TOGGLE: "tech-marquee-pause",
} as const;

const LOGO_SYMBOL_PREFIX = "tech-logo-";
const MARQUEE_ROW_PREFIX = "tech-marquee-";
const GRID_GROUP_PREFIX = "tech-grid-";

export const logoSymbolId = (icon: TTechIcon): string =>
	`${LOGO_SYMBOL_PREFIX}${icon}`;

export const marqueeRowLabelId = (group: TTechGroupId): string =>
	`${MARQUEE_ROW_PREFIX}${group}`;

export const gridGroupLabelId = (group: TTechGroupId): string =>
	`${GRID_GROUP_PREFIX}${group}`;
