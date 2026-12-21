"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { optionLabel } from "../../_utils/labels";
import { INPUT_MODE, INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TProductPanelProps } from "../_utils/panel-props";
import { Panel } from "./panel";
import { TextField } from "./text-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const PricesPanel: FC<TProductPanelProps> = (props): ReactElement => (
	<Panel title={M.PRICES_TITLE} lead={M.PRICES_LEAD}>
		{A.map(
			PURCHASE_OPTIONS,
			(option: TPurchaseOption): ReactElement => (
				<TextField
					key={option}
					label={optionLabel(option)}
					prefix={M.PRICE_PREFIX}
					placeholder={M.NOT_SOLD}
					type={INPUT_TYPE.NUMBER}
					inputMode={INPUT_MODE.NUMERIC}
					min={0}
					value={props.form.values.prices[option]}
					onChange={(amount: string): void =>
						props.form.setPrice(option, amount)
					}
					error={fieldError(props.errors, PRODUCT_FIELD.PRICES, option)}
				/>
			),
		)}
	</Panel>
);
