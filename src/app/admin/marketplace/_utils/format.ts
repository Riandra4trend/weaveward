import { A, D, S } from "@mobily/ts-belt";
import { ADMIN_ANALYTICS } from "@/lib/marketplace/admin/constants";
import { BASIS_POINTS } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const CURRENCY_STYLE = "currency";
const BYTES_STEP = 1024;
const MULTIPLIER_PREFIX = "x";
const UNIT_SEPARATOR = ",";
const DATE_DIGITS = 10;

const idrFormatter = new Intl.NumberFormat(SHELL.LOCALE, {
	style: CURRENCY_STYLE,
	currency: SHELL.CURRENCY_CODE,
	maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat(SHELL.LOCALE, {
	dateStyle: "medium",
	timeZone: SHELL.TIME_ZONE,
});

const dateTimeFormatter = new Intl.DateTimeFormat(SHELL.LOCALE, {
	dateStyle: "medium",
	timeStyle: "short",
	timeZone: SHELL.TIME_ZONE,
});

const shortDayFormatter = new Intl.DateTimeFormat(SHELL.LOCALE, {
	day: "numeric",
	month: "short",
	timeZone: SHELL.TIME_ZONE,
});

const numberFormatter = new Intl.NumberFormat(SHELL.LOCALE);

export const formatIdr = (amount: number): string =>
	idrFormatter.format(amount);

export const formatNumber = (value: number): string =>
	numberFormatter.format(value);

export const formatDate = (ms: number | null): string =>
	ms === null ? SHELL.EMPTY_VALUE : dateFormatter.format(ms);

export const formatDateTime = (ms: number | null): string =>
	ms === null ? SHELL.EMPTY_VALUE : dateTimeFormatter.format(ms);

export const formatShortDay = (ms: number): string =>
	shortDayFormatter.format(ms);

export const formatMultiplier = (multiplierBp: number): string =>
	`${MULTIPLIER_PREFIX}${numberFormatter.format(multiplierBp / BASIS_POINTS)}`;

export const formatBytes = (bytes: number | null): string => {
	if (bytes === null) {
		return SHELL.EMPTY_VALUE;
	}
	const units = S.split(SHELL.BYTES_UNITS, UNIT_SEPARATOR);
	const exponent = Math.min(
		A.length(units) - 1,
		bytes > 0 ? Math.floor(Math.log(bytes) / Math.log(BYTES_STEP)) : 0,
	);
	const value = bytes / BYTES_STEP ** exponent;
	return `${numberFormatter.format(Math.round(value * 10) / 10)} ${A.get(units, exponent) ?? ""}`;
};

export const toDateInput = (ms: number | null): string =>
	ms === null
		? ""
		: S.slice(
				new Date(ms + ADMIN_ANALYTICS.UTC_OFFSET_MS).toISOString(),
				0,
				DATE_DIGITS,
			);

export const fromDateInput = (value: string): number | null => {
	const parsed = Date.parse(value);
	return S.isEmpty(value) || Number.isNaN(parsed)
		? null
		: parsed - ADMIN_ANALYTICS.UTC_OFFSET_MS;
};

export const fillTemplate = (
	template: string,
	values: Record<string, string | number>,
): string =>
	A.reduce(D.keys(values), template, (text: string, key: string): string =>
		S.replaceAll(text, `{${key}}`, String(values[key])),
	);
