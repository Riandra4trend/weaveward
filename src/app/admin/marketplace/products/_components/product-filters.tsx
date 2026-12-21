import type { FC, ReactElement } from "react";
import type { TMarketplaceCategory } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import { FilterForm } from "../../_components/filter-form";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import { INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FILTER_PARAM as P } from "../_constants/product-filter";
import {
	categoryOptions,
	SOURCE_OPTIONS,
	STATUS_OPTIONS,
} from "../_utils/options";
import { FilterSelect } from "./filter-select";

type TProductFiltersProps = {
	params: Record<string, string>;
	categories: readonly TMarketplaceCategory[];
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const ProductFilters: FC<TProductFiltersProps> = (
	props,
): ReactElement => (
	<FilterForm
		action={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}
		label={M.FILTERS_LABEL}
	>
		<FormField label={M.SEARCH_LABEL}>
			{(field: TFormFieldControl): ReactElement => (
				<input
					id={field.id}
					name={P.SEARCH}
					type={INPUT_TYPE.SEARCH}
					className={styles.input}
					placeholder={M.SEARCH_PLACEHOLDER}
					defaultValue={props.params[P.SEARCH] ?? ""}
				/>
			)}
		</FormField>
		<FilterSelect
			label={M.FIELD_STATUS}
			name={P.STATUS}
			value={props.params[P.STATUS] ?? ""}
			options={STATUS_OPTIONS}
		/>
		<FilterSelect
			label={M.FIELD_SOURCE}
			name={P.SOURCE}
			value={props.params[P.SOURCE] ?? ""}
			options={SOURCE_OPTIONS}
		/>
		<FilterSelect
			label={M.FIELD_CATEGORY}
			name={P.CATEGORY}
			value={props.params[P.CATEGORY] ?? ""}
			options={categoryOptions(props.categories)}
		/>
	</FilterForm>
);
