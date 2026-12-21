"use client";

import type { ChangeEvent, FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import { INPUT_MODE, INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TListingPanelProps } from "../_utils/panel-props";
import { ListingFields } from "./listing-fields";
import { Panel } from "./panel";
import { TextField } from "./text-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const CatalogPanel: FC<TListingPanelProps> = (props): ReactElement => (
	<Panel title={M.CATALOG_TITLE} lead={M.CATALOG_LEAD}>
		<ListingFields
			form={props.form}
			errors={props.errors}
			categories={props.categories}
		/>
		<div className={styles.grid2}>
			<TextField
				label={M.FIELD_TAGS}
				hint={M.LIST_HINT}
				value={props.form.values.tags}
				onChange={(tags: string): void => props.form.update({ tags })}
				error={fieldError(props.errors, PRODUCT_FIELD.TAGS)}
			/>
			<TextField
				label={M.FIELD_STACK}
				hint={M.LIST_HINT}
				value={props.form.values.stack}
				onChange={(stack: string): void => props.form.update({ stack })}
				error={fieldError(props.errors, PRODUCT_FIELD.STACK)}
			/>
		</div>
		<div className={styles.grid2}>
			<TextField
				label={M.FIELD_SORT_ORDER}
				hint={M.SORT_ORDER_HINT}
				type={INPUT_TYPE.NUMBER}
				inputMode={INPUT_MODE.NUMERIC}
				value={props.form.values.sortOrder}
				onChange={(sortOrder: string): void => props.form.update({ sortOrder })}
				error={fieldError(props.errors, PRODUCT_FIELD.SORT_ORDER)}
			/>
			<label className={styles.check}>
				<input
					type={INPUT_TYPE.CHECKBOX}
					checked={props.form.values.featured}
					onChange={(event: ChangeEvent<HTMLInputElement>): void =>
						props.form.update({ featured: event.target.checked })
					}
				/>
				{M.FEATURED_LABEL}
			</label>
		</div>
	</Panel>
);
