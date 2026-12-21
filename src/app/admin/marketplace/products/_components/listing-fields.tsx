"use client";

import type { FC, ReactElement } from "react";
import { PRODUCT_LIMIT, PRODUCT_SOURCES } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import { categoryOptions, pickOption, SOURCE_OPTIONS } from "../_utils/options";
import type { TListingPanelProps } from "../_utils/panel-props";
import { SelectField } from "./select-field";
import { TextField } from "./text-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const ListingFields: FC<TListingPanelProps> = (props): ReactElement => (
	<div className={styles.grid3}>
		<SelectField
			label={M.FIELD_CATEGORY}
			value={props.form.values.categorySlug}
			options={categoryOptions(props.categories)}
			onChange={(categorySlug: string): void =>
				props.form.update({ categorySlug })
			}
			error={fieldError(props.errors, PRODUCT_FIELD.CATEGORY_SLUG)}
		/>
		<SelectField
			label={M.FIELD_SOURCE}
			value={props.form.values.source}
			options={SOURCE_OPTIONS}
			onChange={(value: string): void =>
				props.form.update({
					source: pickOption(PRODUCT_SOURCES, value, props.form.values.source),
				})
			}
			error={fieldError(props.errors, PRODUCT_FIELD.SOURCE)}
		/>
		<TextField
			label={M.FIELD_STUDY_SLUG}
			hint={M.STUDY_SLUG_HINT}
			value={props.form.values.studySlug}
			onChange={(studySlug: string): void => props.form.update({ studySlug })}
			error={fieldError(props.errors, PRODUCT_FIELD.STUDY_SLUG)}
			maxLength={PRODUCT_LIMIT.SLUG_MAX}
			spellCheck={false}
		/>
	</div>
);
