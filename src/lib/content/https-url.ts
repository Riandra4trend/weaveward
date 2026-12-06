import { S } from "@mobily/ts-belt";
import { text } from "./fields";

const HTTPS_PROTOCOL = "https:";

const WHITESPACE = /\s/;

const parsedUrl = (value: string): URL | undefined => {
	try {
		return new URL(value);
	} catch {
		return undefined;
	}
};

export const httpsUrl = (value: unknown): string | undefined => {
	const candidate = S.trim(text(value));
	const url = WHITESPACE.test(candidate) ? undefined : parsedUrl(candidate);
	return url !== undefined &&
		url.protocol === HTTPS_PROTOCOL &&
		S.isNotEmpty(url.hostname) &&
		S.isEmpty(url.username) &&
		S.isEmpty(url.password)
		? candidate
		: undefined;
};
