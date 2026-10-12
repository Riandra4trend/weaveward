import { A } from "@mobily/ts-belt";
import { site } from "@/content/site";

const PUBLICATION_LOCALE = "en-CA";

const DATE_SEPARATOR = "-";

const DATE_PART = {
	YEAR: "year",
	MONTH: "month",
	DAY: "day",
} as const satisfies Record<string, Intl.DateTimeFormatPartTypes>;

const publicationFormat = new Intl.DateTimeFormat(PUBLICATION_LOCALE, {
	timeZone: site.timeZone,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

export const cmsPublicationDate = (instant: string): string => {
	const parts = publicationFormat.formatToParts(new Date(instant));
	const part = (type: Intl.DateTimeFormatPartTypes): string =>
		A.find(parts, (item): boolean => item.type === type)?.value ?? "";
	return A.join(
		[part(DATE_PART.YEAR), part(DATE_PART.MONTH), part(DATE_PART.DAY)],
		DATE_SEPARATOR,
	);
};
