const TEMPLATE_PREVIEW_HOST = "templates.weaveward.com";
export const TEMPLATE_PREVIEWS_LIVE = "true";

/** Hides template live demos until the templates host is deployed. */
export const visibleLiveDemoUrl = (
	url: string | null,
	previewsLive: boolean,
): string | null =>
	url !== null &&
	!previewsLive &&
	URL.canParse(url) &&
	new URL(url).hostname === TEMPLATE_PREVIEW_HOST
		? null
		: url;
