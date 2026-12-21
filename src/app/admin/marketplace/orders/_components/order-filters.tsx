import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useId } from "react";
import { ORDER_STATUSES, type TOrderStatus } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { FilterForm } from "../../_components/filter-form";
import { orderStatusLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { ORDER_PARAM, type TOrderFilterValues } from "../_utils/order-filters";

type TOrderFiltersProps = {
	values: TOrderFilterValues;
	rangeValid: boolean;
};

const M = MARKETPLACE_MESSAGE.ADMIN_ORDERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const DATE_INPUT = "date";
const SEARCH_INPUT = "search";

export const OrderFilters: FC<TOrderFiltersProps> = (props): ReactElement => {
	const id = useId();
	const errorId = `${id}-range`;
	const hintId = `${id}-hint`;
	const describedBy = props.rangeValid ? hintId : `${hintId} ${errorId}`;
	return (
		<FilterForm
			action={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.ORDERS)}
			label={M.FILTER_LABEL}
		>
			<label className={styles.field} htmlFor={`${id}-search`}>
				<span>{M.SEARCH_LABEL}</span>
				<input
					id={`${id}-search`}
					className={styles.input}
					type={SEARCH_INPUT}
					name={ORDER_PARAM.SEARCH}
					defaultValue={props.values.search}
					placeholder={M.SEARCH_PLACEHOLDER}
				/>
			</label>
			<label className={styles.field} htmlFor={`${id}-status`}>
				<span>{M.STATUS_LABEL}</span>
				<select
					id={`${id}-status`}
					className={styles.select}
					name={ORDER_PARAM.STATUS}
					defaultValue={props.values.status}
				>
					<option value="">{SHELL.ALL}</option>
					{A.map(
						ORDER_STATUSES,
						(status: TOrderStatus): ReactElement => (
							<option key={status} value={status}>
								{orderStatusLabel(status)}
							</option>
						),
					)}
				</select>
			</label>
			<label className={styles.field} htmlFor={`${id}-from`}>
				<span>{M.FROM_LABEL}</span>
				<input
					id={`${id}-from`}
					className={styles.input}
					type={DATE_INPUT}
					name={ORDER_PARAM.FROM}
					defaultValue={props.values.from}
					aria-invalid={!props.rangeValid}
					aria-describedby={describedBy}
				/>
			</label>
			<label className={styles.field} htmlFor={`${id}-to`}>
				<span>{M.TO_LABEL}</span>
				<input
					id={`${id}-to`}
					className={styles.input}
					type={DATE_INPUT}
					name={ORDER_PARAM.TO}
					defaultValue={props.values.to}
					aria-invalid={!props.rangeValid}
					aria-describedby={describedBy}
				/>
			</label>
			<p id={hintId} className={styles.hint}>
				{M.DATE_HINT}
			</p>
			{props.rangeValid ? null : (
				<p id={errorId} className={styles.fieldError}>
					{MARKETPLACE_MESSAGE.ADMIN_ERROR.DATE_RANGE_INVALID}
				</p>
			)}
		</FilterForm>
	);
};
