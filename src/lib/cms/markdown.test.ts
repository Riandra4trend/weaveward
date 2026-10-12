import { A } from "@mobily/ts-belt";
import { expect, test } from "vitest";
import { HTTP_STATUS } from "@/shared/http";
import { ECmsError } from "./error";
import { cmsMarkdownUrls, validateCmsMarkdown } from "./markdown";
import { cmsPublicationDate } from "./publication-date";
import { safeCmsUrl } from "./safe-url";
import { thrownBy } from "./test-support";

const LATE_UTC_INSTANT = "2026-10-11T20:00:00.000Z";
const JAKARTA_DAY = "2026-10-12";
const FENCED_ACTIVE_CODE =
	"Metadata: ordinary prose.\n\n```js\nconst example = 'javascript:alert(1)';\n<script>alert(1)</script>\n```";
const ACTIVE_CONTENT = [
	"[Danger](javascript:alert(1))",
	"<script>alert(1)</script>",
	'<a href="javascript:alert(1)">Danger</a>',
	"![danger](data:image/png;base64,abc)",
];
const REMOTE_IMAGES = [
	"![Photo](https://images.example/photo.png)",
	"![Photo][Remote]\n\n[remote]: https://images.example/photo.png",
	"![Remote][]\n\n[remote]: https://images.example/photo.png",
	"![Remote]\n\n[remote]: https://images.example/photo.png",
];
const SAFE_MARKDOWN = [
	"[Official source](https://example.com/docs)\n\n[Reference source][Docs]\n\n[docs]: https://example.com/guide",
	"![Local cover](/brand/social.png)\n\n![Local upload][image]\n\n[image]: /api/cms-media/12345678-1234-4123-8123-123456789012",
	"```markdown\n![Example](https://images.example/photo.png)\n![Example][image]\n[image]: https://images.example/photo.png\n```",
];
const UNUSED_MEDIA =
	"[unused]: /api/cms-media/12345678-1234-4123-8123-123456789012\n\n```markdown\n![Example](/api/cms-media/12345678-1234-4123-8123-123456789012)\n```";
const REFERENCED_IMAGE =
	"![Image][photo]\n\n[photo]: /brand/social.png\n\n[docs]: https://example.com/unused";
const LOCAL_IMAGE = "/brand/social.png";
const OFFICIAL_DOCUMENT =
	"https://peraturan.bpk.go.id/Home/Download/224884/UU%20Nomor%2027%20Tahun%202022.pdf";
const UNSAFE_URLS = [
	"https://example.com/line%0Abreak",
	"https://exam%20ple.com/file.pdf",
	"javascript%3Aalert(1)",
	"javascript:alert(1)",
	"/files/%2e%2e/private",
	"/files/../private",
	"//outside.example/image.png",
	"https://example.com/raw space.pdf",
	"https://example.com/%5cprivate",
];
const UPLOAD_HINT = /Upload the image/;

const isExternalImageError = (error: unknown): boolean =>
	error instanceof ECmsError &&
	error.status === HTTP_STATUS.BAD_REQUEST &&
	UPLOAD_HINT.test(error.message);

test("stored links reject active content while educational fenced code remains valid", (): void => {
	expect(cmsPublicationDate(LATE_UTC_INSTANT)).toBe(JAKARTA_DAY);
	expect((): void => validateCmsMarkdown(FENCED_ACTIVE_CODE)).not.toThrow();
	A.forEach(ACTIVE_CONTENT, (markdown): void => {
		expect((): void => validateCmsMarkdown(markdown)).toThrow(ECmsError);
	});
});

test("Markdown images require local paths in inline and reference forms; links and code remain useful", (): void => {
	A.forEach(REMOTE_IMAGES, (markdown): void => {
		expect(thrownBy((): void => validateCmsMarkdown(markdown))).toSatisfy(
			isExternalImageError,
		);
	});
	A.forEach(SAFE_MARKDOWN, (markdown): void => {
		expect((): void => validateCmsMarkdown(markdown)).not.toThrow();
	});
	expect(cmsMarkdownUrls(UNUSED_MEDIA)).toStrictEqual([]);
	expect(cmsMarkdownUrls(REFERENCED_IMAGE)).toStrictEqual([LOCAL_IMAGE]);
});

test("encoded spaces in HTTPS document paths remain valid without permitting URL injection", (): void => {
	expect(safeCmsUrl(OFFICIAL_DOCUMENT)).toBe(true);
	expect((): void =>
		validateCmsMarkdown(`[Official law document](${OFFICIAL_DOCUMENT})`),
	).not.toThrow();
	A.forEach(UNSAFE_URLS, (unsafe): void => {
		expect(safeCmsUrl(unsafe), unsafe).toBe(false);
	});
	expect(safeCmsUrl(OFFICIAL_DOCUMENT, true)).toBe(false);
});
