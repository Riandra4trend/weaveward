export const SOURCE_MESSAGE = {
	ORIGIN_ENVIRONMENT: "from this shell",
	ORIGIN_ENV_FILE: "from .env.local",
	ORIGIN_GENERATED: "new random 48-byte value",
	CMS_HASH_MISSING:
		"CMS_PASSWORD_HASH is missing. Run npm run cms:setup -- --generate (or npm run cms:setup to choose the password), then re-run.",
	CMS_HASH_INVALID:
		"CMS_PASSWORD_HASH is not a pbkdf2-sha256 hash. Delete the line from .env.local and run npm run cms:setup again.",
	CMS_SECRET_MISSING:
		"CMS_SESSION_SECRET is missing. Run npm run cms:setup -- --generate, then re-run.",
	CMS_SECRET_SHORT:
		"CMS_SESSION_SECRET is shorter than 32 characters. Delete the line from .env.local and run npm run cms:setup again.",
	SALT_GENERATED:
		"LEAD_IP_SALT for production is a fresh random value; the local .env.local salt is never reused",
	EMAIL_OFF:
		"Email delivery stays off: RESEND_API_KEY, LEAD_EMAIL_FROM and LEAD_NOTIFICATION_EMAIL are not set (docs/operations/email.md)",
	EMAIL_PARTIAL: (missing: string): string =>
		`Email secrets not uploaded: Resend needs all three values; missing: ${missing}`,
	TURNSTILE_OFF: "Turnstile stays off: TURNSTILE_SECRET_KEY is not set",
	TURNSTILE_SKIPPED:
		"TURNSTILE_SECRET_KEY not uploaded: NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set for the build, and a secret without the public key makes /api/leads answer 503",
	SITE_URL_WRONG: (value: string): string =>
		`NEXT_PUBLIC_SITE_URL is ${value}. A production build would put that host into canonical links, the sitemap, robots.txt and JSON-LD; set it to https://weaveward.com or remove it before npm run build:cloudflare.`,
} as const;
