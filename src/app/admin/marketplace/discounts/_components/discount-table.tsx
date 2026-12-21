import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TMarketplaceDiscount } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../../_components/empty-state";
import styles from "../../marketplace-admin.module.css";
import { discountState } from "../_utils/discount-view";
import { DiscountCard } from "./discount-card";
import { DiscountRow } from "./discount-row";

type TDiscountTableProps = {
	discounts: TMarketplaceDiscount[];
	now: number;
};

type TColumn = {
	label: string;
	numeric: boolean;
};

const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

const COLUMNS: readonly TColumn[] = [
	{ label: DM.COLUMN_CODE, numeric: false },
	{ label: DM.COLUMN_DESCRIPTION, numeric: false },
	{ label: DM.COLUMN_KIND, numeric: false },
	{ label: DM.COLUMN_VALUE, numeric: true },
	{ label: DM.COLUMN_MIN_SUBTOTAL, numeric: true },
	{ label: DM.COLUMN_REDEMPTIONS, numeric: true },
	{ label: DM.COLUMN_STARTS, numeric: false },
	{ label: DM.COLUMN_ENDS, numeric: false },
	{ label: DM.COLUMN_STATE, numeric: false },
	{ label: DM.COLUMN_ACTIONS, numeric: false },
];

export const DiscountTable: FC<TDiscountTableProps> = (props): ReactElement =>
	A.isEmpty(props.discounts) ? (
		<div className={styles.panel}>
			<EmptyState title={DM.EMPTY_TITLE} description={DM.EMPTY_DESCRIPTION} />
		</div>
	) : (
		<>
			<div className={`${styles.tableWrap} ${styles.responsive}`}>
				<table className={styles.table}>
					<caption className={styles.srOnly}>{DM.TABLE_CAPTION}</caption>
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
							props.discounts,
							(discount: TMarketplaceDiscount): ReactElement => (
								<DiscountRow
									key={discount.id}
									discount={discount}
									state={discountState(discount, props.now)}
								/>
							),
						)}
					</tbody>
				</table>
			</div>
			<ul className={styles.cards}>
				{A.map(
					props.discounts,
					(discount: TMarketplaceDiscount): ReactElement => (
						<DiscountCard
							key={discount.id}
							discount={discount}
							state={discountState(discount, props.now)}
						/>
					),
				)}
			</ul>
		</>
	);
