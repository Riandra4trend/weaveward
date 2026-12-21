import { A } from "@mobily/ts-belt";
import { CMS_MEDIA_MIMES } from "@/lib/cms/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

export const MEDIA_MESSAGE = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS.MEDIA;

export const MEDIA_IMAGE_ACCEPT = A.join(CMS_MEDIA_MIMES, ",");

export const MEDIA_ASSET_ACCEPT = {
	DESIGN: ".fig",
	SOURCE: ".zip,application/zip",
} as const;

export const MEDIA_IMAGE_BOX = {
	WIDTH: 320,
	HEIGHT: 240,
} as const;

export const MEDIA_SRC_PREFIX = {
	LOCAL: "/",
	PROTOCOL_RELATIVE: "//",
	HTTPS: "https://",
} as const;

export const MEDIA_MOVE = {
	UP: -1,
	DOWN: 1,
} as const;

export const MEDIA_PROGRESS_MAX = 100;

export const MEDIA_DROP_EFFECT = "copy";

export const MEDIA_ID_SEPARATOR = "-";
