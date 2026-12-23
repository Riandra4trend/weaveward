import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceSiteOrigin } from "../site-url";
import { verifyEmailMessage } from "../templates/account";
import { EMAIL_LOGO } from "./theme";

const COPY = MARKETPLACE_MESSAGE.EMAIL;
const ACTION_URL = "https://weaveward.test/verify?token=abc";

describe("marketplace email layout", (): void => {
	it("brands every email with the hosted logo, footer links and the reason it was sent", (): void => {
		const origin = marketplaceSiteOrigin();
		const email = verifyEmailMessage({ name: "Ayu", actionUrl: ACTION_URL });
		expect(email.html).toMatch(/^<!DOCTYPE html><html lang="en"/);
		expect(email.html).toContain('role="presentation"');
		expect(email.html).toContain(
			`<img src="${origin}${EMAIL_LOGO.PATH}" width="${EMAIL_LOGO.WIDTH}" height="${EMAIL_LOGO.HEIGHT}" alt="${COPY.BRAND}"`,
		);
		expect(email.html).toContain('<meta name="color-scheme" content="light">');
		expect(email.html).toContain("v:roundrect");
		expect(email.html).toContain(`href="${origin}/marketplace/licenses"`);
		expect(email.html).toContain(`href="${origin}/privacy"`);
		expect(email.html).toContain("mailto:support@weaveward.com");
		expect(email.html).toContain(COPY.REASON_ACCOUNT_CREATED);
		expect(email.text).toContain(
			`${COPY.FOOTER_LINK_ACCOUNT}: ${origin}/marketplace/account`,
		);
		expect(email.text).toContain(COPY.REASON_ACCOUNT_CREATED);
	});

	it("ships the security note and the raw link with auth emails", (): void => {
		const email = verifyEmailMessage({ name: "Ayu", actionUrl: ACTION_URL });
		expect(email.html).toContain(COPY.SECURITY_TITLE);
		expect(email.html).toContain(COPY.VERIFY_SECURITY[0]);
		expect(email.html).toContain(COPY.LINK_FALLBACK);
		expect(email.text).toContain(`${COPY.VERIFY_ACTION}: ${ACTION_URL}`);
		expect(email.text).toContain(`- ${COPY.VERIFY_SECURITY[1]}`);
	});

	it("serves the logo from the site's public folder", (): void => {
		expect(existsSync(join(process.cwd(), "public", EMAIL_LOGO.PATH))).toBe(
			true,
		);
	});
});
