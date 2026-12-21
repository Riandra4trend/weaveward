export const MARKETPLACE_ACCOUNT_SETTINGS_MESSAGE = {
	PROFILE_EYEBROW: "Profile",
	PROFILE_TITLE: "Your profile",
	PROFILE_DESCRIPTION:
		"Your name appears on receipts and in emails we send you.",
	PROFILE_DETAILS: "Personal details",
	PROFILE_DETAILS_DESCRIPTION: "Keep your name up to date for invoices.",
	PROFILE_SAVE: "Save changes",
	PROFILE_SAVING: "Saving",
	PROFILE_EMAIL_HINT:
		"Your email is your sign in and where we send receipts. Contact us to change it.",
	PROFILE_MEMBER_SINCE: "Member since",
	PROFILE_EMAIL_STATUS: "Email status",
	PROFILE_EMAIL_VERIFIED: "Confirmed",
	PROFILE_EMAIL_UNVERIFIED: "Not confirmed yet",
	SETTINGS_EYEBROW: "Settings",
	SETTINGS_TITLE: "Account settings",
	SETTINGS_DESCRIPTION: "Security, email preferences and your account data.",
	PASSWORD_TITLE: "Change password",
	PASSWORD_DESCRIPTION:
		"Changing your password signs you out on every other device.",
	PASSWORD_SUBMIT: "Update password",
	PASSWORD_PENDING: "Updating",
	EMAILS_TITLE: "Email preferences",
	EMAILS_DESCRIPTION:
		"Order, receipt and security emails are always sent because they are part of your purchase.",
	EMAILS_PRODUCT_UPDATES: "Product update emails",
	EMAILS_PRODUCT_UPDATES_HINT: "Hear about new releases of products you own.",
	DELETE_TITLE: "Delete account",
	DELETE_DESCRIPTION:
		"We remove your profile, sign in and preferences. Orders, receipts and license records are kept for accounting.",
	DELETE_DOWNLOADS_NOTE:
		"Download any files you still need first: after removal you can no longer download them from this account.",
	DELETE_PASSWORD_HINT: "Enter your password to confirm it is you.",
	DELETE_REASON: "Reason (optional)",
	DELETE_REASON_HINT: "Anything we could do better helps us.",
	DELETE_SUBMIT: "Request account deletion",
	DELETE_PENDING: "Sending request",
	DELETE_REQUESTED_BODY: (date: string): string =>
		`You asked us to delete this account on ${date}. We will confirm by email once it is removed. Orders and receipts are kept for accounting.`,
} as const;
