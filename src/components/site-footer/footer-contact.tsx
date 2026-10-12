import { Arrow } from "@/components/arrow";
import { FOOTER_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { FOOTER_EMAILS, type TFooterEmail } from "./footer-content";

export const FooterContact: FC = (): ReactElement => (
	<div className="footer-contact">
		<h2>{FOOTER_MESSAGE.CONTACT_HEADING}</h2>
		<p>
			{FOOTER_MESSAGE.CONTACT_INTRO_FIRST}
			<br />
			{FOOTER_MESSAGE.CONTACT_INTRO_SECOND}
		</p>
		<Link href={ROUTE.CONTACT} className="text-link">
			{FOOTER_MESSAGE.CONTACT_CTA} <Arrow />
		</Link>
		<ul className="footer-emails">
			{A.map(
				FOOTER_EMAILS,
				(entry: TFooterEmail): ReactElement => (
					<li key={entry.email}>
						<a href={entry.href}>
							<span className="footer-email-label">{entry.label}</span>{" "}
							<span className="footer-email-address">{entry.email}</span>
						</a>
					</li>
				),
			)}
		</ul>
	</div>
);
