import { describe, expect, it } from "vitest";
import { MARKETPLACE_TOKEN_LIFETIME_MS } from "./constants";
import {
	createDownloadToken,
	DOWNLOAD_TOKEN_REJECTION,
	verifyDownloadToken,
} from "./download-token";

const SECRET = "test-download-secret-with-enough-length";
const NOW = 1_767_225_600_000;
const GRANT = {
	entitlementId: "entitlement-1",
	objectKey: "products/shop/source.zip",
};

describe("download tokens", (): void => {
	it("round-trips claims and expires after 72 hours by default", async (): Promise<void> => {
		const issued = await createDownloadToken(GRANT, SECRET, NOW);
		expect(issued.expiresAt).toBe(NOW + MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD);
		expect(await verifyDownloadToken(issued.token, SECRET, NOW + 1)).toEqual({
			valid: true,
			claims: { ...GRANT, expiresAt: issued.expiresAt },
		});
		expect(
			await verifyDownloadToken(issued.token, SECRET, issued.expiresAt),
		).toEqual({ valid: false, reason: DOWNLOAD_TOKEN_REJECTION.EXPIRED });
	});

	it("rejects tampered payloads, wrong secrets and malformed tokens", async (): Promise<void> => {
		const issued = await createDownloadToken(GRANT, SECRET, NOW, 1_000);
		const [payload, signature] = issued.token.split(".");
		const forged = await createDownloadToken(
			{ ...GRANT, objectKey: "products/other/source.zip" },
			SECRET,
			NOW,
		);
		const forgedPayload = forged.token.split(".")[0];
		expect(
			await verifyDownloadToken(`${forgedPayload}.${signature}`, SECRET, NOW),
		).toEqual({ valid: false, reason: DOWNLOAD_TOKEN_REJECTION.SIGNATURE });
		expect(
			await verifyDownloadToken(issued.token, "other-secret", NOW),
		).toEqual({
			valid: false,
			reason: DOWNLOAD_TOKEN_REJECTION.SIGNATURE,
		});
		expect(await verifyDownloadToken(`${payload}`, SECRET, NOW)).toEqual({
			valid: false,
			reason: DOWNLOAD_TOKEN_REJECTION.MALFORMED,
		});
		expect(await verifyDownloadToken("a.b.c", SECRET, NOW)).toEqual({
			valid: false,
			reason: DOWNLOAD_TOKEN_REJECTION.MALFORMED,
		});
	});

	it("refuses to sign or verify without a secret and rejects unsafe keys", async (): Promise<void> => {
		await expect(createDownloadToken(GRANT, "", NOW)).rejects.toThrow();
		expect(await verifyDownloadToken("x.y", "", NOW)).toEqual({
			valid: false,
			reason: DOWNLOAD_TOKEN_REJECTION.NOT_CONFIGURED,
		});
		await expect(
			createDownloadToken({ ...GRANT, objectKey: "../secret" }, SECRET, NOW),
		).rejects.toThrow();
	});
});
