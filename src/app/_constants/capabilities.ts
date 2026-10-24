import { A } from "@mobily/ts-belt";
import { ICON_NAME, SERVICE_SLUG, type TIconName } from "@/content/types";
import { HOME_MESSAGE } from "@/messages";
import { ROUTE, servicePath } from "@/shared/routes";

export const CAPABILITY_KEY = {
	AI: "ai",
	AUTOMATION: "automation",
	WEB_APPS: "web-apps",
	IOT: "iot",
	COMPUTER_VISION: "computer-vision",
	MOBILE_APPS: "mobile-apps",
} as const;

export type TCapabilityKey =
	(typeof CAPABILITY_KEY)[keyof typeof CAPABILITY_KEY];

export const FIRST_CAPABILITY: TCapabilityKey = CAPABILITY_KEY.AI;

export const CAPABILITY_ORDER: readonly TCapabilityKey[] = [
	CAPABILITY_KEY.AI,
	CAPABILITY_KEY.AUTOMATION,
	CAPABILITY_KEY.IOT,
	CAPABILITY_KEY.COMPUTER_VISION,
	CAPABILITY_KEY.MOBILE_APPS,
	CAPABILITY_KEY.WEB_APPS,
];

export type TCapabilityCopy = {
	label: string;
	title: string;
	body: string;
	link: string;
	href: string;
	icon: TIconName;
};

type TCapabilityMessage = { LABEL: string; TITLE: string; BODY: string };

const CAPABILITY_MESSAGE = HOME_MESSAGE.HERO_CAPABILITY;
const STAGE_MESSAGE = HOME_MESSAGE.HERO_STAGE;

const serviceCopy = (
	message: TCapabilityMessage,
	href: string,
	icon: TIconName,
): TCapabilityCopy => ({
	label: message.LABEL,
	title: message.TITLE,
	body: message.BODY,
	link: STAGE_MESSAGE.EXPLORE_SERVICE,
	href,
	icon,
});

export const CAPABILITY_COPY: Readonly<
	Record<TCapabilityKey, TCapabilityCopy>
> = {
	[CAPABILITY_KEY.AI]: serviceCopy(
		CAPABILITY_MESSAGE.AI,
		servicePath(SERVICE_SLUG.AI_SOLUTIONS),
		ICON_NAME.AI,
	),
	[CAPABILITY_KEY.AUTOMATION]: serviceCopy(
		CAPABILITY_MESSAGE.AUTOMATION,
		servicePath(SERVICE_SLUG.BUSINESS_SYSTEMS),
		ICON_NAME.SYSTEMS,
	),
	[CAPABILITY_KEY.WEB_APPS]: serviceCopy(
		CAPABILITY_MESSAGE.WEB_APPS,
		servicePath(SERVICE_SLUG.WEB_APPS),
		ICON_NAME.WEB,
	),
	[CAPABILITY_KEY.IOT]: {
		...serviceCopy(CAPABILITY_MESSAGE.IOT, ROUTE.WORK, ICON_NAME.IOT),
		link: STAGE_MESSAGE.SEE_WORK,
	},
	[CAPABILITY_KEY.COMPUTER_VISION]: serviceCopy(
		CAPABILITY_MESSAGE.COMPUTER_VISION,
		servicePath(SERVICE_SLUG.COMPUTER_VISION),
		ICON_NAME.VISION,
	),
	[CAPABILITY_KEY.MOBILE_APPS]: serviceCopy(
		CAPABILITY_MESSAGE.MOBILE_APPS,
		servicePath(SERVICE_SLUG.MOBILE_APPS),
		ICON_NAME.MOBILE,
	),
};

export const nextCapability = (key: TCapabilityKey): TCapabilityKey => {
	const index =
		A.getIndexBy(
			CAPABILITY_ORDER,
			(item: TCapabilityKey): boolean => item === key,
		) ?? 0;
	return A.getUnsafe(
		CAPABILITY_ORDER,
		(index + 1) % A.length(CAPABILITY_ORDER),
	);
};
