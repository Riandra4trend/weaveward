import type { FC, ReactElement } from "react";
import type { TPillTone } from "../_constants/tone";
import { pillToneClass } from "../_utils/tone-class";
import styles from "../marketplace-admin.module.css";

type TStatusPillProps = {
	label: string;
	tone: TPillTone;
};

export const StatusPill: FC<TStatusPillProps> = (props): ReactElement => (
	<span className={`${styles.pill} ${pillToneClass(props.tone)}`}>
		{props.label}
	</span>
);
