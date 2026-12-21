"use client";

import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceCategoryCount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../../_components/empty-state";
import styles from "../../marketplace-admin.module.css";
import { useCategoryEditing } from "../_hooks/use-category-editing";
import { CategoryCard } from "./category-card";
import { CategoryRow } from "./category-row";

type TCategoryListProps = {
	categories: TMarketplaceCategoryCount[];
};

type TColumn = {
	label: string;
	numeric: boolean;
};

const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

const COLUMNS: readonly TColumn[] = [
	{ label: C.COLUMN_NAME, numeric: false },
	{ label: C.COLUMN_SLUG, numeric: false },
	{ label: C.COLUMN_DESCRIPTION, numeric: false },
	{ label: C.COLUMN_SORT, numeric: true },
	{ label: C.COLUMN_PRODUCTS, numeric: true },
	{ label: C.COLUMN_ACTIONS, numeric: false },
];

export const CategoryList: FC<TCategoryListProps> = (props): ReactElement => {
	const titleId = useId();
	const editing = useCategoryEditing();
	return (
		<section className={styles.stack} aria-labelledby={titleId}>
			<h2 id={titleId} className={styles.panelTitle}>
				{C.LIST_TITLE}
			</h2>
			{editing.notice ? (
				<p className={styles.success} role="status">
					{editing.notice}
				</p>
			) : null}
			{A.isEmpty(props.categories) ? (
				<div className={styles.panel}>
					<EmptyState title={C.EMPTY_TITLE} description={C.EMPTY_DESCRIPTION} />
				</div>
			) : (
				<>
					<div className={`${styles.tableWrap} ${styles.responsive}`}>
						<table className={styles.table}>
							<caption className={styles.srOnly}>{C.TABLE_CAPTION}</caption>
							<thead>
								<tr>
									{A.map(
										COLUMNS,
										(column: TColumn): ReactElement => (
											<th
												key={column.label}
												scope="col"
												className={column.numeric ? styles.numeric : undefined}
											>
												{column.label}
											</th>
										),
									)}
								</tr>
							</thead>
							<tbody>
								{A.map(
									props.categories,
									(category: TMarketplaceCategoryCount): ReactElement => (
										<CategoryRow
											key={category.slug}
											category={category}
											editing={editing}
											columns={A.length(COLUMNS)}
										/>
									),
								)}
							</tbody>
						</table>
					</div>
					<ul className={styles.cards}>
						{A.map(
							props.categories,
							(category: TMarketplaceCategoryCount): ReactElement => (
								<CategoryCard
									key={category.slug}
									category={category}
									editing={editing}
								/>
							),
						)}
					</ul>
				</>
			)}
		</section>
	);
};
