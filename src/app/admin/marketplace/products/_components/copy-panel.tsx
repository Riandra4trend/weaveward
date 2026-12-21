"use client";

import type { FC, ReactElement } from "react";
import { PRODUCT_LIMIT } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TProductPanelProps } from "../_utils/panel-props";
import { IdentityFields } from "./identity-fields";
import { Panel } from "./panel";
import { TextAreaField } from "./text-area-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;
const DESCRIPTION_ROWS = 8;

export const CopyPanel: FC<TProductPanelProps> = (props): ReactElement => (
	<Panel title={M.COPY_TITLE} lead={M.COPY_LEAD}>
		<IdentityFields
			form={props.form}
			errors={props.errors}
			onNameChange={(name: string): void => props.form.update({ name })}
		/>
		<TextAreaField
			label={M.FIELD_DESCRIPTION}
			value={props.form.values.description}
			onChange={(description: string): void =>
				props.form.update({ description })
			}
			error={fieldError(props.errors, PRODUCT_FIELD.DESCRIPTION)}
			maxLength={PRODUCT_LIMIT.DESCRIPTION_MAX}
			rows={DESCRIPTION_ROWS}
		/>
	</Panel>
);
