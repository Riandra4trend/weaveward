import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { listCategoriesWithCounts } from "@/lib/marketplace";
import { PRODUCT_STATUSES } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PageHeader } from "../_components/page-header";
import { requireAdminPage } from "../_utils/require-admin";
import styles from "../marketplace-admin.module.css";
import { CategoryCreateForm } from "./_components/category-create-form";
import { CategoryList } from "./_components/category-list";

const COMMERCE = MARKETPLACE_MESSAGE.ADMIN_COMMERCE;
const C = COMMERCE.CATEGORIES;

export const metadata: Metadata = { title: C.TITLE };

const CategoriesPage: FC = async (): Promise<ReactElement> => {
	const db = await requireAdminPage();
	const categories = await listCategoriesWithCounts(db, PRODUCT_STATUSES);
	return (
		<>
			<PageHeader
				eyebrow={COMMERCE.PAGE_TITLE}
				title={C.TITLE}
				description={C.DESCRIPTION}
			/>
			<div className={styles.split}>
				<CategoryList categories={categories} />
				<CategoryCreateForm />
			</div>
		</>
	);
};

export default CategoriesPage;
