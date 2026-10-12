import { expect, test } from "vitest";
import { GET as mediaRoute } from "@/app/api/cms-media/[id]/route";
import { HTTP_HEADER, HTTP_STATUS } from "@/shared/http";
import { CMS_API_ROUTE } from "./api-route";
import { loginCms } from "./auth/login";
import { CMS_ARTICLE_STATUS, CMS_MEDIA_MIME } from "./constants";
import { CMS_HEADER } from "./http";
import { uploadCmsMedia } from "./media/upload";
import { saveCmsArticle } from "./save-article";
import { createLocalCmsStore } from "./store";
import {
	cmsRequest,
	isCmsError,
	pngFile,
	segment,
	TEST_ARTICLE,
	TEST_METHOD,
	TEST_PASSWORD,
	testContext,
	uploadRequest,
	withCmsFixture,
} from "./test-support";
import type { TCmsUpload } from "./types";

const THUMBNAIL_ALT = "A tiny test image";
const FAKE_PNG_BODY = "<svg><script>bad()</script></svg>";
const FAKE_PNG_NAME = "fake.png";
const NOSNIFF = "nosniff";
const NO_STORE = "no-store";

const anonymousStatus = async (upload: TCmsUpload): Promise<number> =>
	(await mediaRoute(cmsRequest(upload.url), segment(upload.id))).status;

test("uploads have validated image signatures, unpublished media stays private", (): Promise<void> =>
	withCmsFixture(async (directory): Promise<void> => {
		const context = testContext();
		const signed = await loginCms(
			cmsRequest(CMS_API_ROUTE.LOGIN, TEST_METHOD.POST),
			TEST_PASSWORD,
			context,
		);
		const upload = await uploadCmsMedia(uploadRequest(pngFile()), context);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.NOT_FOUND);
		const privateMedia = await mediaRoute(
			cmsRequest(upload.url, TEST_METHOD.GET, undefined, signed.token),
			segment(upload.id),
		);
		expect(privateMedia.status).toBe(HTTP_STATUS.OK);
		expect(privateMedia.headers.get(HTTP_HEADER.CACHE_CONTROL)).toMatch(
			/private, no-store/,
		);
		expect(privateMedia.headers.get(HTTP_HEADER.ROBOTS_TAG)).toMatch(/noindex/);
		const store = createLocalCmsStore(directory);
		const draft = await saveCmsArticle(
			{ ...TEST_ARTICLE, thumbnail: upload.url, thumbnailAlt: THUMBNAIL_ALT },
			undefined,
			context,
			store,
		);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.NOT_FOUND);
		const published = await saveCmsArticle(
			{ ...draft, status: CMS_ARTICLE_STATUS.PUBLISHED },
			draft.id,
			context,
			store,
		);
		const publicMedia = await mediaRoute(
			cmsRequest(upload.url),
			segment(upload.id),
		);
		expect(publicMedia.status).toBe(HTTP_STATUS.OK);
		expect(publicMedia.headers.get(HTTP_HEADER.CONTENT_TYPE)).toBe(
			CMS_MEDIA_MIME.PNG,
		);
		expect(publicMedia.headers.get(CMS_HEADER.CONTENT_TYPE_OPTIONS)).toBe(
			NOSNIFF,
		);
		expect(publicMedia.headers.get(HTTP_HEADER.ROBOTS_TAG)).toBe(null);
		expect(publicMedia.headers.get(HTTP_HEADER.CACHE_CONTROL)).toBe(NO_STORE);
		await saveCmsArticle(
			{ ...published, status: CMS_ARTICLE_STATUS.DRAFT },
			published.id,
			context,
			store,
		);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.NOT_FOUND);
		const fake = new File([FAKE_PNG_BODY], FAKE_PNG_NAME, {
			type: CMS_MEDIA_MIME.PNG,
		});
		await expect(
			uploadCmsMedia(uploadRequest(fake), context),
		).rejects.toSatisfy(isCmsError(HTTP_STATUS.BAD_REQUEST));
	}));

test("unused definitions and fenced examples do not publish private media; actual references do", (): Promise<void> =>
	withCmsFixture(async (directory): Promise<void> => {
		const context = testContext();
		const upload = await uploadCmsMedia(uploadRequest(pngFile()), context);
		const store = createLocalCmsStore(directory);
		const fenced = `${TEST_ARTICLE.bodyMarkdown}\n\n[unused]: ${upload.url}\n\n\`\`\`markdown\n![Example](${upload.url})\n\`\`\``;
		const saved = await saveCmsArticle(
			{
				...TEST_ARTICLE,
				status: CMS_ARTICLE_STATUS.PUBLISHED,
				bodyMarkdown: fenced,
			},
			undefined,
			context,
			store,
		);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.NOT_FOUND);
		const referencedBody = `${TEST_ARTICLE.bodyMarkdown}\n\n![Published image][photo]\n\n[photo]: ${upload.url}`;
		const referenced = await saveCmsArticle(
			{ ...saved, bodyMarkdown: referencedBody },
			saved.id,
			context,
			store,
		);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.OK);
		await saveCmsArticle(
			{ ...referenced, status: CMS_ARTICLE_STATUS.DRAFT },
			referenced.id,
			context,
			store,
		);
		expect(await anonymousStatus(upload)).toBe(HTTP_STATUS.NOT_FOUND);
	}));
