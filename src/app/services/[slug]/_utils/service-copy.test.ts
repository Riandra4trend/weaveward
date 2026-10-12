import { describe, expect, it } from "vitest";
import { SERVICE_BY_SLUG } from "@/content/services";
import { SERVICE_SLUG } from "@/content/types";
import { serviceContactHref, serviceCtaDescription } from "./service-copy";

describe("service copy", (): void => {
	it("prefills the contact form with the service", (): void => {
		expect(serviceContactHref(SERVICE_BY_SLUG[SERVICE_SLUG.WEB_APPS])).toBe(
			"/contact?service=web-apps",
		);
	});

	it("names the service mid-sentence without lowercasing acronyms", (): void => {
		expect(serviceCtaDescription(SERVICE_BY_SLUG[SERVICE_SLUG.WEB_APPS])).toBe(
			"Tell us where web apps could help your business. We will start with your needs and work from there.",
		);
		expect(
			serviceCtaDescription(SERVICE_BY_SLUG[SERVICE_SLUG.AI_SOLUTIONS]),
		).toBe(
			"Tell us where AI solutions could help your business. We will start with your needs and work from there.",
		);
	});
});
