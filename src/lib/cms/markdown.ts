import { A, S } from "@mobily/ts-belt";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { CMS_MESSAGE } from "@/messages";
import { cmsInvalid } from "./error";
import { safeCmsUrl } from "./safe-url";

type TMarkdownNode = {
	type: string;
	value?: string;
	url?: string;
	identifier?: string;
	children?: TMarkdownNode[];
};

type TUrlResolver = (node: TMarkdownNode) => string | undefined;

type TParsedMarkdown = {
	tree: TMarkdownNode;
	urlOf: TUrlResolver;
};

type TDefinition = readonly [string, string];

const NODE = {
	DEFINITION: "definition",
	HTML: "html",
	IMAGE: "image",
	IMAGE_REFERENCE: "imageReference",
	LINK: "link",
	LINK_REFERENCE: "linkReference",
} as const;

const REFERENCE_NODES: readonly string[] = [
	NODE.IMAGE_REFERENCE,
	NODE.LINK_REFERENCE,
];
const URL_NODES: readonly string[] = [
	NODE.LINK,
	NODE.IMAGE,
	NODE.LINK_REFERENCE,
	NODE.IMAGE_REFERENCE,
];
const IMAGE_NODES: readonly string[] = [NODE.IMAGE, NODE.IMAGE_REFERENCE];
const DIRECT_URL_NODES: readonly string[] = [
	NODE.LINK,
	NODE.IMAGE,
	NODE.DEFINITION,
];
const ACTIVE_TAG = /<\s*(script|iframe|object|embed|form|svg|math|style)\b/i;
const EVENT_HANDLER = /<[a-z][^>]*\bon\w+\s*=/i;
const URL_ATTRIBUTE =
	/\b(?:href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
const WHITESPACE_RUN = /\s+/g;
const SPACE = " ";
const ROOT = "/";

const normalizeIdentifier = (value: string): string =>
	S.toLowerCase(S.replaceByRe(S.trim(value), WHITESPACE_RUN, SPACE));

const childrenOf = (node: TMarkdownNode): readonly TMarkdownNode[] =>
	node.children ?? [];

const definitionsOf = (node: TMarkdownNode): readonly TDefinition[] => {
	const own: readonly TDefinition[] =
		node.type === NODE.DEFINITION && node.identifier && node.url
			? [[normalizeIdentifier(node.identifier), node.url]]
			: [];
	return [...own, ...A.flat(A.map(childrenOf(node), definitionsOf))];
};

const parseCmsMarkdown = (markdown: string): TParsedMarkdown => {
	const tree = unified()
		.use(remarkParse)
		.use(remarkGfm)
		.parse(markdown) as TMarkdownNode;
	const definitions = new Map(A.reverse(definitionsOf(tree)));
	const urlOf = (node: TMarkdownNode): string | undefined =>
		A.includes(REFERENCE_NODES, node.type) && node.identifier
			? definitions.get(normalizeIdentifier(node.identifier))
			: node.url;
	return { tree, urlOf };
};

const urlsOf = (
	node: TMarkdownNode,
	urlOf: TUrlResolver,
): readonly string[] => {
	const target = urlOf(node);
	const own = A.includes(URL_NODES, node.type) && target ? [target] : [];
	return [
		...own,
		...A.flat(
			A.map(childrenOf(node), (child): readonly string[] =>
				urlsOf(child, urlOf),
			),
		),
	];
};

export const cmsMarkdownUrls = (markdown: string): string[] => {
	const parsed = parseCmsMarkdown(markdown);
	return [...urlsOf(parsed.tree, parsed.urlOf)];
};

const attributeUrl = (attribute: RegExpMatchArray): string =>
	attribute[1] ?? attribute[2] ?? attribute[3] ?? "";

const assertSafeHtml = (node: TMarkdownNode): void => {
	if (node.type !== NODE.HTML || !node.value) {
		return;
	}
	if (ACTIVE_TAG.test(node.value) || EVENT_HANDLER.test(node.value)) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.ACTIVE_HTML, {
			bodyMarkdown: CMS_MESSAGE.ERROR.ACTIVE_HTML_FIELD,
		});
	}
	const attributes = [...node.value.matchAll(URL_ATTRIBUTE)];
	if (
		A.some(
			attributes,
			(attribute): boolean => !safeCmsUrl(attributeUrl(attribute)),
		)
	) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.UNSAFE_URL, {
			bodyMarkdown: CMS_MESSAGE.ERROR.UNSAFE_HTML_URL_FIELD,
		});
	}
};

const assertLocalImage = (node: TMarkdownNode, urlOf: TUrlResolver): void => {
	const imageUrl = A.includes(IMAGE_NODES, node.type) ? urlOf(node) : undefined;
	if (
		imageUrl &&
		(!S.startsWith(imageUrl, ROOT) || !safeCmsUrl(imageUrl, true))
	) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.EXTERNAL_IMAGE, {
			bodyMarkdown: CMS_MESSAGE.ERROR.EXTERNAL_IMAGE_FIELD,
		});
	}
};

const assertSafeLink = (node: TMarkdownNode): void => {
	if (
		A.includes(DIRECT_URL_NODES, node.type) &&
		node.url &&
		!safeCmsUrl(node.url)
	) {
		throw cmsInvalid(CMS_MESSAGE.ERROR.UNSAFE_URL, {
			bodyMarkdown: CMS_MESSAGE.ERROR.UNSAFE_LINK_FIELD,
		});
	}
};

const assertNode = (node: TMarkdownNode, urlOf: TUrlResolver): void => {
	assertSafeHtml(node);
	assertLocalImage(node, urlOf);
	assertSafeLink(node);
	A.forEach(childrenOf(node), (child): void => assertNode(child, urlOf));
};

export const validateCmsMarkdown = (markdown: string): void => {
	const parsed = parseCmsMarkdown(markdown);
	assertNode(parsed.tree, parsed.urlOf);
};
