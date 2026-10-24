import type { CSSProperties, FC, ReactElement } from "react";
import type { TCapabilityKey } from "../../_constants/capabilities";
import { PULSE, STAGE_SIZE } from "../../_constants/hero-stage";
import { STAGE_VAR } from "../../_constants/hero-stage-dom";
import {
	degrees,
	percentOf,
	seconds,
	stageUnits,
	type TArc,
	threadArc,
} from "../../_utils/hero-geometry";
import styles from "./hero-pulse.module.css";

export type THeroPulseProps = {
	capability: TCapabilityKey;
	index: number;
	active: boolean;
};

const EMPTY_ATTRIBUTE = "";

const tailOffset = (arc: TArc, back: boolean): number =>
	arc.endDeg > arc.startDeg !== back ? PULSE.TAIL_BEHIND : PULSE.TAIL_AHEAD;

const pulseStyle = (arc: TArc, index: number, back: boolean): CSSProperties =>
	({
		[STAGE_VAR.X]: percentOf(arc.center.x, STAGE_SIZE.WIDTH),
		[STAGE_VAR.Y]: percentOf(arc.center.y, STAGE_SIZE.HEIGHT),
		[STAGE_VAR.START_ANGLE]: degrees(arc.startDeg),
		[STAGE_VAR.END_ANGLE]: degrees(arc.endDeg),
		[STAGE_VAR.RADIUS]: stageUnits(arc.radius),
		[STAGE_VAR.DELAY]: seconds(-index * PULSE.STAGGER_SECONDS),
		[STAGE_VAR.TAIL]: tailOffset(arc, back),
	}) as CSSProperties;

export const HeroPulse: FC<THeroPulseProps> = (props): ReactElement => {
	const arc = threadArc(props.capability);
	const on = props.active ? EMPTY_ATTRIBUTE : undefined;
	return (
		<>
			<span
				className={styles.pulse}
				data-on={on}
				style={pulseStyle(arc, props.index, false)}
			>
				<span className={styles.tail} />
				<span className={styles.dot} />
			</span>
			<span
				className={styles.pulse}
				data-return={EMPTY_ATTRIBUTE}
				data-on={on}
				style={pulseStyle(arc, props.index, true)}
			>
				<span className={styles.tail} />
				<span className={styles.dot} />
			</span>
		</>
	);
};
