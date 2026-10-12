import { S } from "@mobily/ts-belt";
import type {
	Element,
	ElementContent,
	Properties,
	RootContent,
	Text,
} from "hast";
import { toString as hastToString } from "hast-util-to-string";

export const HAST_TYPE = {
	DOCTYPE: "doctype",
	ELEMENT: "element",
	TEXT: "text",
	ROOT: "root",
} as const;

export type THastNode = RootContent | ElementContent;

export const isElement = (
	node: THastNode | undefined,
	tag?: string,
): node is Element =>
	node !== undefined &&
	node.type === HAST_TYPE.ELEMENT &&
	(tag === undefined || node.tagName === tag);

export const isText = (node: THastNode | undefined): node is Text =>
	node !== undefined && node.type === HAST_TYPE.TEXT;

export const isBlank = (node: THastNode): boolean =>
	isText(node) && S.isEmpty(S.trim(node.value));

export const isElementContent = (node: RootContent): node is ElementContent =>
	node.type !== HAST_TYPE.DOCTYPE;

export const element = (
	tagName: string,
	properties: Properties,
	children: ElementContent[],
): Element => ({
	type: HAST_TYPE.ELEMENT,
	tagName,
	properties,
	children,
});

export const textNode = (value: string): Text => ({
	type: HAST_TYPE.TEXT,
	value,
});

export const plainText = (node: Element): string => S.trim(hastToString(node));

export const propertyText = (node: Element, name: string): string =>
	String(node.properties?.[name] ?? "");
