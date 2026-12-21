import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate } from "../_utils/format";
import { hrefWith, PAGE_PARAM } from "../_utils/search-params";
import styles from "../marketplace-admin.module.css";

type TPagerProps = {
	basePath: string;
	params: Record<string, string>;
	page: number;
	pageSize: number;
	total: number;
	pageParam?: string;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const Pager: FC<TPagerProps> = (props): ReactElement => {
	const pages = Math.max(1, Math.ceil(props.total / props.pageSize));
	const link = (page: number): string =>
		hrefWith(props.basePath, props.params, {
			[props.pageParam ?? PAGE_PARAM]: String(page),
		});
	return (
		<nav className={styles.pager} aria-label={SHELL.PAGINATION}>
			<span>
				{fillTemplate(SHELL.RESULTS, { count: props.total })}
				{SHELL.RESULT_SEPARATOR}
				{fillTemplate(SHELL.PAGE_OF, { page: props.page, pages })}
			</span>
			<div>
				{props.page > 1 ? (
					<Link className={styles.buttonSecondary} href={link(props.page - 1)}>
						{SHELL.PREVIOUS_PAGE}
					</Link>
				) : null}
				{props.page < pages ? (
					<Link className={styles.buttonSecondary} href={link(props.page + 1)}>
						{SHELL.NEXT_PAGE}
					</Link>
				) : null}
			</div>
		</nav>
	);
};
