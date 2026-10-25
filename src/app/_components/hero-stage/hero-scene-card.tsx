import type { CSSProperties, FC, ReactElement, ReactNode } from "react";
import type { TCapabilityKey } from "../../_constants/capabilities";
import {
	LAYER_DEPTH,
	LAYER_TRAVEL,
	NODE_LAYOUT,
	type TNodeLayout,
} from "../../_constants/hero-stage";
import { STAGE_VAR } from "../../_constants/hero-stage-dom";
import { stageUnits } from "../../_utils/hero-geometry";
import styles from "./hero-stage.module.css";

export type THeroSceneCardProps = {
	capability: TCapabilityKey;
	open: boolean;
	children: ReactNode;
};

const EMPTY_ATTRIBUTE = "";

const cardStyle = (layout: TNodeLayout): CSSProperties =>
	({
		[STAGE_VAR.CARD_X]: stageUnits(layout.card.x),
		[STAGE_VAR.CARD_Y]: stageUnits(layout.card.y),
		[STAGE_VAR.TRAVEL]: layout.travel + LAYER_TRAVEL.CARD_EXTRA,
		[STAGE_VAR.Z]: LAYER_DEPTH.CARD,
	}) as CSSProperties;

export const HeroSceneCard: FC<THeroSceneCardProps> = (props): ReactElement => {
	const layout = NODE_LAYOUT[props.capability];
	return (
		<div
			className={styles.cardLayer}
			data-side={layout.side}
			data-open={props.open ? EMPTY_ATTRIBUTE : undefined}
			style={cardStyle(layout)}
			aria-hidden="true"
		>
			<div className={styles.card}>{props.children}</div>
		</div>
	);
};
