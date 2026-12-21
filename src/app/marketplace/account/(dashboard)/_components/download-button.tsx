"use client";

import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import sharedStyles from "../../account.module.css";
import { NavIcon } from "../../_components/nav-icon";
import { ACCOUNT_ICON } from "../../_constants/account-nav";
import { useDownload } from "../../_hooks/use-download";
import styles from "../sections.module.css";

export type TDownloadButtonProps = {
	entitlementId: string;
	productName: string;
	kindLabel: string;
	ready: boolean;
};

const LIBRARY = MARKETPLACE_MESSAGE.ACCOUNT_LIBRARY;

export const DownloadButton: FC<TDownloadButtonProps> = (
	props,
): ReactElement => {
	const download = useDownload(props.entitlementId);
	if (!props.ready) {
		return (
			<button type="button" className={sharedStyles.secondaryButton} disabled>
				{LIBRARY.PURCHASE_PREPARING}
			</button>
		);
	}
	return (
		<div className={styles.download}>
			<button
				type="button"
				className={sharedStyles.primaryButton}
				onClick={download.start}
				disabled={download.pending}
				aria-busy={download.pending}
				aria-label={LIBRARY.PURCHASE_DOWNLOAD_LABEL(
					props.productName,
					props.kindLabel,
				)}
			>
				<NavIcon icon={ACCOUNT_ICON.PURCHASES} />
				{download.pending
					? LIBRARY.PURCHASE_DOWNLOADING
					: LIBRARY.PURCHASE_DOWNLOAD}
			</button>
			<div aria-live="polite">
				{download.error !== null ? (
					<p role="alert" className={sharedStyles.fieldError}>
						{download.error}
					</p>
				) : null}
			</div>
		</div>
	);
};
