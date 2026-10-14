import { A } from "@mobily/ts-belt";
import { AI_TECH } from "./tech-stack-ai";
import { CLOUD_TECH } from "./tech-stack-cloud";
import { ENGINEERING_TECH } from "./tech-stack-engineering";
import { ENGINEERING_TOOLING_TECH } from "./tech-stack-engineering-tooling";
import {
	TECH_GROUP_ID,
	type TTechItem,
	type TTechStackGroup,
} from "./tech-stack-types";

export {
	TECH_GROUP_ID,
	TECH_ICON,
	type TTechGroupId,
	type TTechIcon,
	type TTechItem,
	type TTechStackGroup,
} from "./tech-stack-types";

export const TECH_GROUPS: readonly TTechStackGroup[] = [
	{
		id: TECH_GROUP_ID.ENGINEERING,
		label: "Engineering",
		items: A.concat(ENGINEERING_TECH, ENGINEERING_TOOLING_TECH),
	},
	{
		id: TECH_GROUP_ID.CLOUD,
		label: "Cloud, data and infrastructure",
		items: CLOUD_TECH,
	},
	{ id: TECH_GROUP_ID.AI, label: "AI, ML and computer vision", items: AI_TECH },
];

export const TECH_ITEMS: readonly TTechItem[] = A.flat(
	A.map(
		TECH_GROUPS,
		(group: TTechStackGroup): readonly TTechItem[] => group.items,
	),
);
