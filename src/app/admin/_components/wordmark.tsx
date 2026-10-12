"use client";

import Link from "next/link";
import type { FC, MouseEventHandler, ReactElement } from "react";
import { CMS_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../admin.module.css";

export type TWordmarkProps = {
	disabled?: boolean;
	onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export const Wordmark: FC<TWordmarkProps> = (props): ReactElement => (
	<Link
		href={ROUTE.HOME}
		className={styles.wordmark}
		aria-disabled={props.disabled}
		onClick={props.onClick}
	>
		<span aria-hidden="true">{CMS_MESSAGE.SHARED.WORDMARK_INITIAL}</span>
		{CMS_MESSAGE.SHARED.WORDMARK}
	</Link>
);
