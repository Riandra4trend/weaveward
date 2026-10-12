"use client";

import type { FC, ReactElement } from "react";
import { useCopyLink } from "../_hooks/use-copy-link";
import styles from "../blog.module.css";

export const CopyLink: FC = (): ReactElement => {
	const copyLink = useCopyLink();
	return (
		<>
			<button
				type="button"
				className={styles.copyButton}
				onClick={copyLink.copy}
			>
				{copyLink.label}
			</button>
			<output className="sr-only" aria-live="polite">
				{copyLink.announcement}
			</output>
		</>
	);
};
