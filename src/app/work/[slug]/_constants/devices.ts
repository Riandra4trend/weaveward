import { DEVICE, type TDevice } from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";

export const DEVICE_LABEL: Readonly<Record<TDevice, string>> = {
	[DEVICE.LAPTOP]: WORK_MESSAGE.DEVICE_LAPTOP,
	[DEVICE.TABLET]: WORK_MESSAGE.DEVICE_TABLET,
	[DEVICE.MOBILE]: WORK_MESSAGE.DEVICE_MOBILE,
};

export const DEVICE_TABS_ID = "page-designs-device";

export const PAGE_SELECT_ID = "page-designs-select";
