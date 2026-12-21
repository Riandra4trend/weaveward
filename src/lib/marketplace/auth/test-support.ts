import { A } from "@mobily/ts-belt";
import type { TMarketplaceDatabase } from "../database/types";
import type { TMarketplaceEmail } from "../email/types";
import {
	recordingMailer,
	type TRecordingMailer,
} from "../fulfilment/test-support";
import { openMarketplaceTestDatabase, TEST_NOW } from "../test-database";
import type { TAuthDeps } from "./deps";
import { registerCustomer } from "./register";

export type TAuthScenario = {
	db: TMarketplaceDatabase;
	mailer: TRecordingMailer;
	deps: TAuthDeps;
};

export const TEST_CUSTOMER = {
	NAME: "Ayu",
	EMAIL: "ayu@example.com",
	PASSWORD: "correct horse 42",
	ADDRESS: "192.0.2.10",
} as const;

const TOKEN_PATTERN = /token=([\w-]+)/;
const SITE_ORIGIN = "https://weaveward.test";

export const authScenario = async (): Promise<TAuthScenario> => {
	const db = await openMarketplaceTestDatabase();
	const mailer = recordingMailer();
	return { db, mailer, deps: { db, mailer, siteOrigin: SITE_ORIGIN } };
};

export const lastEmailToken = (
	sent: readonly TMarketplaceEmail[],
	template: string,
): string => {
	const email = A.find(
		A.reverse(sent),
		(value: TMarketplaceEmail): boolean => value.template === template,
	);
	return TOKEN_PATTERN.exec(email?.text ?? "")?.[1] ?? "";
};

export const registerTestCustomer = (
	deps: TAuthDeps,
	now: number = TEST_NOW,
): Promise<void> =>
	registerCustomer(
		deps,
		{
			name: TEST_CUSTOMER.NAME,
			email: TEST_CUSTOMER.EMAIL,
			password: TEST_CUSTOMER.PASSWORD,
			consent: true,
		},
		TEST_CUSTOMER.ADDRESS,
		now,
	);
