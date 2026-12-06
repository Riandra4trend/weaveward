import "server-only";

import {
	DEVICE,
	type TDevice,
	type TDeviceCapture,
	type TPageDesign,
} from "@/content/case-study-types";
import { A, G, S } from "@mobily/ts-belt";
import { record, records, text, uniqueTrimmed } from "./fields";
import { existingAsset } from "./manifest";

const PAGE_PATH = /^(?:\/(?!\/)|#\/)\S*$/;

const PARENT_SEGMENT = "..";

const isDimension = (value: unknown): value is number =>
	G.isNumber(value) && Number.isInteger(value) && value > 0;

const capture = (value: unknown): TDeviceCapture | undefined => {
	const item = record(value);
	const src = existingAsset(item.src);
	return src !== undefined &&
		isDimension(item.width) &&
		isDimension(item.height)
		? { src, width: item.width, height: item.height }
		: undefined;
};

const captures = (
	item: Record<string, unknown>,
): Record<TDevice, TDeviceCapture> | undefined => {
	const laptop = capture(item[DEVICE.LAPTOP]);
	const tablet = capture(item[DEVICE.TABLET]);
	const mobile = capture(item[DEVICE.MOBILE]);
	return laptop && tablet && mobile ? { laptop, tablet, mobile } : undefined;
};

const pagePath = (value: unknown): string | undefined => {
	const path = S.trim(text(value));
	return PAGE_PATH.test(path) && !S.includes(path, PARENT_SEGMENT)
		? path
		: undefined;
};

const pageDesign = (item: Record<string, unknown>): TPageDesign | undefined => {
	const page = S.trim(text(item.page));
	const path = pagePath(item.path);
	const devices = captures(item);
	return S.isEmpty(page) || path === undefined || devices === undefined
		? undefined
		: {
				page,
				path,
				summary: S.trim(text(item.summary)),
				jsonLd: uniqueTrimmed(item.jsonLd),
				...devices,
			};
};

export const pageDesigns = (value: unknown): TPageDesign[] | undefined => {
	const designs = A.filterMap(records(value), pageDesign);
	return A.isEmpty(designs) ? undefined : [...designs];
};
