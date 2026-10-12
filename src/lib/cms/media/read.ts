import "server-only";
import { A } from "@mobily/ts-belt";
import { HTTP_HEADER } from "@/shared/http";
import { cmsMediaUrl } from "../api-route";
import { listPublishedCmsArticles } from "../articles";
import {
	CMS_HEADER,
	CMS_PRIVATE_HEADERS,
	CMS_PUBLIC_MEDIA_HEADERS,
} from "../http";
import { validMediaId } from "../ids";
import { cmsMarkdownUrls } from "../markdown";
import { cmsStore } from "../store";
import type { TCmsArticle, TCmsMedia } from "../types";

const INLINE = "inline";

const usesMedia = (article: TCmsArticle, url: string): boolean =>
	article.thumbnail === url ||
	A.includes(cmsMarkdownUrls(article.bodyMarkdown), url);

const isPublishedMedia = async (url: string): Promise<boolean> =>
	A.some(await listPublishedCmsArticles(), (article): boolean =>
		usesMedia(article, url),
	);

export const getCmsMedia = async (
	id: string,
	authenticated: boolean,
): Promise<TCmsMedia | null> => {
	if (!validMediaId(id)) {
		return null;
	}
	if (!authenticated && !(await isPublishedMedia(cmsMediaUrl(id)))) {
		return null;
	}
	return cmsStore().getMedia(id);
};

export const cmsMediaResponse = (
	media: TCmsMedia,
	authenticated: boolean,
): Response =>
	new Response(media.bytes.slice().buffer as ArrayBuffer, {
		headers: {
			...(authenticated ? CMS_PRIVATE_HEADERS : CMS_PUBLIC_MEDIA_HEADERS),
			[HTTP_HEADER.CONTENT_TYPE]: media.mimeType,
			[HTTP_HEADER.CONTENT_LENGTH]: String(media.bytes.length),
			[CMS_HEADER.CONTENT_DISPOSITION]: INLINE,
		},
	});
