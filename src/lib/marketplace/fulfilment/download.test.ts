import { describe, expect, it } from "vitest";
import { MARKETPLACE_TOKEN_LIFETIME_MS } from "../constants";
import { createDownloadToken } from "../download-token";
import { updateProduct } from "../repository/products";
import { TEST_NOW } from "../test-database";
import {
	DOWNLOAD_REJECTION,
	resolveDownload,
	type TDownloadResult,
} from "./download";
import { grantedDesignScenario, type TGrantedScenario } from "./test-scenarios";
import { TEST_SETTINGS } from "./test-support";

const REPLACED_KEY = "designs/atlas-v2.fig";
const TAMPER_SUFFIX = "x";

const tokenFor = async (scenario: TGrantedScenario): Promise<string> =>
	(
		await createDownloadToken(
			{
				entitlementId: scenario.entitlement.id,
				objectKey: scenario.product.designObjectKey ?? "",
			},
			TEST_SETTINGS.downloadSecret,
			TEST_NOW,
		)
	).token;

describe("signed downloads", (): void => {
	it("serves the current file for a valid token", async (): Promise<void> => {
		const scenario = await grantedDesignScenario();
		const result = await resolveDownload(
			scenario.db,
			scenario.storage,
			TEST_SETTINGS.downloadSecret,
			await tokenFor(scenario),
			TEST_NOW + 1,
		);
		expect(result.served).toBe(true);
		if (result.served) {
			expect(result.filename).toBe("atlas-design.fig");
			const bytes = await new Response(result.file.body).arrayBuffer();
			expect(bytes.byteLength).toBe(1000);
		}
	});

	it("rejects expired, tampered and replaced-file tokens", async (): Promise<void> => {
		const scenario = await grantedDesignScenario();
		const token = await tokenFor(scenario);
		const resolve = (value: string, now: number): Promise<TDownloadResult> =>
			resolveDownload(
				scenario.db,
				scenario.storage,
				TEST_SETTINGS.downloadSecret,
				value,
				now,
			);
		expect(
			await resolve(
				token,
				TEST_NOW + MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD + 1,
			),
		).toEqual({ served: false, rejection: DOWNLOAD_REJECTION.EXPIRED });
		expect(await resolve(`${token}${TAMPER_SUFFIX}`, TEST_NOW)).toEqual({
			served: false,
			rejection: DOWNLOAD_REJECTION.INVALID,
		});
		await updateProduct(
			scenario.db,
			scenario.product.id,
			{ designObjectKey: REPLACED_KEY },
			TEST_NOW,
		);
		expect(await resolve(token, TEST_NOW)).toEqual({
			served: false,
			rejection: DOWNLOAD_REJECTION.UNAVAILABLE,
		});
	});
});
