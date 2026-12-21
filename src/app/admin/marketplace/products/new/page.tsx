import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { listCategories } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PageHeader } from "../../_components/page-header";
import { requireAdminPage } from "../../_utils/require-admin";
import { NewProductForm } from "../_components/new-product-form";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

const NewProductPage: FC = async (): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const categories = await listCategories(db);
	return (
		<>
			<PageHeader
				eyebrow={M.EYEBROW}
				title={M.NEW_TITLE}
				description={M.NEW_DESCRIPTION}
			/>
			<NewProductForm
				categories={categories}
				defaultCategory={A.head(categories)?.slug ?? ""}
			/>
		</>
	);
};

export default NewProductPage;
