import { A, D } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	EMAIL_STATUSES,
	EMAIL_TEMPLATES,
	type TEmailStatus,
	type TEmailTemplate,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FilterForm } from "../../_components/filter-form";
import { emailStatusLabel, emailTemplateLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { DELIVERY_PARAM, EMAIL_PARAM } from "../_constants/params";
import { KeptParams } from "./kept-params";

type TEmailFiltersProps = {
	action: string;
	params: Record<string, string>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const EmailFilters: FC<TEmailFiltersProps> = (props): ReactElement => (
	<FilterForm action={props.action} label={M.EMAILS_FILTERS}>
		<KeptParams params={props.params} keys={D.values(DELIVERY_PARAM)} />
		<label className={styles.field}>
			<span>{M.EMAIL_STATUS}</span>
			<select
				className={styles.select}
				name={EMAIL_PARAM.STATUS}
				defaultValue={props.params[EMAIL_PARAM.STATUS] ?? ""}
			>
				<option value="">{SHELL.ALL}</option>
				{A.map(
					EMAIL_STATUSES,
					(status: TEmailStatus): ReactElement => (
						<option key={status} value={status}>
							{emailStatusLabel(status)}
						</option>
					),
				)}
			</select>
		</label>
		<label className={styles.field}>
			<span>{M.TEMPLATE}</span>
			<select
				className={styles.select}
				name={EMAIL_PARAM.TEMPLATE}
				defaultValue={props.params[EMAIL_PARAM.TEMPLATE] ?? ""}
			>
				<option value="">{SHELL.ALL}</option>
				{A.map(
					EMAIL_TEMPLATES,
					(template: TEmailTemplate): ReactElement => (
						<option key={template} value={template}>
							{emailTemplateLabel(template)}
						</option>
					),
				)}
			</select>
		</label>
	</FilterForm>
);
