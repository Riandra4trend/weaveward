import { S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Icon } from "@/components/icon";
import { site, whatsappLink } from "@/content/site";
import { ICON_NAME } from "@/content/types";
import { CONTACT_MESSAGE } from "@/messages";
import { mailtoHref } from "../_utils/links";
import styles from "../contact.module.css";

export const ConsultationCard: FC = (): ReactElement => {
	const person = site.contactDefaults;
	const whatsapp = whatsappLink(person.whatsapp);
	return (
		<div className={styles.personCard}>
			<span className={styles.availability}>
				<span />
				{CONTACT_MESSAGE.CARD_BADGE}
			</span>
			<div className={styles.avatar} aria-hidden="true">
				{CONTACT_MESSAGE.AVATAR_MARK}
				<span>{CONTACT_MESSAGE.AVATAR_ACCENT}</span>
			</div>
			<h2>{person.name}</h2>
			<p className={styles.role}>{person.role}</p>
			<p className={styles.personIntro}>{CONTACT_MESSAGE.CARD_INTRO}</p>
			{whatsapp && (
				<a
					href={whatsapp}
					target="_blank"
					rel="noopener noreferrer"
					className={styles.directLink}
				>
					<Icon name={ICON_NAME.CHAT} />
					{CONTACT_MESSAGE.WHATSAPP_CHAT}
					<span aria-hidden="true">{CONTACT_MESSAGE.ARROW_EXTERNAL}</span>
				</a>
			)}
			{S.isNotEmpty(person.email) && (
				<a href={mailtoHref(person.email)} className={styles.directLink}>
					<Icon name={ICON_NAME.MAIL} />
					<span className={styles.email}>{person.email}</span>
					<span aria-hidden="true">{CONTACT_MESSAGE.ARROW_EXTERNAL}</span>
				</a>
			)}
			<div className={styles.officeHours}>
				<Icon name={ICON_NAME.CLOCK} />
				<div>
					<span>{CONTACT_MESSAGE.OFFICE_HOURS}</span>
					<p>{person.officeHours}</p>
				</div>
			</div>
		</div>
	);
};
