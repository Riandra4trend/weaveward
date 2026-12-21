export const PILL_TONE = {
	NEUTRAL: "neutral",
	SUCCESS: "success",
	WARNING: "warning",
	DANGER: "danger",
	INFO: "info",
} as const;

export type TPillTone = (typeof PILL_TONE)[keyof typeof PILL_TONE];

export const BUTTON_TONE = {
	PRIMARY: "primary",
	SECONDARY: "secondary",
	DANGER: "danger",
	GHOST: "ghost",
} as const;

export type TButtonTone = (typeof BUTTON_TONE)[keyof typeof BUTTON_TONE];
