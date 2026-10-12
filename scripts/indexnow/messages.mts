export const INDEXNOW_USAGE: readonly string[] = [
	"Usage: npm run indexnow -- [options]",
	"",
	"Reads the sitemap and submits every weaveward.com URL in it to IndexNow",
	"(Bing, Yandex, Seznam, Naver, Yep, the Internet Archive and Amazon).",
	"Plan only by default: nothing is sent until you pass --apply.",
	"",
	"Options:",
	"  --apply             send the submission to https://api.indexnow.org/indexnow",
	"  --base-url <url>    read the sitemap from another origin (default https://weaveward.com)",
	"  --help              show this help",
];

export const INDEXNOW_MESSAGE = {
	TITLE: "Weaveward IndexNow submission",
	MODE_PLAN:
		"Plan only: nothing is sent. Re-run with --apply to submit these URLs.",
	MODE_APPLY: "Apply mode: URLs are submitted to IndexNow.",
	SECTION_SITEMAP: "Sitemap",
	SECTION_SUBMISSION: "Submission",
	SITEMAP_READ: (url: string, count: number): string =>
		`Read ${count} URLs from ${url}`,
	SITEMAP_FAILED: (url: string, reason: string): string =>
		`Could not read ${url}: ${reason}`,
	SITEMAP_EMPTY: "The sitemap lists no URLs on weaveward.com.",
	SKIPPED_HOSTS: (count: number, host: string): string =>
		`Skipped ${count} URLs that are not on ${host}`,
	KEY: (host: string, key: string, location: string): string =>
		`Host ${host}, key ${key}, served at ${location}`,
	BATCH_PLAN: (index: number, count: number): string =>
		`Batch ${index}: ${count} URLs would be submitted`,
	BATCH_SAMPLE: (url: string): string => `for example ${url}`,
	BATCH_RESULT: (index: number, status: number, meaning: string): string =>
		`Batch ${index}: HTTP ${status}, ${meaning}`,
	BATCH_FAILED: (index: number, reason: string): string =>
		`Batch ${index} could not be sent: ${reason}`,
	STATUS_200: "OK: the URLs were submitted",
	STATUS_202:
		"Accepted: the URLs were received and the key is still being validated",
	STATUS_400: "Bad request: the submission format is invalid",
	STATUS_403: "Forbidden: the key file is missing or does not match the key",
	STATUS_422:
		"Unprocessable: a URL is not on the host, or the key does not match the protocol",
	STATUS_429: "Too many requests: wait before submitting again",
	STATUS_OTHER: "unexpected response from IndexNow",
} as const;
