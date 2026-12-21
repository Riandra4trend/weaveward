import {
	marketplaceNoticePath,
	marketplaceTokenPath,
	MARKETPLACE_ACCOUNT_NOTICE,
} from "@/shared/marketplace-account-routes";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { EMAIL_TEMPLATE, type TEmailTemplate } from "../constants";
import { sendMarketplaceEmail } from "../email/send";
import {
	resetPasswordEmail,
	verifyEmailMessage,
	welcomeEmail,
} from "../email/templates/account";
import type { TEmailContent, TEmailOutcome } from "../email/types";
import type { TMarketplaceCustomerSummary } from "../schema/account";
import type { TAuthDeps } from "./deps";

const KEY_SEPARATOR = "-";

const sendAccountEmail = (
	deps: TAuthDeps,
	customer: TMarketplaceCustomerSummary,
	content: TEmailContent,
	template: TEmailTemplate,
	idempotencyKey: string,
	now: number,
): Promise<TEmailOutcome> =>
	sendMarketplaceEmail(
		deps.db,
		{
			...content,
			to: customer.email,
			template,
			idempotencyKey: `${customer.id}${KEY_SEPARATOR}${template}${KEY_SEPARATOR}${idempotencyKey}`,
			customerId: customer.id,
		},
		now,
		deps.mailer,
	);

export const sendVerificationEmail = (
	deps: TAuthDeps,
	customer: TMarketplaceCustomerSummary,
	token: string,
	now: number,
): Promise<TEmailOutcome> =>
	sendAccountEmail(
		deps,
		customer,
		verifyEmailMessage({
			name: customer.name,
			actionUrl: `${deps.siteOrigin}${marketplaceTokenPath(MARKETPLACE_PATH.ACCOUNT_VERIFY, token)}`,
		}),
		EMAIL_TEMPLATE.VERIFY_EMAIL,
		String(now),
		now,
	);

export const sendPasswordResetEmail = (
	deps: TAuthDeps,
	customer: TMarketplaceCustomerSummary,
	token: string,
	now: number,
): Promise<TEmailOutcome> =>
	sendAccountEmail(
		deps,
		customer,
		resetPasswordEmail({
			name: customer.name,
			actionUrl: `${deps.siteOrigin}${marketplaceTokenPath(MARKETPLACE_PATH.ACCOUNT_RESET, token)}`,
		}),
		EMAIL_TEMPLATE.RESET_PASSWORD,
		String(now),
		now,
	);

export const sendWelcomeEmail = (
	deps: TAuthDeps,
	customer: TMarketplaceCustomerSummary,
	now: number,
): Promise<TEmailOutcome> =>
	sendAccountEmail(
		deps,
		customer,
		welcomeEmail({
			name: customer.name,
			actionUrl: `${deps.siteOrigin}${marketplaceNoticePath(MARKETPLACE_PATH.ACCOUNT, MARKETPLACE_ACCOUNT_NOTICE.VERIFIED)}`,
		}),
		EMAIL_TEMPLATE.WELCOME,
		EMAIL_TEMPLATE.WELCOME,
		now,
	);
