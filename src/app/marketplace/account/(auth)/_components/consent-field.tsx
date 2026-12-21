"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EXTERNAL_REL, EXTERNAL_TARGET } from "@/shared/external-link";
import { ROUTE } from "@/shared/routes";
import { ACCOUNT_FIELD_ID } from "../../_constants/account-dom";
import sharedStyles from "../../account.module.css";
import { fieldDescription } from "../../_utils/field-description";

export type TConsentFieldProps = {
	checked: boolean;
	onChange: (checked: boolean) => void;
	error: string | null;
	disabled: boolean;
};

const AUTH = MARKETPLACE_MESSAGE.AUTH;

export const ConsentField: FC<TConsentFieldProps> = (props): ReactElement => {
	const description = fieldDescription(
		ACCOUNT_FIELD_ID.CONSENT,
		false,
		props.error !== null,
	);
	return (
		<div className={sharedStyles.field}>
			<div className={sharedStyles.check}>
				<input
					id={ACCOUNT_FIELD_ID.CONSENT}
					type="checkbox"
					checked={props.checked}
					onChange={(event): void => props.onChange(event.target.checked)}
					aria-invalid={props.error !== null}
					aria-describedby={description.describedBy}
					disabled={props.disabled}
					required
				/>
				<label htmlFor={ACCOUNT_FIELD_ID.CONSENT}>
					{AUTH.REGISTER_CONSENT_PREFIX}{" "}
					<Link href={ROUTE.TERMS} target={EXTERNAL_TARGET} rel={EXTERNAL_REL}>
						{AUTH.REGISTER_CONSENT_TERMS}
					</Link>{" "}
					{AUTH.REGISTER_CONSENT_AND}{" "}
					<Link
						href={ROUTE.PRIVACY}
						target={EXTERNAL_TARGET}
						rel={EXTERNAL_REL}
					>
						{AUTH.REGISTER_CONSENT_PRIVACY}
					</Link>
				</label>
			</div>
			{props.error !== null ? (
				<p id={description.errorId} className={sharedStyles.fieldError}>
					{props.error}
				</p>
			) : null}
		</div>
	);
};
