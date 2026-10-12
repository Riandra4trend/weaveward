export const BOOTSTRAP_USAGE: readonly string[] = [
	"Usage: node --import tsx scripts/cloudflare/bootstrap.mts [options]",
	"",
	"Prepares the Cloudflare account for the weaveward Worker after npx wrangler login:",
	"the D1 database, its remote migrations and the Worker secrets. Nothing changes until --apply.",
	"",
	"Options:",
	"  --apply              create the database, apply migrations and upload missing secrets",
	"  --overwrite-secrets  also replace secrets that already exist (CMS credentials after a rotation)",
	"  --help               show this help",
];

export const BOOTSTRAP_MESSAGE = {
	TITLE: "Weaveward Cloudflare bootstrap (D1, migrations, Worker secrets)",
	MODE_PLAN:
		"Dry run: nothing is changed. Re-run with --apply to make the planned changes.",
	MODE_APPLY:
		"Apply mode: Wrangler creates resources and uploads secrets. Secret values are never printed.",
	SUMMARY: (
		planned: number,
		done: number,
		warnings: number,
		failed: number,
	): string =>
		`Summary: ${planned} planned, ${done} changed, ${warnings} warnings, ${failed} failed.`,
	SECTION_AUTH: "Cloudflare login (wrangler)",
	NOT_LOGGED_IN:
		"Wrangler is not logged in. Run npx wrangler login, choose Sign in with Google as riandradiva18@gmail.com in the browser that opens, then re-run this script.",
	API_TOKEN_SET:
		"CLOUDFLARE_API_TOKEN is set in this shell, so Wrangler uses that token instead of your wrangler login. Close this shell or run Remove-Item Env:CLOUDFLARE_API_TOKEN unless the token also has Workers and D1 permissions.",
	SIGNED_IN: (email: string, method: string): string =>
		`Signed in as ${email} (${method})`,
	ACCOUNT: (name: string, id: string): string =>
		`Using account ${name} (${id})`,
	NO_ACCOUNTS: "This login cannot use any Cloudflare account.",
	MANY_ACCOUNTS:
		"This login can use several accounts. Set CLOUDFLARE_ACCOUNT_ID to the account that owns weaveward.com and re-run. Accounts:",
	ACCOUNT_LINE: (id: string, name: string): string => `${id}  ${name}`,
	ACCOUNT_NOT_FOUND: (id: string): string =>
		`CLOUDFLARE_ACCOUNT_ID ${id} is not one of the accounts this login can use.`,
	UNKNOWN: "unknown",
	SECTION_SOURCES: "Secret sources (.env.local and this shell)",
	SOURCES_OK: (names: string): string =>
		`Ready to upload when needed: ${names}`,
	SOURCES_STOP:
		"Stopping before any change: fix the problems above, then re-run.",
	SECTION_D1: "D1 database weaveward-leads (binding LEADS_DB)",
	D1_LIST_FAILED: (reason: string): string =>
		`Could not list D1 databases: ${reason}`,
	D1_EXISTS: (id: string): string =>
		`D1 database weaveward-leads exists (${id})`,
	D1_CREATE:
		"Create D1 database weaveward-leads with location hint apac (Asia Pacific)",
	D1_CREATE_FAILED: (reason: string): string =>
		`Creating the D1 database failed: ${reason}`,
	D1_ID_MISSING:
		"Created the database but could not read its ID back. Run npx wrangler d1 list, then re-run this script.",
	CONFIG_OK: "wrangler.jsonc already points LEADS_DB at this database",
	CONFIG_WRITE: (id: string): string =>
		`Write database_id ${id} into wrangler.jsonc`,
	CONFIG_WRITE_NEW: "Write the new database ID into wrangler.jsonc",
	CONFIG_UNREADABLE:
		"Could not find the LEADS_DB database_id in wrangler.jsonc.",
	CONFIG_MISMATCH: (configured: string, remote: string): string =>
		`wrangler.jsonc names database ${configured}, but weaveward-leads is ${remote}. Correct wrangler.jsonc by hand before migrating; nothing was changed.`,
	SECTION_MIGRATIONS: "D1 migrations (remote)",
	MIGRATIONS_PLAN:
		"Apply the pending migrations in migrations/ to the remote database",
	MIGRATIONS_LIST: "Pending remote migrations, as Wrangler reports them:",
	MIGRATIONS_LIST_FAILED: (reason: string): string =>
		`Could not list remote migrations: ${reason}`,
	MIGRATIONS_DONE:
		"Remote migrations are up to date (Wrangler lists any it applied above)",
	MIGRATIONS_FAILED: (reason: string): string =>
		`Applying the remote migrations failed: ${reason}`,
	MIGRATIONS_BLOCKED:
		"Skipped: the database is not ready in wrangler.jsonc (see the D1 section)",
	SECTION_SECRETS: "Worker secrets (names only; values are never printed)",
	SECRETS_UNLISTED: (reason: string): string =>
		`Could not list the existing secrets (${reason}); every secret is treated as missing`,
	WORKER_MISSING:
		"The weaveward Worker does not exist yet. The first secret upload makes Wrangler create an empty placeholder Worker, which the first deploy replaces.",
	SECRET_UPLOAD: (name: string, origin: string): string =>
		`Upload ${name} (${origin})`,
	SECRET_REPLACE: (name: string, origin: string): string =>
		`Replace ${name} (${origin})`,
	SECRET_KEEP: (name: string): string =>
		`${name} is already set; kept (pass --overwrite-secrets to replace it from its source)`,
	SECRET_KEEP_GENERATED: (name: string): string =>
		`${name} is already set; kept (set ${name} in this shell to replace it)`,
	SECRET_FAILED: (name: string, reason: string): string =>
		`Uploading ${name} failed: ${reason}`,
	SECTION_NEXT: "Next steps",
	NEXT_BUILD:
		"Build with NEXT_PUBLIC_SITE_URL=https://weaveward.com (or unset): npm run build:cloudflare",
	NEXT_DEPLOY:
		"Deploy from an interactive terminal: npm run deploy:cloudflare (docs/operations/deployment.md, step 5)",
	NEXT_BUNDLE:
		"OpenNext copies .env.local into the Worker bundle as fallback values; Worker secrets win at runtime (docs/operations/credentials.md)",
} as const;
