import { site } from "@/content/site";

const STEP_NUMBER = new Intl.NumberFormat(site.locale, {
	minimumIntegerDigits: 2,
});

export const stepNumber = (index: number): string =>
	STEP_NUMBER.format(index + 1);
