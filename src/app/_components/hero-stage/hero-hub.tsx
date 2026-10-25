import { A } from "@mobily/ts-belt";
import type { CSSProperties, FC, ReactElement } from "react";
import { HOME_MESSAGE } from "@/messages";
import type { TCapabilityKey } from "../../_constants/capabilities";
import {
	HUB_ORBITS,
	LAYER_DEPTH,
	ORBIT_TONE,
	type THubOrbit,
} from "../../_constants/hero-stage";
import {
	BRAND_MARK,
	STAGE_VAR,
	VIEW_BOX,
} from "../../_constants/hero-stage-dom";
import { degrees, seconds, stageUnits } from "../../_utils/hero-geometry";
import styles from "./hero-hub.module.css";

export type THeroHubProps = {
	active: TCapabilityKey;
	aim: number;
};

const EMPTY_ATTRIBUTE = "";
const HUB_STYLE = { [STAGE_VAR.Z]: LAYER_DEPTH.HUB } as CSSProperties;
const BACK_SWEEP = 0;
const FRONT_SWEEP = 1;

const orbitHalf = (orbit: THubOrbit, sweep: number): string =>
	`M${-orbit.rx} 0A${orbit.rx} ${orbit.ry} 0 0 ${sweep} ${orbit.rx} 0`;

const orbitClass = (orbit: THubOrbit): string =>
	orbit.tone === ORBIT_TONE.CYAN ? styles.orbitCyan : styles.orbitBlue;

const cometStyle = (orbit: THubOrbit): CSSProperties =>
	({
		[STAGE_VAR.TILT]: degrees(orbit.tilt),
		[STAGE_VAR.SQUASH]: orbit.ry / orbit.rx,
		[STAGE_VAR.ORBIT_RADIUS]: stageUnits(orbit.rx),
		[STAGE_VAR.SECONDS]: seconds(orbit.seconds),
	}) as CSSProperties;

type TOrbitLayerProps = { front: boolean };

const OrbitLayer: FC<TOrbitLayerProps> = (props): ReactElement => (
	<>
		<svg
			className={`${styles.centered} ${styles.orbits}`}
			viewBox={VIEW_BOX.HUB}
			aria-hidden="true"
		>
			{A.map(
				HUB_ORBITS,
				(orbit: THubOrbit): ReactElement => (
					<g key={orbit.tone} transform={`rotate(${orbit.tilt})`}>
						<path
							className={orbitClass(orbit)}
							d={orbitHalf(orbit, props.front ? FRONT_SWEEP : BACK_SWEEP)}
						/>
					</g>
				),
			)}
		</svg>
		{A.map(
			HUB_ORBITS,
			(orbit: THubOrbit): ReactElement => (
				<span
					key={orbit.tone}
					className={styles.comet}
					data-tone={orbit.tone}
					data-front={props.front ? EMPTY_ATTRIBUTE : undefined}
					data-reverse={orbit.reverse ? EMPTY_ATTRIBUTE : undefined}
					style={cometStyle(orbit)}
				>
					<span className={styles.spinner}>
						<span className={styles.dash} />
					</span>
				</span>
			),
		)}
	</>
);

export const HeroHub: FC<THeroHubProps> = (props): ReactElement => (
	<div className={styles.hubLayer} style={HUB_STYLE}>
		<div className={`${styles.centered} ${styles.glow}`} />
		<div className={`${styles.centered} ${styles.glow} ${styles.glowCyan}`} />
		<OrbitLayer front={false} />
		<div className={`${styles.centered} ${styles.core}`}>
			<svg className={styles.mark} viewBox={VIEW_BOX.MARK} aria-hidden="true">
				<path
					className={styles.markCyan}
					d={BRAND_MARK.CYAN}
					strokeWidth={BRAND_MARK.CYAN_WIDTH}
				/>
				<path
					className={styles.markBlue}
					d={BRAND_MARK.BLUE}
					strokeWidth={BRAND_MARK.BLUE_WIDTH}
				/>
			</svg>
			<span className={styles.hidden}>{HOME_MESSAGE.HERO_STAGE.HUB_NAME}</span>
		</div>
		<OrbitLayer front />
		<div className={`${styles.centered} ${styles.halo}`} />
		<span
			className={styles.aim}
			style={{ [STAGE_VAR.AIM]: degrees(props.aim) } as CSSProperties}
		/>
		<span
			key={props.active}
			className={`${styles.centered} ${styles.ripple}`}
		/>
	</div>
);
