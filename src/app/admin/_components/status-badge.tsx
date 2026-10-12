"use client";

import type { FC, ReactElement } from "react";
import {
	CMS_ARTICLE_STATUS,
	type TCmsArticleStatus,
} from "@/lib/cms/constants";
import { CMS_MESSAGE } from "@/messages";
import styles from "../admin.module.css";

export type TStatusBadgeProps = {
	status: TCmsArticleStatus;
};

const STATUS_LABEL: Readonly<Record<TCmsArticleStatus, string>> = {
	[CMS_ARTICLE_STATUS.DRAFT]: CMS_MESSAGE.SHARED.STATUS_DRAFT,
	[CMS_ARTICLE_STATUS.PUBLISHED]: CMS_MESSAGE.SHARED.STATUS_PUBLISHED,
};

export const StatusBadge: FC<TStatusBadgeProps> = (props): ReactElement => (
	<span
		className={`${styles.badge} ${props.status === CMS_ARTICLE_STATUS.PUBLISHED ? styles.published : styles.draft}`}
	>
		{STATUS_LABEL[props.status]}
	</span>
);
