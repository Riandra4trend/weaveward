import { APP_NAME, APP_VERSION } from "@/shared/version";
import { match } from "ts-pattern";
import {
	isLevelEnabled,
	isProduction,
	LOG_LEVEL,
	resolveLogLevel,
	type TLogLevel,
} from "./log-level";
import { redact } from "./redact";

export type TLogFields = Record<string, unknown>;

export type TLogEntry = TLogFields & {
	time: string;
	level: TLogLevel;
	event: string;
	service: string;
	version: string;
};

type TLogMethod = (event: string, fields?: TLogFields) => void;

export type TLogger = {
	error: TLogMethod;
	warn: TLogMethod;
	info: TLogMethod;
	debug: TLogMethod;
};

const toEntry = (
	level: TLogLevel,
	event: string,
	fields: TLogFields,
): TLogEntry => ({
	...(redact(fields) as TLogFields),
	time: new Date().toISOString(),
	level,
	event,
	service: APP_NAME,
	version: APP_VERSION,
});

type TLogPayload = string | TLogEntry;

const WORKERS_USER_AGENT = "Cloudflare-Workers";

const isWorkersRuntime = (): boolean =>
	typeof navigator !== "undefined" &&
	navigator.userAgent === WORKERS_USER_AGENT;

const pretty = (entry: TLogEntry): string => {
	const {
		time,
		level,
		event,
		service: _service,
		version: _version,
		...fields
	} = entry;
	return `${time} ${level.toUpperCase()} ${event} ${JSON.stringify(fields)}`;
};

const format = (entry: TLogEntry): TLogPayload =>
	isWorkersRuntime()
		? entry
		: isProduction()
			? JSON.stringify(entry)
			: pretty(entry);

const emit = (level: TLogLevel, line: TLogPayload): void =>
	match(level)
		.with(LOG_LEVEL.ERROR, (): void => console.error(line))
		.with(LOG_LEVEL.WARN, (): void => console.warn(line))
		.with(LOG_LEVEL.INFO, (): void => console.info(line))
		.with(LOG_LEVEL.DEBUG, (): void => console.debug(line))
		.exhaustive();

const write = (
	level: TLogLevel,
	event: string,
	fields: TLogFields = {},
): void => {
	if (!isLevelEnabled(level, resolveLogLevel())) {
		return;
	}
	emit(level, format(toEntry(level, event, fields)));
};

export const logger: TLogger = {
	error: (event, fields): void => write(LOG_LEVEL.ERROR, event, fields),
	warn: (event, fields): void => write(LOG_LEVEL.WARN, event, fields),
	info: (event, fields): void => write(LOG_LEVEL.INFO, event, fields),
	debug: (event, fields): void => write(LOG_LEVEL.DEBUG, event, fields),
};
