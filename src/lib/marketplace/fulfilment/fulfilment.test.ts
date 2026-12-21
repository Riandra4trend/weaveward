import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	DELIVERY_CHANNEL,
	DELIVERY_STATUS,
	EMAIL_TEMPLATE,
	ENTITLEMENT_STATUS,
	ORDER_STATUS,
	PURCHASE_OPTION,
} from "../constants";
import type { TMarketplaceEmail } from "../email/types";
import { listOrderDeliveries } from "../repository/deliveries";
import { listEmailLog } from "../repository/email-log";
import { listOrderEntitlements } from "../repository/entitlements";
import type {
	TMarketplaceDelivery,
	TMarketplaceEmailLog,
	TMarketplaceEntitlement,
} from "../schema/fulfilment";
import { TEST_NOW } from "../test-database";
import { handleStatusChange } from "./status-change";
import { paidOrderScenario, SMALL_FILES } from "./test-scenarios";
import { TEST_SETTINGS } from "./test-support";

const templates = (sent: readonly TMarketplaceEmail[]): string[] => [
	...A.map(sent, (email: TMarketplaceEmail): string => email.template),
];

const statuses = (deliveries: readonly TMarketplaceDelivery[]): string[] => [
	...A.map(deliveries, (value: TMarketplaceDelivery): string => value.status),
];

describe("paid order fulfilment", (): void => {
	it("grants entitlements and sends a receipt plus one bundle email with attachments", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			SMALL_FILES,
			PURCHASE_OPTION.BUNDLE,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		const entitlements = await listOrderEntitlements(db, order.id);
		expect(
			A.map(
				entitlements,
				(value: TMarketplaceEntitlement): string => value.status,
			),
		).toEqual([ENTITLEMENT_STATUS.GRANTED, ENTITLEMENT_STATUS.GRANTED]);
		expect(templates(mailer.sent)).toEqual([
			EMAIL_TEMPLATE.ORDER_RECEIPT,
			EMAIL_TEMPLATE.FILE_DELIVERY,
		]);
		const files = mailer.sent[1];
		expect(files?.attachments).toHaveLength(2);
		expect(files?.attachmentBytes).toBe(3000);
		expect(files?.html).toContain(
			`${TEST_SETTINGS.siteOrigin}/api/marketplace/downloads/`,
		);
		const log = await listEmailLog(db, { orderId: order.id });
		expect(
			A.map(
				log.items,
				(entry: TMarketplaceEmailLog): number => entry.attachmentCount,
			).toSorted(),
		).toEqual([0, 2]);
		const deliveries = await listOrderDeliveries(db, order.id);
		expect(statuses(deliveries)).toEqual(A.make(4, DELIVERY_STATUS.SENT));
	});

	it("is idempotent when the paid notification repeats", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			SMALL_FILES,
			PURCHASE_OPTION.BUNDLE,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		await handleStatusChange(
			deps,
			order.id,
			ORDER_STATUS.PENDING,
			TEST_NOW + 1,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PAID, TEST_NOW + 2);
		expect(mailer.sent).toHaveLength(2);
		expect(await listOrderEntitlements(db, order.id)).toHaveLength(2);
		expect(await listOrderDeliveries(db, order.id)).toHaveLength(4);
	});

	it("sends links only when the files exceed the attachment limit", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			{
				designBytes: 16 * 1024 * 1024,
				sourceBytes: null,
				uploadDesign: false,
				uploadSource: false,
			},
			PURCHASE_OPTION.DESIGN,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		const files = mailer.sent[1];
		expect(files?.template).toBe(EMAIL_TEMPLATE.FILE_DELIVERY);
		expect(files?.attachments).toEqual([]);
		expect(files?.html).toContain("/api/marketplace/downloads/");
		const log = await listEmailLog(db, { orderId: order.id });
		expect(
			A.every(
				log.items,
				(entry: TMarketplaceEmailLog): boolean => entry.attachmentCount === 0,
			),
		).toBe(true);
	});

	it("marks a missing file manual and emails the owner", async (): Promise<void> => {
		const { db, mailer, order, deps } = await paidOrderScenario(
			{ ...SMALL_FILES, sourceBytes: null, uploadSource: false },
			PURCHASE_OPTION.BUNDLE,
			true,
		);
		await handleStatusChange(deps, order.id, ORDER_STATUS.PENDING, TEST_NOW);
		const downloads = A.filter(
			await listOrderDeliveries(db, order.id),
			(value: TMarketplaceDelivery): boolean =>
				value.channel === DELIVERY_CHANNEL.DOWNLOAD,
		);
		expect(statuses(downloads).toSorted()).toEqual([
			DELIVERY_STATUS.MANUAL,
			DELIVERY_STATUS.SENT,
		]);
		const owner = A.find(
			mailer.sent,
			(email: TMarketplaceEmail): boolean =>
				email.template === EMAIL_TEMPLATE.OWNER_TASK,
		);
		expect(owner?.to).toBe(TEST_SETTINGS.notificationEmail);
		expect(templates(mailer.sent)).toContain(EMAIL_TEMPLATE.FILE_DELIVERY);
	});
});
