import { A, S } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { z } from "zod";
import { hmacMatches, hmacSignature } from "@/lib/cms/auth/crypto";
import { base64url, decodeBase64Url, utf8Bytes } from "@/lib/cms/auth/encoding";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_TOKEN_LIFETIME_MS } from "./constants";
import { marketplaceUnavailable } from "./errors";
import { fileKeySchema } from "./storage/key";

export const DOWNLOAD_TOKEN_REJECTION = {
	NOT_CONFIGURED: "not_configured",
	MALFORMED: "malformed",
	SIGNATURE: "signature",
	EXPIRED: "expired",
} as const;

export type TDownloadTokenRejection =
	(typeof DOWNLOAD_TOKEN_REJECTION)[keyof typeof DOWNLOAD_TOKEN_REJECTION];

export const downloadClaimsSchema = z.object({
	entitlementId: z.string().min(1),
	objectKey: fileKeySchema,
	expiresAt: z.number().int().positive(),
});

export type TDownloadClaims = z.infer<typeof downloadClaimsSchema>;

export type TDownloadGrant = Omit<TDownloadClaims, "expiresAt">;

export type TDownloadToken = {
	token: string;
	expiresAt: number;
};

export type TDownloadTokenResult =
	| { valid: true; claims: TDownloadClaims }
	| { valid: false; reason: TDownloadTokenRejection };

const TOKEN_SEPARATOR = ".";
const TOKEN_PARTS = 2;
const TEXT_DECODER = new TextDecoder();

const rejected = (reason: TDownloadTokenRejection): TDownloadTokenResult => ({
	valid: false,
	reason,
});

export const createDownloadToken = async (
	grant: TDownloadGrant,
	secret: string,
	now: number,
	lifetimeMs: number = MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD,
): Promise<TDownloadToken> => {
	if (secret === "") {
		throw marketplaceUnavailable(
			MARKETPLACE_MESSAGE.ERROR.DOWNLOAD_NOT_CONFIGURED,
		);
	}
	const claims = downloadClaimsSchema.parse({
		...grant,
		expiresAt: now + lifetimeMs,
	});
	const payload = base64url(utf8Bytes(JSON.stringify(claims)));
	const signature = await hmacSignature(secret, payload);
	return {
		token: `${payload}${TOKEN_SEPARATOR}${signature}`,
		expiresAt: claims.expiresAt,
	};
};

const parseClaims = (payload: string): TDownloadClaims | null => {
	const bytes = decodeBase64Url(payload);
	if (!bytes) {
		return null;
	}
	try {
		const parsed = downloadClaimsSchema.safeParse(
			JSON.parse(TEXT_DECODER.decode(bytes)),
		);
		return parsed.success ? parsed.data : null;
	} catch {
		return null;
	}
};

export const verifyDownloadToken = async (
	token: string,
	secret: string,
	now: number,
): Promise<TDownloadTokenResult> => {
	if (secret === "") {
		return rejected(DOWNLOAD_TOKEN_REJECTION.NOT_CONFIGURED);
	}
	const parts = S.split(token, TOKEN_SEPARATOR);
	const [payload = "", signature = ""] = parts;
	const signatureBytes = decodeBase64Url(signature);
	if (A.length(parts) !== TOKEN_PARTS || !signatureBytes) {
		return rejected(DOWNLOAD_TOKEN_REJECTION.MALFORMED);
	}
	if (!(await hmacMatches(secret, signatureBytes, payload))) {
		return rejected(DOWNLOAD_TOKEN_REJECTION.SIGNATURE);
	}
	const claims = parseClaims(payload);
	return match(claims)
		.with(
			null,
			(): TDownloadTokenResult => rejected(DOWNLOAD_TOKEN_REJECTION.MALFORMED),
		)
		.when(
			(value: TDownloadClaims): boolean => value.expiresAt <= now,
			(): TDownloadTokenResult => rejected(DOWNLOAD_TOKEN_REJECTION.EXPIRED),
		)
		.otherwise(
			(value: TDownloadClaims): TDownloadTokenResult => ({
				valid: true,
				claims: value,
			}),
		);
};
