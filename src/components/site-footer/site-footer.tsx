import { Brand } from "@/components/brand";
import { MAIN_CONTENT_ANCHOR } from "@/components/site-shell/main-content";
import { APP_MESSAGE, FOOTER_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { FloatingWhatsapp } from "./floating-whatsapp";
import { FooterColumn } from "./footer-column";
import { FooterContact } from "./footer-contact";
import {
	copyrightYear,
	FOOTER_EXPLORE_LINKS,
	FOOTER_LEGAL_LINKS,
	FOOTER_SERVICE_LINKS,
	FOOTER_WHATSAPP_HREF,
	type TFooterLink,
} from "./footer-content";

export const SiteFooter: FC = (): ReactElement => (
	<footer className="site-footer">
		<div className="container">
			<div className="footer-grid">
				<div className="footer-about">
					<Link href={ROUTE.HOME} aria-label={APP_MESSAGE.HOME_LABEL}>
						<Brand />
					</Link>
					<p>{FOOTER_MESSAGE.TAGLINE}</p>
					<span>
						{FOOTER_MESSAGE.MOTTO_FIRST}
						<br />
						{FOOTER_MESSAGE.MOTTO_SECOND}
					</span>
				</div>
				<FooterColumn
					heading={FOOTER_MESSAGE.SERVICES_HEADING}
					links={FOOTER_SERVICE_LINKS}
				/>
				<FooterColumn
					heading={FOOTER_MESSAGE.EXPLORE_HEADING}
					links={FOOTER_EXPLORE_LINKS}
				/>
				<FooterContact />
			</div>
			<div className="footer-bottom">
				<span>
					{FOOTER_MESSAGE.COPYRIGHT_SYMBOL} {copyrightYear()}{" "}
					{FOOTER_MESSAGE.COPYRIGHT_NOTICE}
				</span>
				<div>
					{A.map(
						FOOTER_LEGAL_LINKS,
						(link: TFooterLink): ReactElement => (
							<Link key={link.href} href={link.href}>
								{link.label}
							</Link>
						),
					)}
					<a href={MAIN_CONTENT_ANCHOR}>{FOOTER_MESSAGE.BACK_TO_TOP}</a>
				</div>
			</div>
		</div>
		{FOOTER_WHATSAPP_HREF && <FloatingWhatsapp href={FOOTER_WHATSAPP_HREF} />}
	</footer>
);
