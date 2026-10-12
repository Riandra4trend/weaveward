"use client";

import { WORK_MESSAGE } from "@/messages";
import { anchorPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import { type FC, type ReactElement, useRef } from "react";
import { useActiveSection } from "../_hooks/use-active-section";
import { useNavScroll } from "../_hooks/use-nav-scroll";
import type { TStudyNavItem } from "../_utils/navigation";
import styles from "./section-nav.module.css";

export type TSectionNavProps = {
	items: readonly TStudyNavItem[];
};

const CURRENT_LOCATION = "location";

export const SectionNav: FC<TSectionNavProps> = (props): ReactElement => {
	const list = useRef<HTMLOListElement>(null);
	const active = useActiveSection(
		A.map(props.items, (item: TStudyNavItem): string => item.id),
	);
	useNavScroll(list, active);
	return (
		<nav className={styles.nav} aria-label={WORK_MESSAGE.SECTION_NAV_LABEL}>
			<ol className={styles.list} ref={list}>
				{A.map(
					props.items,
					(item: TStudyNavItem): ReactElement => (
						<li key={item.id}>
							<a
								href={anchorPath(item.id)}
								className={styles.link}
								aria-current={item.id === active ? CURRENT_LOCATION : undefined}
							>
								{item.title}
							</a>
						</li>
					),
				)}
			</ol>
		</nav>
	);
};
