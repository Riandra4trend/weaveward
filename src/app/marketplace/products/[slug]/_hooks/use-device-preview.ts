import { A, O } from "@mobily/ts-belt";
import type { ChangeEvent } from "react";
import {
	DEVICE_CAPTURE,
	type TDeviceCapture,
} from "@/lib/marketplace/constants/product";
import type {
	TProductDeviceCapture,
	TProductPreview,
} from "@/lib/marketplace/schema/media";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PAGE_TAB_LIMIT, PREVIEW_DEVICES } from "../_constants/product";
import { type TRovingTabs, useRovingTabs } from "./use-roving-tabs";

export type TPreviewPages = readonly [TProductPreview, ...TProductPreview[]];

export type TDevicePreview = {
	pages: TRovingTabs;
	devices: TRovingTabs;
	page: TProductPreview;
	device: TDeviceCapture;
	capture: TProductDeviceCapture;
	alt: string;
	viewportLabel: string;
	manyPages: boolean;
	selectPage: (event: ChangeEvent<HTMLSelectElement>) => void;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const useDevicePreview = (
	name: string,
	previews: TPreviewPages,
): TDevicePreview => {
	const pages = useRovingTabs(A.length(previews));
	const devices = useRovingTabs(A.length(PREVIEW_DEVICES));
	const page = O.getWithDefault(A.get(previews, pages.selected), previews[0]);
	const device = O.getWithDefault(
		A.get(PREVIEW_DEVICES, devices.selected),
		DEVICE_CAPTURE.LAPTOP,
	);
	const deviceLabel = PRODUCT.DEVICE[device];
	return {
		pages,
		devices,
		page,
		device,
		capture: page[device],
		alt: PRODUCT.PREVIEW_ALT(name, page.name, deviceLabel),
		viewportLabel: PRODUCT.PREVIEW_VIEWPORT(page.name, deviceLabel),
		manyPages: A.length(previews) > PAGE_TAB_LIMIT,
		selectPage: (event: ChangeEvent<HTMLSelectElement>): void =>
			pages.select(Number(event.target.value)),
	};
};
