import { A } from "@mobily/ts-belt";
import type { FC, ReactElement, Ref } from "react";
import type {
	TSelectFieldConfig,
	TSelectOption,
} from "../_constants/form-fields";
import { invalidProps } from "../_utils/field-a11y";
import styles from "../contact.module.css";
import { FieldError } from "./field-error";
import { FieldLabel } from "./field-label";

export type TSelectFieldProps = {
	config: TSelectFieldConfig;
	options: readonly TSelectOption[];
	selectRef?: Ref<HTMLSelectElement>;
	error?: string;
};

export const SelectField: FC<TSelectFieldProps> = (props): ReactElement => (
	<div className={styles.field}>
		<FieldLabel
			htmlFor={props.config.name}
			label={props.config.label}
			required={props.config.required}
		/>
		<select
			ref={props.selectRef}
			id={props.config.name}
			name={props.config.name}
			required={props.config.required}
			defaultValue=""
			{...invalidProps(props.config.name, props.error)}
		>
			<option value="" disabled={props.config.required}>
				{props.config.placeholder}
			</option>
			{A.map(
				props.options,
				(option: TSelectOption): ReactElement => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				),
			)}
		</select>
		{props.error && <FieldError name={props.config.name} error={props.error} />}
	</div>
);
