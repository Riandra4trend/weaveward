"use client";

import type { FC, ReactElement } from "react";
import { PRODUCT_LIMIT } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TProductPanelProps } from "../_utils/panel-props";
import { TextField } from "./text-field";

type TIdentityFieldsProps = TProductPanelProps & {
	onNameChange: (name: string) => void;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const IdentityFields: FC<TIdentityFieldsProps> = (
	props,
): ReactElement => (
	<>
		<div className={styles.grid2}>
			<TextField
				label={M.FIELD_NAME}
				value={props.form.values.name}
				onChange={props.onNameChange}
				error={fieldError(props.errors, PRODUCT_FIELD.NAME)}
				maxLength={PRODUCT_LIMIT.NAME_MAX}
				required
			/>
			<TextField
				label={M.FIELD_SLUG}
				hint={M.SLUG_HINT}
				value={props.form.values.slug}
				onChange={(slug: string): void => props.form.update({ slug })}
				error={fieldError(props.errors, PRODUCT_FIELD.SLUG)}
				maxLength={PRODUCT_LIMIT.SLUG_MAX}
				spellCheck={false}
				required
			/>
		</div>
		<TextField
			label={M.FIELD_TAGLINE}
			value={props.form.values.tagline}
			onChange={(tagline: string): void => props.form.update({ tagline })}
			error={fieldError(props.errors, PRODUCT_FIELD.TAGLINE)}
			maxLength={PRODUCT_LIMIT.TAGLINE_MAX}
		/>
	</>
);
