import { WORK_MESSAGE } from "@/messages";
import { A, O, S } from "@mobily/ts-belt";
import type { Element, ElementContent, Root, RootContent } from "hast";
import { match } from "ts-pattern";
import type { Plugin, Transformer } from "unified";
import {
	EXTERNAL_LINK,
	HTML_TAG,
	HTTP_URL,
	IMAGE_ATTRIBUTE,
	MARKDOWN_CLASS,
	SIZE_IN_NAME,
	TABLE_REGION,
	THUMBNAIL_SIZE,
	THUMBNAIL_SOURCE,
} from "./constants";
import { element, isBlank, isElement, propertyText, textNode } from "./hast";
import type { TRenderOptions } from "./types";

type TSiteHost = string | null;

const SOURCE_PROPERTY = "src";

const TITLE_PROPERTY = "title";

const HREF_PROPERTY = "href";

const hostOf = (url: string): string | undefined =>
	O.toUndefined(O.fromExecution((): string => new URL(url).host));

const siteHostOf = (options: TRenderOptions | undefined): TSiteHost =>
	options?.siteUrl ? (hostOf(options.siteUrl) ?? null) : null;

const imageSize = (source: string): Element["properties"] => {
	const size = O.toUndefined(S.match(source, SIZE_IN_NAME));
	return {
		...(size ? { width: Number(size[1]), height: Number(size[2]) } : {}),
		...(!size && THUMBNAIL_SOURCE.test(source)
			? { width: THUMBNAIL_SIZE.WIDTH, height: THUMBNAIL_SIZE.HEIGHT }
			: {}),
	};
};

const lazyImage = (node: Element): Element => ({
	...node,
	properties: {
		...node.properties,
		loading: IMAGE_ATTRIBUTE.LOADING,
		decoding: IMAGE_ATTRIBUTE.DECODING,
		...imageSize(propertyText(node, SOURCE_PROPERTY)),
	},
});

const imageFigure = (node: Element): Element | undefined => {
	const meaningful = A.filter(
		node.children,
		(child: ElementContent): boolean => !isBlank(child),
	);
	const image = O.toUndefined(A.head(meaningful));
	if (A.length(meaningful) !== 1 || !isElement(image, HTML_TAG.IMG)) {
		return undefined;
	}
	const title = image.properties?.title
		? propertyText(image, TITLE_PROPERTY)
		: "";
	const caption = title
		? [element(HTML_TAG.FIGCAPTION, {}, [textNode(title)])]
		: [];
	return element(HTML_TAG.FIGURE, {}, [image, ...caption]);
};

const tableRegion = (node: Element): Element =>
	element(
		HTML_TAG.DIV,
		{
			className: [MARKDOWN_CLASS.TABLE_WRAP],
			tabIndex: TABLE_REGION.TAB_INDEX,
			role: TABLE_REGION.ROLE,
			ariaLabel: WORK_MESSAGE.MARKDOWN_TABLE_LABEL,
		},
		[node],
	);

const isExternal = (href: string, siteHost: TSiteHost): boolean => {
	const host = hostOf(href);
	return host === undefined || host !== siteHost;
};

const safeLink = (node: Element, siteHost: TSiteHost): Element => {
	const href = propertyText(node, HREF_PROPERTY);
	if (!HTTP_URL.test(href) || !isExternal(href, siteHost)) {
		return node;
	}
	return {
		...node,
		properties: {
			...node.properties,
			target: EXTERNAL_LINK.TARGET,
			rel: [...EXTERNAL_LINK.REL],
		},
	};
};

const enhanceChildren = (node: Element, siteHost: TSiteHost): Element => ({
	...node,
	children: [
		...A.map(
			node.children,
			(child: ElementContent): ElementContent => enhanceNode(child, siteHost),
		),
	],
});

const enhanceElement = (node: Element, siteHost: TSiteHost): Element =>
	match(node.tagName)
		.with(
			HTML_TAG.IMG,
			(): Element => enhanceChildren(lazyImage(node), siteHost),
		)
		.with(
			HTML_TAG.P,
			(): Element => enhanceChildren(imageFigure(node) ?? node, siteHost),
		)
		.with(HTML_TAG.TABLE, (): Element => tableRegion(node))
		.with(
			HTML_TAG.A,
			(): Element => enhanceChildren(safeLink(node, siteHost), siteHost),
		)
		.otherwise((): Element => enhanceChildren(node, siteHost));

const enhanceNode = (
	node: ElementContent,
	siteHost: TSiteHost,
): ElementContent => (isElement(node) ? enhanceElement(node, siteHost) : node);

const enhanceRootNode = (
	node: RootContent,
	siteHost: TSiteHost,
): RootContent => (isElement(node) ? enhanceElement(node, siteHost) : node);

export const rehypeEnhance: Plugin<[TRenderOptions?], Root> = (
	options?: TRenderOptions,
): Transformer<Root> => {
	const siteHost = siteHostOf(options);
	return (tree: Root): Root => ({
		...tree,
		children: [
			...A.map(
				tree.children,
				(node: RootContent): RootContent => enhanceRootNode(node, siteHost),
			),
		],
	});
};
