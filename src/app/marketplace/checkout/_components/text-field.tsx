import type { FC, ReactElement } from "react";
import { useId } from "react";
import styles from "../checkout.module.css";

type TTextFieldProps = {
	label: string;
	type: string;
	autoComplete: string;
	value: string;
	readOnly: boolean;
	hint: string;
	error: string | null;
	onChange: (value: string) => void;
};

export const TextField: FC<TTextFieldProps> = (props): ReactElement => {
	const id = useId();
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;
	return (
		<div className={styles.field}>
			<label htmlFor={id} className={styles.label}>
				{props.label}
			</label>
			<input
				id={id}
				className={styles.input}
				type={props.type}
				autoComplete={props.autoComplete}
				value={props.value}
				readOnly={props.readOnly}
				required
				aria-invalid={props.error !== null}
				aria-describedby={props.error ? `${errorId} ${hintId}` : hintId}
				onChange={(event): void => props.onChange(event.target.value)}
			/>
			<p id={hintId} className={styles.hint}>
				{props.hint}
			</p>
			{props.error ? (
				<p id={errorId} className={styles.error}>
					{props.error}
				</p>
			) : null}
		</div>
	);
};
