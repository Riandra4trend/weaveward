"use client";

import { A } from "@mobily/ts-belt";
import type { CSSProperties, FC, ReactElement, ReactNode } from "react";
import { HOME_MESSAGE } from "@/messages";
import {
	CAPABILITY_ORDER,
	type TCapabilityKey,
} from "../../_constants/capabilities";
import {
	LAYER_TRAVEL,
	NODE_DEPTH,
	NODE_LAYOUT,
	type TNodeDepth,
} from "../../_constants/hero-stage";
import { STAGE_VAR } from "../../_constants/hero-stage-dom";
import { useHeroStage } from "../../_hooks/use-hero-stage";
import { HeroHub } from "./hero-hub";
import { HeroNode } from "./hero-node";
import { HeroPulse } from "./hero-pulse";
import { HeroReadout } from "./hero-readout";
import { HeroSceneCard } from "./hero-scene-card";
import styles from "./hero-stage.module.css";
import { HeroThreads } from "./hero-threads";

export type THeroScenes = Readonly<Record<TCapabilityKey, ReactNode>>;

export type THeroStageProps = {
	scenes: THeroScenes;
};

const EMPTY_ATTRIBUTE = "";

const travelStyle = (travel: number): CSSProperties =>
	({ [STAGE_VAR.TRAVEL]: travel }) as CSSProperties;

const keysAtDepth = (depth: TNodeDepth): readonly TCapabilityKey[] =>
	A.filter(
		CAPABILITY_ORDER,
		(key: TCapabilityKey): boolean => NODE_LAYOUT[key].depth === depth,
	);

export const HeroStage: FC<THeroStageProps> = (props): ReactElement => {
	const stage = useHeroStage();
	const nodesAt = (depth: TNodeDepth): readonly ReactElement[] =>
		A.map(
			keysAtDepth(depth),
			(key: TCapabilityKey): ReactElement => (
				<HeroNode
					key={key}
					capability={key}
					active={stage.active === key}
					pinned={stage.pinned === key}
					onEnter={stage.enter}
					onPress={stage.press}
					onToggle={stage.toggle}
					onFocus={stage.focus}
				/>
			),
		);
	return (
		<section
			ref={stage.rootRef}
			className={styles.block}
			aria-label={HOME_MESSAGE.HERO_STAGE.LABEL}
			data-active={stage.active}
			data-paused={stage.paused ? EMPTY_ATTRIBUTE : undefined}
			onPointerLeave={stage.leave}
			onBlur={stage.blur}
			onKeyDown={stage.keyDown}
		>
			<div className={styles.stage}>
				<div className={styles.lattice} />
				<div className={styles.layer} style={travelStyle(LAYER_TRAVEL.GROUND)}>
					<div className={styles.ground} />
					<div className={styles.reflection} />
				</div>
				<div className={styles.vignette} />
				<div className={styles.layer} style={travelStyle(LAYER_TRAVEL.THREADS)}>
					<HeroThreads active={stage.active} />
					{A.mapWithIndex(
						CAPABILITY_ORDER,
						(index: number, key: TCapabilityKey): ReactElement => (
							<HeroPulse
								key={key}
								capability={key}
								index={index}
								active={stage.active === key}
							/>
						),
					)}
				</div>
				{nodesAt(NODE_DEPTH.FAR)}
				<HeroHub active={stage.active} aim={stage.aim} />
				{nodesAt(NODE_DEPTH.MID)}
				{nodesAt(NODE_DEPTH.NEAR)}
			</div>
			<HeroReadout active={stage.active} live={stage.live} />
			{A.map(
				CAPABILITY_ORDER,
				(key: TCapabilityKey): ReactElement => (
					<HeroSceneCard key={key} capability={key} open={stage.active === key}>
						{props.scenes[key]}
					</HeroSceneCard>
				),
			)}
		</section>
	);
};
