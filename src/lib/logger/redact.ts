import { A, D, G } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { serializeError } from "./serialize-error";

export const REDACT_PLACEHOLDER = "[redacted]";

export const REDACT_KEYS: readonly string[] = [
	"authorization",
	"cookie",
	"set-cookie",
	"password",
	"passwordhash",
	"token",
	"turnstiletoken",
	"secret",
	"sessionsecret",
	"apikey",
	"api_key",
	"connectionstring",
	"email",
	"phone",
	"whatsapp",
	"ip",
];

const MAX_DEPTH = 6;

const TRUNCATED = "[truncated]";

const isSensitiveKey = (key: string): boolean =>
	A.includes(REDACT_KEYS, key.toLowerCase());

export const redact = (value: unknown, depth = 0): unknown =>
	match(value)
		.when(
			(): boolean => depth > MAX_DEPTH,
			(): string => TRUNCATED,
		)
		.with(P.instanceOf(Error), (error): unknown =>
			redact(serializeError(error), depth + 1),
		)
		.with(P.instanceOf(Date), (date): string => date.toISOString())
		.when(G.isArray, (items): unknown =>
			A.map(items, (item) => redact(item, depth + 1)),
		)
		.when(G.isObject, (dict): unknown =>
			D.mapWithKey(dict as Record<string, unknown>, (key, item): unknown =>
				isSensitiveKey(String(key))
					? REDACT_PLACEHOLDER
					: redact(item, depth + 1),
			),
		)
		.otherwise((primitive): unknown => primitive);
