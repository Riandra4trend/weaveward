import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { pageAlternates } from "@/lib/seo/alternates";
import { contactJsonLd } from "@/lib/seo/schema/pages";
import { CONTACT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { ConsultationAside } from "./_components/consultation-aside";
import { ContactForm } from "./_components/contact-form";
import { EmailChannels } from "./_components/email-channels";
import { serviceOptions } from "./_utils/service-options";
import styles from "./contact.module.css";

export const metadata: Metadata = {
	title: CONTACT_MESSAGE.META_TITLE,
	description: CONTACT_MESSAGE.META_DESCRIPTION,
	alternates: pageAlternates(ROUTE.CONTACT),
};

const ContactPage: FC = (): ReactElement => (
	<>
		<JsonLd data={contactJsonLd()} />
		<section className="page-hero">
			<div className="container">
				<Breadcrumbs
					items={[{ label: CONTACT_MESSAGE.BREADCRUMB }]}
					path={ROUTE.CONTACT}
				/>
				<p className="eyebrow">{CONTACT_MESSAGE.HERO_EYEBROW}</p>
				<h1 className={styles.heroTitle}>{CONTACT_MESSAGE.HERO_TITLE}</h1>
				<p className="hero-description">{CONTACT_MESSAGE.HERO_DESCRIPTION}</p>
			</div>
		</section>
		<section className={`section ${styles.contactSection}`}>
			<div className={`container ${styles.layout}`}>
				<ConsultationAside />
				<ContactForm services={serviceOptions()} />
			</div>
		</section>
		<EmailChannels />
	</>
);

export default ContactPage;
