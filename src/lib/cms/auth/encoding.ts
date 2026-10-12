import { pipe, S } from "@mobily/ts-belt";

const PLUS = /\+/g;
const SLASH = /\//g;
const PADDING = /=+$/;
const DASH = /-/g;
const UNDERSCORE = /_/g;
const URL_SAFE_PATTERN = /^[\w-]+$/;
const DASH_CHARACTER = "-";
const UNDERSCORE_CHARACTER = "_";
const PLUS_CHARACTER = "+";
const SLASH_CHARACTER = "/";

const encoder = new TextEncoder();

export const utf8Bytes = (value: string): Uint8Array<ArrayBuffer> =>
	encoder.encode(value);

export const base64url = (bytes: Uint8Array): string =>
	pipe(
		btoa(String.fromCharCode(...bytes)),
		S.replaceByRe(PLUS, DASH_CHARACTER),
		S.replaceByRe(SLASH, UNDERSCORE_CHARACTER),
		S.replaceByRe(PADDING, ""),
	);

const charCode = (character: string): number => character.charCodeAt(0);

export const decodeBase64Url = (
	value: string,
): Uint8Array<ArrayBuffer> | null => {
	if (!URL_SAFE_PATTERN.test(value)) {
		return null;
	}
	try {
		const binary = atob(
			pipe(
				value,
				S.replaceByRe(DASH, PLUS_CHARACTER),
				S.replaceByRe(UNDERSCORE, SLASH_CHARACTER),
			),
		);
		return Uint8Array.from(binary, charCode);
	} catch {
		return null;
	}
};
