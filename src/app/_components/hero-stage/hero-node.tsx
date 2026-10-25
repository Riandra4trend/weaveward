import type { CSSProperties, FC, PointerEvent, ReactElement } from "react";
import { Icon } from "@/components/icon";
import {
	CAPABILITY_COPY,
	type TCapabilityKey,
} from "../../_constants/capabilities";
import {
	DEPTH_Z,
	NODE_LAYOUT,
	STAGE_SIZE,
	type TNodeLayout,
} from "../../_constants/hero-stage";
import {
	capabilityDescriptionId,
	STAGE_VAR,
} from "../../_constants/hero-stage-dom";
import { percentOf, seconds } from "../../_utils/hero-geometry";
import styles from "./hero-node.module.css";

export type THeroNodeProps = {
	capability: TCapabilityKey;
	active: boolean;
	pinned: boolean;
	onEnter: (key: TCapabilityKey, pointerType: string) => void;
	onPress: (key: TCapabilityKey, pointerType: string) => void;
	onToggle: (key: TCapabilityKey) => void;
	onFocus: (key: TCapabilityKey) => void;
};

const EMPTY_ATTRIBUTE = "";

const nodeStyle = (layout: TNodeLayout): CSSProperties =>
	({
		[STAGE_VAR.X]: percentOf(layout.point.x, STAGE_SIZE.WIDTH),
		[STAGE_VAR.Y]: percentOf(layout.point.y, STAGE_SIZE.HEIGHT),
		[STAGE_VAR.TRAVEL]: layout.travel,
		[STAGE_VAR.Z]: DEPTH_Z[layout.depth],
		[STAGE_VAR.FLOAT_SECONDS]: seconds(layout.floatSeconds),
		[STAGE_VAR.FLOAT_DELAY]: seconds(layout.floatDelay),
	}) as CSSProperties;

export const HeroNode: FC<THeroNodeProps> = (props): ReactElement => {
	const layout = NODE_LAYOUT[props.capability];
	const copy = CAPABILITY_COPY[props.capability];
	return (
		<div
			className={styles.node}
			data-depth={layout.depth}
			style={nodeStyle(layout)}
		>
			<span className={styles.float}>
				<button
					type="button"
					className={styles.pill}
					data-active={props.active ? EMPTY_ATTRIBUTE : undefined}
					aria-pressed={props.pinned}
					aria-describedby={capabilityDescriptionId(props.capability)}
					onPointerEnter={(event: PointerEvent<HTMLButtonElement>): void =>
						props.onEnter(props.capability, event.pointerType)
					}
					onPointerDown={(event: PointerEvent<HTMLButtonElement>): void =>
						props.onPress(props.capability, event.pointerType)
					}
					onClick={(): void => props.onToggle(props.capability)}
					onFocus={(): void => props.onFocus(props.capability)}
				>
					<Icon name={copy.icon} className={styles.icon} />
					<span className={styles.label}>{copy.label}</span>
				</button>
			</span>
		</div>
	);
};
