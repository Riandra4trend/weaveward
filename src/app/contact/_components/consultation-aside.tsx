import { S } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { formattedAddress } from "@/content/site";
import { CONTACT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import styles from "../contact.module.css";
import { ConsultationCard } from "./consultation-card";
import { NextSteps } from "./next-steps";
import { OfficeAddress } from "./office-address";

export const ConsultationAside: FC = (): ReactElement => {
	const address = formattedAddress();
	return (
		<aside className={styles.aside}>
			<ConsultationCard />
			<NextSteps />
			{S.isNotEmpty(address) && <OfficeAddress address={address} />}
			<p className={styles.explore}>
				{CONTACT_MESSAGE.EXPLORE_PROMPT}{" "}
				<Link href={ROUTE.SERVICES}>
					{CONTACT_MESSAGE.EXPLORE_LINK}{" "}
					<span aria-hidden="true">{CONTACT_MESSAGE.ARROW_FORWARD}</span>
				</Link>
			</p>
		</aside>
	);
};
