"use client";

import type { FC, ReactElement } from "react";
import { PRODUCT_LIMIT } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TProductPanelProps } from "../_utils/panel-props";
import { Panel } from "./panel";
import { TextAreaField } from "./text-area-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const ReviewPanel: FC<TProductPanelProps> = (props): ReactElement => (
	<Panel title={M.REVIEW_TITLE} lead={M.REVIEW_LEAD}>
		<TextAreaField
			label={M.FIELD_REVIEW_NOTES}
			value={props.form.values.reviewNotes}
			onChange={(reviewNotes: string): void =>
				props.form.update({ reviewNotes })
			}
			error={fieldError(props.errors, PRODUCT_FIELD.REVIEW_NOTES)}
			maxLength={PRODUCT_LIMIT.NOTES_MAX}
		/>
	</Panel>
);
