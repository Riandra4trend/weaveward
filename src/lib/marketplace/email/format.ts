const PLACEHOLDER = /\{(\w+)\}/g;
const LOCALE = "en-GB";
const TIME_ZONE = "Asia/Jakarta";
const NUMERIC = "numeric";
const SHORT = "short";
const TWO_DIGIT = "2-digit";

const DATE_FORMAT = new Intl.DateTimeFormat(LOCALE, {
	day: NUMERIC,
	month: SHORT,
	year: NUMERIC,
	timeZone: TIME_ZONE,
});

const DATE_TIME_FORMAT = new Intl.DateTimeFormat(LOCALE, {
	day: NUMERIC,
	month: SHORT,
	year: NUMERIC,
	hour: TWO_DIGIT,
	minute: TWO_DIGIT,
	timeZone: TIME_ZONE,
	timeZoneName: SHORT,
});

export const fillMessage = (
	template: string,
	values: Readonly<Record<string, string | number>>,
): string =>
	template.replace(PLACEHOLDER, (match: string, key: string): string =>
		key in values ? String(values[key]) : match,
	);

export const formatMarketplaceDate = (milliseconds: number): string =>
	DATE_FORMAT.format(milliseconds);

export const formatMarketplaceDateTime = (milliseconds: number): string =>
	DATE_TIME_FORMAT.format(milliseconds);
