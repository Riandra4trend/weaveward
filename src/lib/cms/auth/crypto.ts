import { A } from "@mobily/ts-belt";
import { base64url, utf8Bytes } from "./encoding";

const RAW_KEY = "raw";
const HMAC = "HMAC";
const PBKDF2 = "PBKDF2";
const SHA_256 = "SHA-256";
const HMAC_USAGES: KeyUsage[] = ["sign", "verify"];
const DERIVE_USAGES: KeyUsage[] = ["deriveBits"];

export const DIGEST_BITS = 256;

const hmacKey = (secret: string): Promise<CryptoKey> =>
	crypto.subtle.importKey(
		RAW_KEY,
		utf8Bytes(secret),
		{ name: HMAC, hash: SHA_256 },
		false,
		HMAC_USAGES,
	);

export const hmacSignature = async (
	secret: string,
	value: string,
): Promise<string> =>
	base64url(
		new Uint8Array(
			await crypto.subtle.sign(HMAC, await hmacKey(secret), utf8Bytes(value)),
		),
	);

export const hmacMatches = async (
	secret: string,
	signature: Uint8Array<ArrayBuffer>,
	value: string,
): Promise<boolean> =>
	crypto.subtle.verify(
		HMAC,
		await hmacKey(secret),
		signature,
		utf8Bytes(value),
	);

export const pbkdf2Digest = async (
	password: string,
	salt: Uint8Array<ArrayBuffer>,
	iterations: number,
): Promise<Uint8Array> => {
	const key = await crypto.subtle.importKey(
		RAW_KEY,
		utf8Bytes(password),
		PBKDF2,
		false,
		DERIVE_USAGES,
	);
	const bits = await crypto.subtle.deriveBits(
		{ name: PBKDF2, hash: SHA_256, salt, iterations },
		key,
		DIGEST_BITS,
	);
	return new Uint8Array(bits);
};

export const constantTimeEqual = (
	actual: Uint8Array,
	expected: Uint8Array,
): boolean =>
	A.reduceWithIndex(
		[...actual],
		0,
		(difference, byte, index): number => difference | (byte ^ expected[index]),
	) === 0;
