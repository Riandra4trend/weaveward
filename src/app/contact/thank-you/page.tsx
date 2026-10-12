import type { Metadata } from "next";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { site, whatsappLink } from "@/content/site";
import { CONTACT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../contact.module.css";
import { EnquiryReceipt } from "./_components/enquiry-receipt";

export const metadata: Metadata = {
	title: CONTACT_MESSAGE.THANK_YOU_META_TITLE,
	robots: { index: false, follow: true },
};

const ThankYouPage: FC = (): ReactElement => {
	const whatsapp = whatsappLink(site.contactDefaults.whatsapp);
	return (
		<section className={`section ${styles.thankYou}`}>
			<div className="container">
				<div className={styles.successIcon} aria-hidden="true">
					{CONTACT_MESSAGE.ARROW_EXTERNAL}
				</div>
				<EnquiryReceipt />
				<div className={styles.successActions}>
					<Link href={ROUTE.HOME} className="button button-primary">
						{CONTACT_MESSAGE.BACK_HOME}{" "}
						<span aria-hidden="true">{CONTACT_MESSAGE.ARROW_EXTERNAL}</span>
					</Link>
					<Link href={ROUTE.CONTACT} className="button button-secondary">
						{CONTACT_MESSAGE.CONTACT_TEAM}
					</Link>
					{whatsapp && (
						<a
							href={whatsapp}
							className="button button-secondary"
							target="_blank"
							rel="noopener noreferrer"
						>
							{CONTACT_MESSAGE.WHATSAPP_CHAT}
						</a>
					)}
				</div>
				<p className={styles.formNote}>
					{CONTACT_MESSAGE.PRIVACY_QUESTION}{" "}
					<Link href={ROUTE.PRIVACY}>{CONTACT_MESSAGE.PRIVACY_LINK}</Link>
					{CONTACT_MESSAGE.FULL_STOP}
				</p>
			</div>
		</section>
	);
};

export default ThankYouPage;
