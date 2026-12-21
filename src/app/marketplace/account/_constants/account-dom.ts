export const ACCOUNT_DOM_ID = {
	VERIFY_TITLE: "account-verify-title",
	MORE_DRAWER: "account-more-drawer",
	MORE_DRAWER_TITLE: "account-more-drawer-title",
	DESIGN_SECTION: "account-design-files",
	SOURCE_SECTION: "account-source-code",
	RECENT_ORDERS: "account-recent-orders",
	READY_DOWNLOADS: "account-ready-downloads",
	PASSWORD_SECTION: "account-password-section",
	EMAILS_SECTION: "account-emails-section",
	DELETE_SECTION: "account-delete-section",
	PROFILE_SECTION: "account-profile-section",
} as const;

export const ACCOUNT_FIELD_ID = {
	NAME: "account-name",
	EMAIL: "account-email",
	PASSWORD: "account-password",
	NEW_PASSWORD: "account-new-password",
	CURRENT_PASSWORD: "account-current-password",
	CONSENT: "account-consent",
	REASON: "account-reason",
	DELETE_PASSWORD: "account-delete-password",
	PRODUCT_UPDATES: "account-product-updates",
} as const;

export const ACCOUNT_FIELD = {
	NAME: "name",
	EMAIL: "email",
	PASSWORD: "password",
	CONSENT: "consent",
	CURRENT_PASSWORD: "currentPassword",
	NEW_PASSWORD: "newPassword",
	REASON: "reason",
	TOKEN: "token",
} as const;

export type TAccountField = (typeof ACCOUNT_FIELD)[keyof typeof ACCOUNT_FIELD];

export const INPUT_TYPE = {
	TEXT: "text",
	EMAIL: "email",
	PASSWORD: "password",
} as const;

export type TInputType = (typeof INPUT_TYPE)[keyof typeof INPUT_TYPE];

export const AUTOCOMPLETE = {
	NAME: "name",
	EMAIL: "email",
	CURRENT_PASSWORD: "current-password",
	NEW_PASSWORD: "new-password",
	OFF: "off",
} as const;

export type TAutocomplete = (typeof AUTOCOMPLETE)[keyof typeof AUTOCOMPLETE];

export const DESCRIPTION_SUFFIX = {
	HINT: "hint",
	ERROR: "error",
} as const;

export const ACCOUNT_TONE = {
	POSITIVE: "positive",
	NEUTRAL: "neutral",
	WARNING: "warning",
	NEGATIVE: "negative",
} as const;

export type TAccountTone = (typeof ACCOUNT_TONE)[keyof typeof ACCOUNT_TONE];
