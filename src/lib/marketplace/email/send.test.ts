import { describe, expect, it } from "vitest";
import { EMAIL_STATUS, EMAIL_TEMPLATE } from "../constants";
import { listEmailLog } from "../repository/email-log";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import { resendMailer } from "./resend";
import { sendMarketplaceEmail } from "./send";
import { productUpdateEmail } from "./templates/notice";
import {
	EMAIL_SKIP_REASON,
	type TEmailOutcome,
	type TMarketplaceEmail,
	type TMarketplaceMailer,
} from "./types";

const email = (): TMarketplaceEmail => ({
	...productUpdateEmail({
		name: "<b>Ayu</b>",
		productName: "Atlas <script>",
		version: "1.1.0",
		notes: "Faster checkout\nNew pages",
		actionUrl: "https://weaveward.test/marketplace/account/updates",
	}),
	to: "ayu@example.com",
	template: EMAIL_TEMPLATE.PRODUCT_UPDATE,
	idempotencyKey: "release-1-ayu",
	attachments: [{ filename: "a.fig", content: "AAAA" }],
	attachmentBytes: 3,
});

const throwingMailer: TMarketplaceMailer = {
	send: (): Promise<never> => Promise.reject(new TypeError("offline")),
};

describe("marketplace email sending", (): void => {
	it("records a skipped attempt when email is not configured", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const outcome = await sendMarketplaceEmail(
			db,
			email(),
			TEST_NOW,
			resendMailer(null),
		);
		expect(outcome).toEqual({
			status: EMAIL_STATUS.SKIPPED,
			providerId: null,
			error: EMAIL_SKIP_REASON.NOT_CONFIGURED,
		});
		const log = await listEmailLog(db, {});
		expect(log.items[0]).toMatchObject({
			status: EMAIL_STATUS.SKIPPED,
			attachmentCount: 0,
			attachmentBytes: 0,
		});
	});

	it("never throws and records failures", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const outcome = await sendMarketplaceEmail(
			db,
			email(),
			TEST_NOW,
			throwingMailer,
		);
		expect(outcome.status).toBe(EMAIL_STATUS.FAILED);
		expect((await listEmailLog(db, {})).items[0]?.status).toBe(
			EMAIL_STATUS.FAILED,
		);
	});

	it("logs attachments only for sent emails", async (): Promise<void> => {
		const db = await openMarketplaceTestDatabase();
		const mailer: TMarketplaceMailer = {
			send: async (): Promise<TEmailOutcome> => ({
				status: EMAIL_STATUS.SENT,
				providerId: "re_1",
				error: null,
			}),
		};
		await sendMarketplaceEmail(db, email(), TEST_NOW, mailer);
		expect((await listEmailLog(db, {})).items[0]).toMatchObject({
			attachmentCount: 1,
			attachmentBytes: 3,
			providerId: "re_1",
		});
	});

	it("escapes user content and ships a plain text part", (): void => {
		const content = email();
		expect(content.html).not.toContain("<script>");
		expect(content.html).toContain("Atlas &lt;script&gt;");
		expect(content.html).toContain("Hi &lt;b&gt;Ayu&lt;/b&gt;,");
		expect(content.text).toContain("Faster checkout");
		expect(content.text).toContain(
			"https://weaveward.test/marketplace/account/updates",
		);
	});
});
