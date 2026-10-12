import { CONTACT_MESSAGE } from "@/messages";

export type TNextStep = {
	title: string;
	body: string;
};

export const NEXT_STEPS: readonly TNextStep[] = [
	{
		title: CONTACT_MESSAGE.STEP_UNDERSTAND_TITLE,
		body: CONTACT_MESSAGE.STEP_UNDERSTAND_BODY,
	},
	{
		title: CONTACT_MESSAGE.STEP_APPROACH_TITLE,
		body: CONTACT_MESSAGE.STEP_APPROACH_BODY,
	},
	{
		title: CONTACT_MESSAGE.STEP_WAY_FORWARD_TITLE,
		body: CONTACT_MESSAGE.STEP_WAY_FORWARD_BODY,
	},
];
