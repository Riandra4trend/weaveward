import { A, pipe, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";

const NUMERIC_ENTITY = /&#(?:x([\da-f]+)|(\d+));?/gi;
const COLON_ENTITY = /&colon;/gi;
const WHITESPACE_ENTITY = /&(tab|newline);/gi;
// biome-ignore lint/suspicious/noControlCharactersInRegex: URLs carrying control characters must be rejected, so the pattern names them
const RAW_FORBIDDEN = /[\u0000- \u007f\\]/;
// biome-ignore lint/suspicious/noControlCharactersInRegex: decoded URLs carrying control characters must be rejected, so the pattern names them
const DECODED_FORBIDDEN = /[\u0000-\u001f\u007f\\]/;
const WEB_URL = /^https?:\/\//i;
const WEB_AUTHORITY = /^https?:\/\/([^/?#]*)/i;
const CONTACT_URL = /^(mailto:|tel:)/i;
const WHITESPACE = /\s/;
const WEB_PROTOCOLS: readonly string[] = ["http:", "https:"];
const COLON = ":";
const SPACE = " ";
const ROOT = "/";
const FRAGMENT = "#";
const PROTOCOL_RELATIVE = "//";
const PARENT_SEGMENT = "..";
const HEX_RADIX = 16;
const DECIMAL_RADIX = 10;

const decodeNumericEntity = (
	_entity: string,
	hex: string | undefined,
	decimal: string | undefined,
): string =>
	String.fromCharCode(
		Number.parseInt(hex || decimal || "", hex ? HEX_RADIX : DECIMAL_RADIX),
	);

const decodeEntities = (value: string): string =>
	pipe(
		value.replace(NUMERIC_ENTITY, decodeNumericEntity),
		S.replaceByRe(COLON_ENTITY, COLON),
		S.replaceByRe(WHITESPACE_ENTITY, ""),
	);

const decodeUri = (value: string): string | null => {
	try {
		return decodeURIComponent(value);
	} catch {
		return null;
	}
};

const safeWebUrl = (encoded: string, decoded: string): boolean => {
	try {
		const url = new URL(encoded);
		const authority = S.match(decoded, WEB_AUTHORITY)?.[1];
		return (
			A.includes(WEB_PROTOCOLS, url.protocol) &&
			Boolean(url.hostname && authority && !WHITESPACE.test(authority))
		);
	} catch {
		return false;
	}
};

const unsafeDecoding = (decoded: string): boolean =>
	DECODED_FORBIDDEN.test(decoded) ||
	S.startsWith(decoded, PROTOCOL_RELATIVE) ||
	S.includes(decoded, PARENT_SEGMENT);

export const safeCmsUrl = (value: string, image = false): boolean => {
	if (S.isEmpty(value)) {
		return true;
	}
	const encoded = decodeEntities(value);
	if (RAW_FORBIDDEN.test(encoded)) {
		return false;
	}
	const decoded = decodeUri(encoded);
	if (decoded === null || unsafeDecoding(decoded)) {
		return false;
	}
	return match(encoded)
		.when(
			(url): boolean => S.startsWith(url, ROOT) || S.startsWith(url, FRAGMENT),
			(): boolean => !S.includes(decoded, SPACE),
		)
		.when(
			(): boolean => image,
			(): boolean => false,
		)
		.when(
			(url): boolean => WEB_URL.test(url),
			(url): boolean => safeWebUrl(url, decoded),
		)
		.otherwise(
			(url): boolean => CONTACT_URL.test(url) && !S.includes(decoded, SPACE),
		);
};
