import { describe, expect, it } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import {
	ENTITLEMENT_STATUS,
	MARKETPLACE_TOKEN_LIFETIME_MS,
} from "../constants";
import { createDownloadToken } from "../download-token";
import { revokeEntitlement } from "../repository/entitlements";
import { TEST_NOW } from "../test-database";
import { customerEntitlementAccess, ENTITLEMENT_ACCESS } from "./access";
import {
	DOWNLOAD_REJECTION,
	issueCustomerDownload,
	resolveDownload,
} from "./download";
import { grantedDesignScenario } from "./test-scenarios";
import { TEST_SETTINGS } from "./test-support";

const REVOKE_REASON = "refund";

describe("purchase access control", (): void => {
	it("decides ownership and grant state", async (): Promise<void> => {
		const { entitlement, ownerId, otherId } = await grantedDesignScenario();
		expect(customerEntitlementAccess(entitlement, ownerId)).toBe(
			ENTITLEMENT_ACCESS.ALLOWED,
		);
		expect(customerEntitlementAccess(entitlement, otherId)).toBe(
			ENTITLEMENT_ACCESS.NOT_OWNER,
		);
		expect(
			customerEntitlementAccess(
				{ ...entitlement, status: ENTITLEMENT_STATUS.REVOKED },
				ownerId,
			),
		).toBe(ENTITLEMENT_ACCESS.NOT_GRANTED);
	});

	it("never issues links for another customer's purchase", async (): Promise<void> => {
		const { db, entitlement, otherId, ownerId } = await grantedDesignScenario();
		await expect(
			issueCustomerDownload(
				db,
				TEST_SETTINGS,
				otherId,
				entitlement.id,
				TEST_NOW,
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.NOT_FOUND });
		const link = await issueCustomerDownload(
			db,
			TEST_SETTINGS,
			ownerId,
			entitlement.id,
			TEST_NOW,
		);
		expect(link.url).toContain(
			`${TEST_SETTINGS.siteOrigin}/api/marketplace/downloads/`,
		);
		expect(link.expiresAt).toBe(
			TEST_NOW + MARKETPLACE_TOKEN_LIFETIME_MS.DOWNLOAD,
		);
	});

	it("blocks revoked purchases at issue and download time", async (): Promise<void> => {
		const { db, storage, entitlement, ownerId, product } =
			await grantedDesignScenario();
		const token = await createDownloadToken(
			{
				entitlementId: entitlement.id,
				objectKey: product.designObjectKey ?? "",
			},
			TEST_SETTINGS.downloadSecret,
			TEST_NOW,
		);
		await revokeEntitlement(db, entitlement.id, REVOKE_REASON, TEST_NOW);
		await expect(
			issueCustomerDownload(
				db,
				TEST_SETTINGS,
				ownerId,
				entitlement.id,
				TEST_NOW,
			),
		).rejects.toMatchObject({ status: HTTP_STATUS.FORBIDDEN });
		expect(
			await resolveDownload(
				db,
				storage,
				TEST_SETTINGS.downloadSecret,
				token.token,
				TEST_NOW,
			),
		).toEqual({ served: false, rejection: DOWNLOAD_REJECTION.UNAVAILABLE });
	});
});
