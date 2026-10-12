import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Icon } from "@/components/icon";
import { CONTACT_CHANNELS, type TContactChannelInfo } from "@/content/site";
import { ICON_NAME } from "@/content/types";
import { CONTACT_MESSAGE } from "@/messages";
import { EMAIL_CHANNELS_HEADING_ID } from "../_constants/links";
import { mailtoHref } from "../_utils/links";
import styles from "./email-channels.module.css";

export const EmailChannels: FC = (): ReactElement => (
	<section
		className={styles.channels}
		aria-labelledby={EMAIL_CHANNELS_HEADING_ID}
	>
		<div className="container">
			<div className={styles.intro}>
				<p className="eyebrow">{CONTACT_MESSAGE.CHANNELS_EYEBROW}</p>
				<h2 id={EMAIL_CHANNELS_HEADING_ID}>{CONTACT_MESSAGE.CHANNELS_TITLE}</h2>
				<p className={styles.description}>
					{CONTACT_MESSAGE.CHANNELS_DESCRIPTION}
				</p>
			</div>
			<ul className={styles.list}>
				{A.map(
					CONTACT_CHANNELS,
					(channel: TContactChannelInfo): ReactElement => (
						<li key={channel.channel} className={styles.channel}>
							<span className={styles.icon}>
								<Icon name={ICON_NAME.MAIL} />
							</span>
							<h3>{channel.label}</h3>
							<p>{channel.description}</p>
							<a href={mailtoHref(channel.email)} className={styles.mailLink}>
								{channel.email}
							</a>
						</li>
					),
				)}
			</ul>
		</div>
	</section>
);
