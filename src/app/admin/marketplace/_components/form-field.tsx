import { A, pipe, S } from "@mobily/ts-belt";
import { type FC, type ReactElement, type ReactNode, useId } from "react";
import styles from "../marketplace-admin.module.css";
import affix from "./form-field.module.css";

export type TFormFieldControl = {
	id: string;
	describedBy: string | undefined;
	invalid: boolean;
};

type TFormFieldProps = {
	label: string;
	hint?: string;
	error?: string | null;
	prefix?: string;
	suffix?: string;
	children: (field: TFormFieldControl) => ReactNode;
};

const ID_SEPARATOR = " ";
const HINT_SUFFIX = "-hint";
const ERROR_SUFFIX = "-error";

const describedBy = (ids: readonly string[]): string | undefined => {
	const joined = pipe(ids, A.filter(S.isNotEmpty), A.join(ID_SEPARATOR));
	return S.isEmpty(joined) ? undefined : joined;
};

export const FormField: FC<TFormFieldProps> = (props): ReactElement => {
	const id = useId();
	const hintId = props.hint ? `${id}${HINT_SUFFIX}` : "";
	const errorId = props.error ? `${id}${ERROR_SUFFIX}` : "";
	const control = props.children({
		id,
		describedBy: describedBy([hintId, errorId]),
		invalid: Boolean(props.error),
	});
	return (
		<div className={styles.field}>
			<label className={styles.label} htmlFor={id}>
				{props.label}
			</label>
			{props.prefix || props.suffix ? (
				<div className={affix.affixed}>
					{props.prefix ? (
						<span className={affix.affix} aria-hidden="true">
							{props.prefix}
						</span>
					) : null}
					{control}
					{props.suffix ? (
						<span className={affix.affix} aria-hidden="true">
							{props.suffix}
						</span>
					) : null}
				</div>
			) : (
				control
			)}
			{props.hint ? (
				<p id={hintId} className={styles.hint}>
					{props.hint}
				</p>
			) : null}
			{props.error ? (
				<p id={errorId} className={styles.fieldError} role="alert">
					{props.error}
				</p>
			) : null}
		</div>
	);
};
