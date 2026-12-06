import {
	DEVICES,
	type TDevice,
	type TDeviceCapture,
} from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A, O } from "@mobily/ts-belt";
import type { ChangeEvent } from "react";
import { DEVICE_LABEL } from "../_constants/devices";
import type { TPageDesignView } from "../_utils/page-designs";
import { type TCapabilityTabs, useCapabilityTabs } from "./use-capability-tabs";

export type TPageDesignsState = {
	pages: TCapabilityTabs;
	devices: TCapabilityTabs;
	design: TPageDesignView;
	device: TDevice;
	deviceLabel: string;
	capture: TDeviceCapture;
	alt: string;
	viewportLabel: string;
	selectPage: (event: ChangeEvent<HTMLSelectElement>) => void;
};

export const usePageDesigns = (
	designs: readonly [TPageDesignView, ...TPageDesignView[]],
): TPageDesignsState => {
	const pages = useCapabilityTabs(A.length(designs));
	const devices = useCapabilityTabs(A.length(DEVICES));
	const design = O.getWithDefault(A.get(designs, pages.selected), designs[0]);
	const device = O.getWithDefault(A.get(DEVICES, devices.selected), DEVICES[0]);
	const deviceLabel = DEVICE_LABEL[device];
	return {
		pages,
		devices,
		design,
		device,
		deviceLabel,
		capture: design[device],
		alt: WORK_MESSAGE.PAGE_DESIGN_ALT(design.page, deviceLabel),
		viewportLabel: WORK_MESSAGE.PAGE_DESIGN_VIEWPORT_LABEL(
			design.page,
			deviceLabel,
		),
		selectPage: (event: ChangeEvent<HTMLSelectElement>): void =>
			pages.select(Number(event.target.value)),
	};
};
