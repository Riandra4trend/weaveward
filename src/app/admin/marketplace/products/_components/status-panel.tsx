"use client";

import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useId } from "react";
import {
	PRODUCT_STATUS,
	PRODUCT_STATUSES,
	type TProductStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { productStatusLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { fieldError } from "../_utils/field-errors";
import type { TProductPanelProps } from "../_utils/panel-props";
import type { TPublishGuard } from "../_utils/readiness";
import { statusHint } from "../_utils/status-hint";
import local from "../products.module.css";
import { Panel } from "./panel";
import { ReadinessList } from "./readiness-list";

type TStatusPanelProps = TProductPanelProps & {
	guard: TPublishGuard;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const StatusPanel: FC<TStatusPanelProps> = (props): ReactElement => {
	const name = useId();
	const errorId = useId();
	const error = fieldError(props.errors, PRODUCT_FIELD.STATUS);
	const refused =
		props.form.values.status === PRODUCT_STATUS.PUBLISHED &&
		props.guard.blocked !== null;
	return (
		<Panel title={M.STATUS_TITLE} lead={M.STATUS_LEAD}>
			<fieldset
				className={styles.fieldset}
				aria-describedby={error ? errorId : undefined}
			>
				<legend className={styles.srOnly}>{M.FIELD_STATUS}</legend>
				{A.map(
					PRODUCT_STATUSES,
					(status: TProductStatus): ReactElement => (
						<label key={status} className={local.choice}>
							<input
								type={INPUT_TYPE.RADIO}
								name={name}
								value={status}
								checked={props.form.values.status === status}
								onChange={(): void => props.form.update({ status })}
							/>
							<span>
								<strong>{productStatusLabel(status)}</strong>
								<span className={styles.hint}>{statusHint(status)}</span>
							</span>
						</label>
					),
				)}
				{error ? (
					<p id={errorId} className={styles.fieldError} role="alert">
						{error}
					</p>
				) : null}
			</fieldset>
			<div aria-live="polite">
				{refused ? (
					<div className={styles.alert}>
						<strong>{M.PUBLISH_WARNING_TITLE}</strong>
						<p>{props.guard.blocked}</p>
						<p>{M.PUBLISH_WARNING_FIX}</p>
					</div>
				) : null}
			</div>
			<ReadinessList guard={props.guard} />
		</Panel>
	);
};
