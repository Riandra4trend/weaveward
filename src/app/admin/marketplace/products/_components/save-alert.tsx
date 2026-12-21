"use client";

import { A, D } from "@mobily/ts-belt";
import type { FC, ReactElement, RefObject } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { AlertMessage } from "../../../_components/admin-alert";
import type { TAdminAlert } from "../../../_utils/admin-alert";
import styles from "../../marketplace-admin.module.css";
import { fieldSummary, type TFieldErrors } from "../_utils/field-errors";
import local from "../products.module.css";

type TSaveAlertProps = {
	alert: TAdminAlert | null;
	fields: TFieldErrors;
	alertRef: RefObject<HTMLDivElement | null>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const SaveAlert: FC<TSaveAlertProps> = (props): ReactElement => (
	<div
		ref={props.alertRef}
		className={`${styles.alert} ${local.saveAlert}`}
		role="alert"
		tabIndex={-1}
		hidden={!props.alert}
	>
		{props.alert ? (
			<p>
				<AlertMessage alert={props.alert} />
			</p>
		) : null}
		{D.isEmpty(props.fields) ? null : (
			<>
				<p>{M.FIELD_ERRORS_INTRO}</p>
				<ul>
					{A.map(
						fieldSummary(props.fields),
						(item: string): ReactElement => (
							<li key={item}>{item}</li>
						),
					)}
				</ul>
			</>
		)}
	</div>
);
