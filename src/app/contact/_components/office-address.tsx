import type { FC, ReactElement } from "react";
import { CONTACT_MESSAGE } from "@/messages";
import { mapsSearchUrl } from "../_utils/links";
import styles from "../contact.module.css";

export type TOfficeAddressProps = {
	address: string;
};

export const OfficeAddress: FC<TOfficeAddressProps> = (props): ReactElement => (
	<div className={styles.address}>
		<h3>{CONTACT_MESSAGE.OFFICE_TITLE}</h3>
		<p>{props.address}</p>
		<a
			href={mapsSearchUrl(props.address)}
			target="_blank"
			rel="noopener noreferrer"
		>
			{CONTACT_MESSAGE.OFFICE_MAP_LINK} {CONTACT_MESSAGE.ARROW_EXTERNAL}
		</a>
	</div>
);
