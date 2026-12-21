"use client";

import { A } from "@mobily/ts-belt";
import type { ChangeEvent, FC, ReactElement } from "react";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import styles from "../../marketplace-admin.module.css";
import type { TSelectOption } from "../_utils/options";

type TSelectFieldProps = {
	label: string;
	value: string;
	options: readonly TSelectOption[];
	onChange: (value: string) => void;
	error?: string | null;
	hint?: string;
};

export const SelectField: FC<TSelectFieldProps> = (props): ReactElement => (
	<FormField label={props.label} hint={props.hint} error={props.error}>
		{(field: TFormFieldControl): ReactElement => (
			<select
				id={field.id}
				className={styles.select}
				value={props.value}
				aria-invalid={field.invalid}
				aria-describedby={field.describedBy}
				onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
					props.onChange(event.target.value)
				}
			>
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
