import { absoluteUrl } from "@/content/site";
import {
	SCHEMA_CONTEXT,
	SCHEMA_TYPE,
	type TSchemaNode,
} from "@/lib/seo/schema/constants";
import { breadcrumbId } from "@/lib/seo/schema/ids";
import { APP_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { JsonLd } from "./json-ld";

export type TBreadcrumbItem = {
	label: string;
	href?: string;
};

export type TBreadcrumbsProps = {
	items: readonly TBreadcrumbItem[];
	path?: string;
};

const FIRST_POSITION = 1;

export const breadcrumbTrail = (
	items: readonly TBreadcrumbItem[],
): readonly TBreadcrumbItem[] => [
	{ label: APP_MESSAGE.BREADCRUMB_HOME, href: ROUTE.HOME },
	...A.filter(
		items,
		(item: TBreadcrumbItem): boolean => item.href !== ROUTE.HOME,
	),
];

const crumbTarget = (item: TBreadcrumbItem, path?: string): TSchemaNode => {
	const target = item.href ?? path;
	return target ? { item: absoluteUrl(target) } : {};
};

export const breadcrumbJsonLd = (
	trail: readonly TBreadcrumbItem[],
	path?: string,
): TSchemaNode => ({
	"@context": SCHEMA_CONTEXT,
	"@type": SCHEMA_TYPE.BREADCRUMB_LIST,
	...(path ? { "@id": breadcrumbId(path) } : {}),
	itemListElement: A.mapWithIndex(
		trail,
		(index: number, item: TBreadcrumbItem): TSchemaNode => ({
			"@type": SCHEMA_TYPE.LIST_ITEM,
			position: index + FIRST_POSITION,
			name: item.label,
			...crumbTarget(item, path),
		}),
	),
});

export const Breadcrumbs: FC<TBreadcrumbsProps> = (props): ReactElement => {
	const trail = breadcrumbTrail(props.items);
	return (
		<>
			<nav className="breadcrumbs" aria-label={APP_MESSAGE.BREADCRUMB_LABEL}>
				<ol>
					{A.mapWithIndex(
						trail,
						(index: number, item: TBreadcrumbItem): ReactElement => (
							<li key={`${item.label}-${index}`}>
								{item.href ? (
									<Link href={item.href}>{item.label}</Link>
								) : (
									<span aria-current="page">{item.label}</span>
								)}
							</li>
						),
					)}
				</ol>
			</nav>
			<JsonLd data={breadcrumbJsonLd(trail, props.path)} />
		</>
	);
};
