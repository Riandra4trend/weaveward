import { A } from "@mobily/ts-belt";
import { constantTimeEqual } from "@/lib/cms/auth/crypto";
import { base64url, utf8Bytes } from "@/lib/cms/auth/encoding";

export const DIGEST_ALGORITHM = {
	SHA_256: "SHA-256",
	SHA_512: "SHA-512",
} as const;

export type TDigestAlgorithm =
	(typeof DIGEST_ALGORITHM)[keyof typeof DIGEST_ALGORITHM];

const HEX_RADIX = 16;
const HEX_PAIR = 2;
const HEX_PAD = "0";
const NO_SEPARATOR = "";
const TOKEN_BYTES = 32;

export const toHex = (bytes: Uint8Array): string =>
	A.join(
		A.map([...bytes], (byte: number): string =>
			byte.toString(HEX_RADIX).padStart(HEX_PAIR, HEX_PAD),
		),
		NO_SEPARATOR,
	);

export const digestHex = async (
	algorithm: TDigestAlgorithm,
	value: string,
): Promise<string> =>
	toHex(
		new Uint8Array(await crypto.subtle.digest(algorithm, utf8Bytes(value))),
	);

export const sha256Hex = (value: string): Promise<string> =>
	digestHex(DIGEST_ALGORITHM.SHA_256, value);

export const sha512Hex = (value: string): Promise<string> =>
	digestHex(DIGEST_ALGORITHM.SHA_512, value);

export const textsMatch = (actual: string, expected: string): boolean => {
	const actualBytes = utf8Bytes(actual);
	const expectedBytes = utf8Bytes(expected);
	return (
		actualBytes.length === expectedBytes.length &&
		constantTimeEqual(actualBytes, expectedBytes)
	);
};

export const randomToken = (): string =>
	base64url(crypto.getRandomValues(new Uint8Array(TOKEN_BYTES)));

export const hashToken = (token: string): Promise<string> => sha256Hex(token);
