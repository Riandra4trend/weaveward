import { SERVICE_SLUG } from "@/content/types";
import { WORK_MESSAGE } from "@/messages";
import { SERVICE_LABEL } from "./service-labels";

export const FILTER_ALL = "all";

export type TWorkFilter = {
	value: string;
	label: string;
};

export const WORK_FILTERS: readonly TWorkFilter[] = [
	{ value: FILTER_ALL, label: WORK_MESSAGE.FILTER_ALL },
	{
		value: SERVICE_SLUG.AI_SOLUTIONS,
		label: SERVICE_LABEL[SERVICE_SLUG.AI_SOLUTIONS],
	},
	{ value: SERVICE_SLUG.WEB_APPS, label: SERVICE_LABEL[SERVICE_SLUG.WEB_APPS] },
	{
		value: SERVICE_SLUG.WEBSITE_DEVELOPMENT,
		label: SERVICE_LABEL[SERVICE_SLUG.WEBSITE_DEVELOPMENT],
	},
	{
		value: SERVICE_SLUG.MOBILE_APPS,
		label: SERVICE_LABEL[SERVICE_SLUG.MOBILE_APPS],
	},
	{
		value: SERVICE_SLUG.BUSINESS_SYSTEMS,
		label: SERVICE_LABEL[SERVICE_SLUG.BUSINESS_SYSTEMS],
	},
	{
		value: SERVICE_SLUG.COMPUTER_VISION,
		label: SERVICE_LABEL[SERVICE_SLUG.COMPUTER_VISION],
	},
];
