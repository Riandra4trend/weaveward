import { D, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import type { TProductDeviceCapture, TProductPreview } from "@/lib/marketplace";
import {
	DEVICE_CAPTURE,
	type TDeviceCapture,
} from "@/lib/marketplace/constants";
import { MEDIA_ID_SEPARATOR, MEDIA_MESSAGE } from "./media-constants";

export const PREVIEW_FIELD = {
	KEY: "key",
	NAME: "name",
	PATH: "path",
} as const;

export type TPreviewField = (typeof PREVIEW_FIELD)[keyof typeof PREVIEW_FIELD];

export const PREVIEW_DEVICES: readonly TDeviceCapture[] =
	D.values(DEVICE_CAPTURE);

const KEY_INVALID = /[^a-z0-9-]+/g;

export const emptyCapture = (): TProductDeviceCapture => ({
	src: "",
	width: 0,
	height: 0,
});

export const emptyPreview = (): TProductPreview => ({
	key: "",
	name: "",
	path: "",
	laptop: emptyCapture(),
	tablet: emptyCapture(),
	mobile: emptyCapture(),
});

export const withField = (
	preview: TProductPreview,
	field: TPreviewField,
	value: string,
): TProductPreview =>
	match(field)
		.with(
			PREVIEW_FIELD.KEY,
			(): TProductPreview => ({
				...preview,
				key: S.replaceByRe(
					S.toLowerCase(value),
					KEY_INVALID,
					MEDIA_ID_SEPARATOR,
				),
			}),
		)
		.with(
			PREVIEW_FIELD.NAME,
			(): TProductPreview => ({ ...preview, name: value }),
		)
		.with(
			PREVIEW_FIELD.PATH,
			(): TProductPreview => ({ ...preview, path: value }),
		)
		.exhaustive();

export const withCapture = (
	preview: TProductPreview,
	device: TDeviceCapture,
	capture: TProductDeviceCapture,
): TProductPreview =>
	match(device)
		.with(
			DEVICE_CAPTURE.LAPTOP,
			(): TProductPreview => ({ ...preview, laptop: capture }),
		)
		.with(
			DEVICE_CAPTURE.TABLET,
			(): TProductPreview => ({ ...preview, tablet: capture }),
		)
		.with(
			DEVICE_CAPTURE.MOBILE,
			(): TProductPreview => ({ ...preview, mobile: capture }),
		)
		.exhaustive();

export const deviceLabel = (device: TDeviceCapture): string =>
	match(device)
		.with(DEVICE_CAPTURE.LAPTOP, (): string => MEDIA_MESSAGE.DEVICE_LAPTOP)
		.with(DEVICE_CAPTURE.TABLET, (): string => MEDIA_MESSAGE.DEVICE_TABLET)
		.with(DEVICE_CAPTURE.MOBILE, (): string => MEDIA_MESSAGE.DEVICE_MOBILE)
		.exhaustive();
