import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useId } from "react";
import {
	CUSTOMER_STATUSES,
	type TCustomerStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { FilterForm } from "../../_components/filter-form";
import { customerStatusLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { CUSTOMER_PARAM } from "../_utils/customer-view";

type TCustomerFiltersProps = {
	search: string;
	status: string;
};

const M = MARKETPLACE_MESSAGE.ADMIN_CUSTOMERS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const SEARCH_INPUT = "search";

export const CustomerFilters: FC<TCustomerFiltersProps> = (
	props,
): ReactElement => {
	const searchId = useId();
	const statusId = useId();
	return (
		<FilterForm
			action={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.CUSTOMERS)}
			label={M.FILTER_LABEL}
		>
			<label className={styles.field} htmlFor={searchId}>
				<span>{M.SEARCH_LABEL}</span>
				<input
					id={searchId}
					className={styles.input}
					type={SEARCH_INPUT}
					name={CUSTOMER_PARAM.SEARCH}
					defaultValue={props.search}
					placeholder={M.SEARCH_PLACEHOLDER}
				/>
			</label>
			<label className={styles.field} htmlFor={statusId}>
				<span>{M.STATUS_LABEL}</span>
				<select
					id={statusId}
					className={styles.select}
					name={CUSTOMER_PARAM.STATUS}
					defaultValue={props.status}
				>
					<option value="">{SHELL.ALL}</option>
					{A.map(
						CUSTOMER_STATUSES,
						(status: TCustomerStatus): ReactElement => (
							<option key={status} value={status}>
								{customerStatusLabel(status)}
							</option>
						),
					)}
				</select>
			</label>
		</FilterForm>
	);
};
