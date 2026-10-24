import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import {
	CAPABILITY_ORDER,
	type TCapabilityKey,
} from "../../_constants/capabilities";
import {
	HUB_POINT,
	NODE_LAYOUT,
	ORBIT_TONE,
	STRAND_OPACITY,
	type TOrbitTone,
} from "../../_constants/hero-stage";
import {
	GRADIENT_UNITS,
	svgUrl,
	threadGradientId,
	VIEW_BOX,
} from "../../_constants/hero-stage-dom";
import { strandPaths, threadArc } from "../../_utils/hero-geometry";
import styles from "./hero-threads.module.css";

export type THeroThreadsProps = {
	active: TCapabilityKey;
};

const EMPTY_ATTRIBUTE = "";
const PRESERVE = "none";
const NEAR_OFFSET = 0;
const FAR_OFFSET = 1;

type TThreadGradientProps = {
	capability: TCapabilityKey;
	tone: TOrbitTone;
	near: number;
	far: number;
};

const ThreadGradient: FC<TThreadGradientProps> = (props): ReactElement => {
	const node = NODE_LAYOUT[props.capability].point;
	const stopClass =
		props.tone === ORBIT_TONE.BLUE ? styles.blueStop : styles.cyanStop;
	return (
		<linearGradient
			id={threadGradientId(props.capability, props.tone)}
			gradientUnits={GRADIENT_UNITS.USER_SPACE}
			x1={HUB_POINT.x}
			y1={HUB_POINT.y}
			x2={node.x}
			y2={node.y}
		>
			<stop
				className={stopClass}
				offset={NEAR_OFFSET}
				stopOpacity={props.near}
			/>
			<stop className={stopClass} offset={FAR_OFFSET} stopOpacity={props.far} />
		</linearGradient>
	);
};

export const HeroThreads: FC<THeroThreadsProps> = (props): ReactElement => (
	<svg
		className={styles.threads}
		viewBox={VIEW_BOX.STAGE}
		preserveAspectRatio={PRESERVE}
		aria-hidden="true"
	>
		<defs>
			{A.map(
				CAPABILITY_ORDER,
				(key: TCapabilityKey): ReactElement => (
					<ThreadGradient
						key={key}
						capability={key}
						tone={ORBIT_TONE.BLUE}
						near={STRAND_OPACITY.BLUE_NEAR}
						far={STRAND_OPACITY.BLUE_FAR}
					/>
				),
			)}
			{A.map(
				CAPABILITY_ORDER,
				(key: TCapabilityKey): ReactElement => (
					<ThreadGradient
						key={key}
						capability={key}
						tone={ORBIT_TONE.CYAN}
						near={STRAND_OPACITY.CYAN_NEAR}
						far={STRAND_OPACITY.CYAN_FAR}
					/>
				),
			)}
		</defs>
		{A.map(CAPABILITY_ORDER, (key: TCapabilityKey): ReactElement => {
			const strands = strandPaths(key);
			return (
				<g
					key={key}
					data-on={props.active === key ? EMPTY_ATTRIBUTE : undefined}
				>
					<path className={styles.glow} d={threadArc(key).path} />
					<path
						className={styles.blue}
						d={strands.blue}
						stroke={svgUrl(threadGradientId(key, ORBIT_TONE.BLUE))}
					/>
					<path
						className={styles.cyan}
						d={strands.cyan}
						stroke={svgUrl(threadGradientId(key, ORBIT_TONE.CYAN))}
					/>
				</g>
			);
		})}
	</svg>
);
