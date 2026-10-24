import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import {
	CAPABILITY_COPY,
	CAPABILITY_ORDER,
	type TCapabilityKey,
} from "../../_constants/capabilities";
import {
	ARIA_LIVE,
	capabilityDescriptionId,
} from "../../_constants/hero-stage-dom";
import styles from "./hero-stage.module.css";

export type THeroReadoutProps = {
	active: TCapabilityKey;
	live: boolean;
};

const EMPTY_ATTRIBUTE = "";

export const HeroReadout: FC<THeroReadoutProps> = (props): ReactElement => (
	<div
		className={styles.readout}
		aria-live={props.live ? ARIA_LIVE.POLITE : undefined}
	>
		{A.map(CAPABILITY_ORDER, (key: TCapabilityKey): ReactElement => {
			const copy = CAPABILITY_COPY[key];
			return (
				<p
					key={key}
					id={capabilityDescriptionId(key)}
					className={styles.row}
					data-open={props.active === key ? EMPTY_ATTRIBUTE : undefined}
				>
					<span className={styles.dot} />
					<strong className={styles.title}>{copy.title}</strong>
					{copy.body}
					<Link className={styles.link} href={copy.href}>
						{copy.link} <Arrow />
					</Link>
				</p>
			);
		})}
	</div>
);
