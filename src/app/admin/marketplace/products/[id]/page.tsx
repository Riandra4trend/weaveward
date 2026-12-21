import Link from "next/link";
import type { FC, ReactElement } from "react";
import { listCategories } from "@/lib/marketplace";
import { getAdminProduct } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { PageHeader } from "../../_components/page-header";
import { orNotFound } from "../../_utils/or-not-found";
import { requireAdminPage } from "../../_utils/require-admin";
import styles from "../../marketplace-admin.module.css";
import { ProductEditor } from "../_components/product-editor";
import { publishGuardView } from "../_utils/publish-guard-view";

type TProductEditorPageProps = {
	params: Promise<{ id: string }>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

const ProductEditorPage: FC<TProductEditorPageProps> = async (
	props,
): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const id = (await props.params).id;
	const detail = await orNotFound(getAdminProduct(db, id));
	const categories = await listCategories(db);
	return (
		<>
			<PageHeader
				eyebrow={M.EDITOR_EYEBROW}
				title={detail.product.name}
				description={M.EDITOR_DESCRIPTION}
				actions={
					<Link
						className={styles.buttonSecondary}
						href={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}
					>
						{M.ALL_PRODUCTS}
					</Link>
				}
			/>
			<ProductEditor
				key={detail.product.id}
				product={detail.product}
				prices={detail.prices}
				releases={detail.releases}
				categories={categories}
				guard={publishGuardView(detail)}
			/>
		</>
	);
};

export default ProductEditorPage;
