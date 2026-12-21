import {
	DEVICE_CAPTURE,
	type TDeviceCapture,
} from "@/lib/marketplace/constants/product";

export const PRODUCT_DOM_ID = {
	PURCHASE_TITLE: "purchase-title",
	OPTION_HINT: "purchase-option-hint",
	LICENSE_SUMMARY: "purchase-license-summary",
	PREVIEW_TITLE: "preview-title",
	PREVIEW_PANEL: "preview-panel",
	PREVIEW_PAGE_TAB: "preview-page",
	PREVIEW_DEVICE_TAB: "preview-device",
	PREVIEW_PAGE_SELECT: "preview-page-select",
	ABOUT_TITLE: "about-title",
	RELATED_TITLE: "related-title",
} as const;

export const KEY = {
	ARROW_DOWN: "ArrowDown",
	ARROW_LEFT: "ArrowLeft",
	ARROW_RIGHT: "ArrowRight",
	ARROW_UP: "ArrowUp",
	END: "End",
	HOME: "Home",
} as const;

export const PREVIEW_DEVICES: readonly TDeviceCapture[] = [
	DEVICE_CAPTURE.LAPTOP,
	DEVICE_CAPTURE.TABLET,
	DEVICE_CAPTURE.MOBILE,
];

export const PAGE_TAB_LIMIT = 4;

export const SHOT_SIZE = {
	WIDTH: 1600,
	HEIGHT: 1200,
	TALL_RATIO: 1.4,
} as const;

export const SHOT_SIZES = {
	PRIMARY: "(max-width: 1050px) 100vw, 60vw",
	THUMBNAIL: "120px",
	LIGHTBOX: "100vw",
} as const;

export const IMAGE_LOADING = {
	LAZY: "lazy",
} as const;

export const LINK_TARGET = {
	BLANK: "_blank",
	REL: "noopener noreferrer",
} as const;

export const ORIENTATION = {
	HORIZONTAL: "horizontal",
} as const;

export const RADIO_NAME = {
	OPTION: "purchase-option",
	LICENSE: "purchase-license",
} as const;

export const scopedDomId = (prefix: string, key: number | string): string =>
	`${prefix}-${key}`;
