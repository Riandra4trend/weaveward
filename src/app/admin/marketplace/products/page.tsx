import { A, D } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import {
	listCategories,
	type TMarketplaceProductListing,
} from "@/lib/marketplace";
import { listAdminProducts } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplaceNewProductPath,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { EmptyState } from "../_components/empty-state";
import { PageHeader } from "../_components/page-header";
import { Pager } from "../_components/pager";
import { requireAdminPage } from "../_utils/require-admin";
import { firstParams, type TPageSearchParams } from "../_utils/search-params";
import styles from "../marketplace-admin.module.css";
import { ProductFilters } from "./_components/product-filters";
import { ProductTile } from "./_components/product-tile";
import { categoryNames, hasProductFilters } from "./_utils/product-list";
import local from "./products.module.css";

type TProductsPageProps = {
	searchParams: TPageSearchParams;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

const ProductsPage: FC<TProductsPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const params = firstParams(await props.searchParams);
	const [result, categories] = await Promise.all([
		listAdminProducts(db, params),
		listCategories(db),
	]);
	const names = categoryNames(categories);
	const filtered = hasProductFilters(params);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.PAGE_TITLE}
				description={M.PAGE_DESCRIPTION}
				actions={
					<Link
						className={styles.button}
						href={adminMarketplaceNewProductPath()}
					>
						{M.NEW_PRODUCT}
					</Link>
				}
			/>
			<ProductFilters params={params} categories={categories} />
			{A.isEmpty(result.items) ? (
				<div className={styles.panel}>
					<EmptyState
						title={filtered ? M.EMPTY_FILTERED_TITLE : M.EMPTY_TITLE}
						description={
							filtered ? M.EMPTY_FILTERED_DESCRIPTION : M.EMPTY_DESCRIPTION
						}
					/>
				</div>
			) : (
				<ul className={local.tiles} aria-label={M.LIST_LABEL}>
					{A.map(
						result.items,
						(product: TMarketplaceProductListing): ReactElement => (
							<ProductTile
								key={product.id}
								product={product}
								categoryName={
									D.get(names, product.categorySlug) ?? product.categorySlug
								}
							/>
						),
					)}
				</ul>
			)}
			{result.total > 0 ? (
				<Pager
					basePath={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}
					params={params}
					page={result.page}
					pageSize={result.pageSize}
					total={result.total}
				/>
			) : null}
		</>
	);
};

export default ProductsPage;
