import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export const LOG_LEVEL = {
	ERROR: "error",
	WARN: "warn",
	INFO: "info",
	DEBUG: "debug",
} as const;

export type TLogLevel = (typeof LOG_LEVEL)[keyof typeof LOG_LEVEL];

const LOG_LEVELS: readonly TLogLevel[] = [
	LOG_LEVEL.DEBUG,
	LOG_LEVEL.INFO,
	LOG_LEVEL.WARN,
	LOG_LEVEL.ERROR,
];

const PRODUCTION = "production";

const isLogLevel = (value: string): value is TLogLevel =>
	A.includes(LOG_LEVELS, value);

export const isProduction = (): boolean => process.env.NODE_ENV === PRODUCTION;

export const resolveLogLevel = (): TLogLevel => {
	const configured = (process.env.LOG_LEVEL ?? "").toLowerCase();
	return isLogLevel(configured)
		? configured
		: isProduction()
			? LOG_LEVEL.INFO
			: LOG_LEVEL.DEBUG;
};

const weight = (level: TLogLevel): number =>
	match(level)
		.with(LOG_LEVEL.DEBUG, (): number => 10)
		.with(LOG_LEVEL.INFO, (): number => 20)
		.with(LOG_LEVEL.WARN, (): number => 30)
		.with(LOG_LEVEL.ERROR, (): number => 40)
		.exhaustive();

export const isLevelEnabled = (
	level: TLogLevel,
	threshold: TLogLevel,
): boolean => weight(level) >= weight(threshold);
