import { A } from "@mobily/ts-belt";
import { constantTimeEqual, pbkdf2Digest } from "./crypto";
import { base64url, decodeBase64Url } from "./encoding";

export type TPasswordParts = {
	iterations: number;
	salt: Uint8Array<ArrayBuffer>;
	expected: Uint8Array<ArrayBuffer>;
};

const PASSWORD_SCHEME = "pbkdf2-sha256";
const PASSWORD_ITERATIONS = 100_000;
const PASSWORD_PATTERN = /^pbkdf2-sha256\$(100000)\$([\w-]+)\$([\w-]+)$/;
const HASH_SEPARATOR = "$";
const SALT_BYTES = 16;
const DIGEST_BYTES = 32;

export const passwordParts = (hash: string): TPasswordParts | null => {
	const parts = PASSWORD_PATTERN.exec(hash);
	if (!parts) {
		return null;
	}
	const salt = decodeBase64Url(parts[2]);
	const expected = decodeBase64Url(parts[3]);
	return salt?.length === SALT_BYTES && expected?.length === DIGEST_BYTES
		? { iterations: Number(parts[1]), salt, expected }
		: null;
};

export const hashCmsPassword = async (
	password: string,
	salt: Uint8Array<ArrayBuffer> = crypto.getRandomValues(
		new Uint8Array(SALT_BYTES),
	),
): Promise<string> => {
	const digest = await pbkdf2Digest(password, salt, PASSWORD_ITERATIONS);
	return A.join(
		[
			PASSWORD_SCHEME,
			String(PASSWORD_ITERATIONS),
			base64url(salt),
			base64url(digest),
		],
		HASH_SEPARATOR,
	);
};

export const verifyCmsPassword = async (
	password: string,
	parts: TPasswordParts,
): Promise<boolean> =>
	constantTimeEqual(
		await pbkdf2Digest(password, parts.salt, parts.iterations),
		parts.expected,
	);
