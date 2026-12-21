"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import sharedStyles from "../../account.module.css";
import { useCopyText } from "../../_hooks/use-copy-text";
import styles from "../sections.module.css";

export type TCopyKeyButtonProps = {
	licenseKey: string;
	productName: string;
};

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const CopyKeyButton: FC<TCopyKeyButtonProps> = (props): ReactElement => {
	const clipboard = useCopyText(props.licenseKey);
	return (
		<>
			<button
				type="button"
				className={sharedStyles.ghostButton}
				onClick={clipboard.copy}
				aria-label={LIBRARY.LICENSE_COPY_LABEL(props.productName)}
			>
				{clipboard.copied ? LIBRARY.LICENSE_COPIED : LIBRARY.LICENSE_COPY}
			</button>
			<span className={styles.copyStatus} aria-live="polite">
				{clipboard.copied ? LIBRARY.LICENSE_COPIED_STATUS : null}
				{clipboard.error}
			</span>
		</>
	);
};
