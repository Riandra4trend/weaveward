"use client";

import type { FC, ReactElement, ReactNode } from "react";
import { MAIN_CONTENT_ID } from "./main-content";
import { useShowsSiteChrome } from "./use-shows-site-chrome";

export type TSiteShellProps = {
	children: ReactNode;
	header: ReactNode;
	footer: ReactNode;
};

export const SiteShell: FC<TSiteShellProps> = (props): ReactElement => {
	const showsChrome = useShowsSiteChrome();
	return (
		<>
			{showsChrome && props.header}
			<main id={MAIN_CONTENT_ID}>{props.children}</main>
			{showsChrome && props.footer}
		</>
	);
};
