import { A, D } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	DELIVERY_KINDS,
	DELIVERY_STATUSES,
	type TDeliveryKind,
	type TDeliveryStatus,
} from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { FilterForm } from "../../_components/filter-form";
import { deliveryKindLabel, deliveryStatusLabel } from "../../_utils/labels";
import styles from "../../marketplace-admin.module.css";
import { DELIVERY_PARAM, EMAIL_PARAM } from "../_constants/params";
import { KeptParams } from "./kept-params";

type TDeliveryFiltersProps = {
	action: string;
	params: Record<string, string>;
};

const M = MARKETPLACE_MESSAGE.ADMIN_DELIVERIES;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const DeliveryFilters: FC<TDeliveryFiltersProps> = (
	props,
): ReactElement => (
	<FilterForm action={props.action} label={M.DELIVERIES_FILTERS}>
		<KeptParams params={props.params} keys={D.values(EMAIL_PARAM)} />
		<label className={styles.field}>
			<span>{M.DELIVERY_STATUS}</span>
			<select
				className={styles.select}
				name={DELIVERY_PARAM.STATUS}
				defaultValue={props.params[DELIVERY_PARAM.STATUS] ?? ""}
			>
				<option value="">{SHELL.ALL}</option>
				{A.map(
					DELIVERY_STATUSES,
					(status: TDeliveryStatus): ReactElement => (
						<option key={status} value={status}>
							{deliveryStatusLabel(status)}
						</option>
					),
				)}
			</select>
		</label>
		<label className={styles.field}>
			<span>{M.KIND}</span>
			<select
				className={styles.select}
				name={DELIVERY_PARAM.KIND}
				defaultValue={props.params[DELIVERY_PARAM.KIND] ?? ""}
			>
				<option value="">{SHELL.ALL}</option>
				{A.map(
					DELIVERY_KINDS,
					(kind: TDeliveryKind): ReactElement => (
						<option key={kind} value={kind}>
							{deliveryKindLabel(kind)}
						</option>
					),
				)}
			</select>
		</label>
	</FilterForm>
);
