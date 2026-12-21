import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TSelectOption } from "../_utils/options";

type TFilterSelectProps = {
	label: string;
	name: string;
	value: string;
	options: readonly TSelectOption[];
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const FilterSelect: FC<TFilterSelectProps> = (props): ReactElement => (
	<FormField label={props.label}>
		{(field: TFormFieldControl): ReactElement => (
			<select
				id={field.id}
				name={props.name}
				className={styles.select}
				defaultValue={props.value}
			>
				<option value="">{SHELL.ALL}</option>
				{A.map(
					props.options,
					(option: TSelectOption): ReactElement => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					),
				)}
			</select>
		)}
	</FormField>
);
