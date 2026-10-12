import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TFooterLink } from "./footer-content";

export type TFooterColumnProps = {
	heading: string;
	links: readonly TFooterLink[];
};

export const FooterColumn: FC<TFooterColumnProps> = (props): ReactElement => (
	<div>
		<h2>{props.heading}</h2>
		<ul>
			{A.map(
				props.links,
				(link: TFooterLink): ReactElement => (
					<li key={link.href}>
						<Link href={link.href}>{link.label}</Link>
					</li>
				),
			)}
		</ul>
	</div>
);
