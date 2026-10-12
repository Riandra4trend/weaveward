import { absoluteUrl } from "@/content/site";
import { A } from "@mobily/ts-belt";
import {
	SCHEMA_FRAGMENT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "./constants";
import { schemaId } from "./ids";
import { pageJsonLd } from "./web-page";

export type TListEntry = {
	path: string;
	name: string;
};

export type TCollectionPageInput = {
	path: string;
	name: string;
	description: string;
	entries: readonly TListEntry[];
};

const FIRST_POSITION = 1;

export const itemListNode = (
	path: string,
	entries: readonly TListEntry[],
): TSchemaNode => ({
	"@type": SCHEMA_TYPE.ITEM_LIST,
	"@id": schemaId(path, SCHEMA_FRAGMENT.ITEM_LIST),
	numberOfItems: A.length(entries),
	itemListElement: A.mapWithIndex(
		entries,
		(index: number, entry: TListEntry): TSchemaNode => ({
			"@type": SCHEMA_TYPE.LIST_ITEM,
			position: index + FIRST_POSITION,
			url: absoluteUrl(entry.path),
			name: entry.name,
		}),
	),
});

export const collectionPageJsonLd = (
	input: TCollectionPageInput,
): TSchemaNode =>
	pageJsonLd({
		type: SCHEMA_TYPE.COLLECTION_PAGE,
		path: input.path,
		name: input.name,
		description: input.description,
		breadcrumb: true,
		...(A.isNotEmpty(input.entries)
			? { mainEntity: itemListNode(input.path, input.entries) }
			: {}),
	});
