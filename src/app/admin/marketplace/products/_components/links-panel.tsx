"use client";

import type { FC, ReactElement } from "react";
import { ASSET_STATUSES, PRODUCT_LIMIT } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import { INPUT_MODE, INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import { ASSET_STATUS_OPTIONS, pickOption } from "../_utils/options";
import type { TProductPanelProps } from "../_utils/panel-props";
import { Panel } from "./panel";
import { SelectField } from "./select-field";
import { TextField } from "./text-field";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const LinksPanel: FC<TProductPanelProps> = (props): ReactElement => {
	const values = props.form.values;
	return (
		<Panel title={M.LINKS_TITLE} lead={M.LINKS_LEAD}>
			<TextField
				label={M.FIELD_LIVE_DEMO_URL}
				hint={M.LIVE_DEMO_HINT}
				type={INPUT_TYPE.URL}
				inputMode={INPUT_MODE.URL}
				value={values.liveDemoUrl}
				onChange={(liveDemoUrl: string): void =>
					props.form.update({ liveDemoUrl })
				}
				error={fieldError(props.errors, PRODUCT_FIELD.LIVE_DEMO_URL)}
				maxLength={PRODUCT_LIMIT.URL_MAX}
			/>
			<div className={styles.grid2}>
				<TextField
					label={M.FIELD_FIGMA_URL}
					hint={M.FIGMA_URL_HINT}
					type={INPUT_TYPE.URL}
					inputMode={INPUT_MODE.URL}
					value={values.figmaUrl}
					onChange={(figmaUrl: string): void => props.form.update({ figmaUrl })}
					error={fieldError(props.errors, PRODUCT_FIELD.FIGMA_URL)}
					maxLength={PRODUCT_LIMIT.URL_MAX}
				/>
				<SelectField
					label={M.FIELD_FIGMA_STATUS}
					value={values.figmaStatus}
					options={ASSET_STATUS_OPTIONS}
					onChange={(value: string): void =>
						props.form.update({
							figmaStatus: pickOption(
								ASSET_STATUSES,
								value,
								values.figmaStatus,
							),
						})
					}
					error={fieldError(props.errors, PRODUCT_FIELD.FIGMA_STATUS)}
				/>
			</div>
			<div className={styles.grid2}>
				<TextField
					label={M.FIELD_REPO_URL}
					hint={M.REPO_URL_HINT}
					type={INPUT_TYPE.URL}
					inputMode={INPUT_MODE.URL}
					value={values.repoUrl}
					onChange={(repoUrl: string): void => props.form.update({ repoUrl })}
					error={fieldError(props.errors, PRODUCT_FIELD.REPO_URL)}
					maxLength={PRODUCT_LIMIT.URL_MAX}
				/>
				<SelectField
					label={M.FIELD_SOURCE_STATUS}
					value={values.sourceStatus}
					options={ASSET_STATUS_OPTIONS}
					onChange={(value: string): void =>
						props.form.update({
							sourceStatus: pickOption(
								ASSET_STATUSES,
								value,
								values.sourceStatus,
							),
						})
					}
					error={fieldError(props.errors, PRODUCT_FIELD.SOURCE_STATUS)}
				/>
			</div>
		</Panel>
	);
};
