import { A, S } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { ROUTE } from "@/shared/routes";
import { cleanAttribution } from "./attribution";
import {
	assertLeadConfiguration,
	missingLeadSettings,
	type TLeadConfigurationOptions,
} from "./configuration";
import { LEAD_SETTING } from "./environment";
import { ELeadConfigurationInvalid } from "./errors";
import { allowedLeadOrigin } from "./origin";
import { leadSchema } from "./schema";
import { VALID_LEAD } from "./test-support";

const INVALID_CHANGES: readonly Record<string, unknown>[] = [
	{ consent: false },
	{ consent: "true" },
	{ email: "invalid" },
	{ whatsapp: "not a phone" },
	{ whatsapp: "+62" },
	{ service: "unrecognised" },
	{ message: "short" },
	{ name: " " },
	{ message: S.repeat("a", 5001) },
];

const SITE_ORIGIN = "https://weaveward.example";
const LEADS_URL = `${SITE_ORIGIN}${ROUTE.API_LEADS}`;
const SALT = "private-test-salt";
const PRODUCTION: TLeadConfigurationOptions = {
	production: true,
	trustedProxy: true,
	turnstileSiteKey: "",
};

describe("lead validation", (): void => {
	it("rejects missing consent, invalid contact details and services", (): void => {
		expect(leadSchema.safeParse(VALID_LEAD).success).toBe(true);
		A.forEach(INVALID_CHANGES, (change): void => {
			expect(leadSchema.safeParse({ ...VALID_LEAD, ...change }).success).toBe(
				false,
			);
		});
	});

	it("attribution drops cross-origin source URLs and unrecognised UTM fields", (): void => {
		const lead = leadSchema.parse({
			...VALID_LEAD,
			source: "https://attacker.example/private",
			utm: { utm_source: "search", password: "discard" },
		});
		expect(cleanAttribution(lead, SITE_ORIGIN)).toStrictEqual({
			source: ROUTE.CONTACT,
			utm: { utm_source: "search" },
		});
		lead.source = "/services/web-apps?private=discard";
		expect(cleanAttribution(lead, SITE_ORIGIN).source).toBe(
			"/services/web-apps",
		);
	});

	it("origin validation allows preserved preview host and configured proxy domain, rejects foreign origins", (): void => {
		expect(
			allowedLeadOrigin(
				"http://127.0.0.1:8788",
				"https://127.0.0.1:8788/api/leads",
				"127.0.0.1:8788",
			),
		).toBe(true);
		expect(
			allowedLeadOrigin(
				SITE_ORIGIN,
				"http://internal:3000/api/leads",
				"internal:3000",
				SITE_ORIGIN,
			),
		).toBe(true);
		expect(
			allowedLeadOrigin(
				"https://attacker.example",
				LEADS_URL,
				"weaveward.example",
			),
		).toBe(false);
		expect(
			allowedLeadOrigin(
				"https://weaveward.example:8443",
				LEADS_URL,
				"weaveward.example",
			),
		).toBe(false);
		expect(allowedLeadOrigin("null", LEADS_URL, "weaveward.example")).toBe(
			false,
		);
		expect(allowedLeadOrigin(null, LEADS_URL, "weaveward.example")).toBe(false);
		expect(
			allowedLeadOrigin(`${SITE_ORIGIN}/path`, LEADS_URL, "weaveward.example"),
		).toBe(false);
	});
});

describe("lead configuration", (): void => {
	it("production storage and Turnstile configuration fail closed", (): void => {
		expect((): void => assertLeadConfiguration(false, {}, PRODUCTION)).toThrow(
			ELeadConfigurationInvalid,
		);
		expect((): void =>
			assertLeadConfiguration(
				false,
				{ LEAD_IP_SALT: SALT },
				{ ...PRODUCTION, trustedProxy: false },
			),
		).toThrow(ELeadConfigurationInvalid);
		expect((): void =>
			assertLeadConfiguration(false, { LEAD_IP_SALT: SALT }, PRODUCTION),
		).not.toThrow();
		expect((): void =>
			assertLeadConfiguration(true, { LEAD_IP_SALT: SALT }, PRODUCTION),
		).toThrow(ELeadConfigurationInvalid);
		expect((): void =>
			assertLeadConfiguration(
				false,
				{ LEAD_IP_SALT: SALT, TURNSTILE_SECRET_KEY: "secret" },
				PRODUCTION,
			),
		).toThrow(ELeadConfigurationInvalid);
		expect((): void =>
			assertLeadConfiguration(
				false,
				{ LEAD_IP_SALT: SALT },
				{ ...PRODUCTION, turnstileSiteKey: "public" },
			),
		).toThrow(ELeadConfigurationInvalid);
		expect((): void =>
			assertLeadConfiguration(
				false,
				{ LEAD_IP_SALT: SALT, TURNSTILE_SECRET_KEY: "secret" },
				{ ...PRODUCTION, turnstileSiteKey: "public" },
			),
		).not.toThrow();
	});

	it("names the missing settings without their values", (): void => {
		expect(missingLeadSettings(true, {}, PRODUCTION)).toStrictEqual([
			LEAD_SETTING.LEADS_DB,
			LEAD_SETTING.LEAD_IP_SALT,
		]);
		expect(
			missingLeadSettings(
				false,
				{ LEAD_IP_SALT: SALT, TURNSTILE_SECRET_KEY: "secret" },
				PRODUCTION,
			),
		).toStrictEqual([LEAD_SETTING.TURNSTILE_SITE_KEY]);
		expect((): void => assertLeadConfiguration(false, {}, PRODUCTION)).toThrow(
			LEAD_SETTING.LEAD_IP_SALT,
		);
	});
});
