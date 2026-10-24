import type { TCapabilityKey } from "../_constants/capabilities";
import {
	HUB_POINT,
	NODE_LAYOUT,
	STAGE_SIZE,
	THREAD,
	type TStagePoint,
} from "../_constants/hero-stage";
import { CSS_UNIT } from "../_constants/hero-stage-dom";

export type TArc = {
	center: TStagePoint;
	radius: number;
	startDeg: number;
	endDeg: number;
	path: string;
};

export type TStrands = { blue: string; cyan: string };

const FULL_TURN = 360;
const HALF_TURN = 180;
const DEGREES_PER_RADIAN = HALF_TURN / Math.PI;
const PERCENT = 100;
const SWEEP_POSITIVE = 1;
const SWEEP_NEGATIVE = 0;
const PRECISION = 3;

const round = (value: number): number => Number(value.toFixed(PRECISION));

const toDegrees = (radians: number): number => radians * DEGREES_PER_RADIAN;

const normalizeDelta = (delta: number): number =>
	((((delta + HALF_TURN) % FULL_TURN) + FULL_TURN) % FULL_TURN) - HALF_TURN;

export const shortestTurn = (from: number, to: number): number =>
	from + normalizeDelta(to - from);

export const percentOf = (value: number, total: number): string =>
	`${round((value / total) * PERCENT)}${CSS_UNIT.PERCENT}`;

export const stageUnits = (value: number): number =>
	round((value / STAGE_SIZE.WIDTH) * PERCENT);

export const degrees = (value: number): string =>
	`${round(value)}${CSS_UNIT.DEGREES}`;

export const seconds = (value: number): string =>
	`${round(value)}${CSS_UNIT.SECONDS}`;

const unitNormal = (from: TStagePoint, to: TStagePoint): TStagePoint => {
	const length = Math.hypot(to.x - from.x, to.y - from.y);
	return { x: -(to.y - from.y) / length, y: (to.x - from.x) / length };
};

const offset = (
	point: TStagePoint,
	normal: TStagePoint,
	distance: number,
): TStagePoint => ({
	x: point.x + normal.x * distance,
	y: point.y + normal.y * distance,
});

export const arcBetween = (
	from: TStagePoint,
	to: TStagePoint,
	bow: number,
): TArc => {
	const chord = Math.hypot(to.x - from.x, to.y - from.y);
	const sagitta = chord * bow;
	const radius = ((chord * chord) / 4 + sagitta * sagitta) / (2 * sagitta);
	const normal = unitNormal(from, to);
	const midpoint = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
	const center = offset(midpoint, normal, -(radius - sagitta));
	const startDeg = toDegrees(Math.atan2(from.y - center.y, from.x - center.x));
	const endDeg = shortestTurn(
		startDeg,
		toDegrees(Math.atan2(to.y - center.y, to.x - center.x)),
	);
	const sweep = endDeg > startDeg ? SWEEP_POSITIVE : SWEEP_NEGATIVE;
	return {
		center: { x: round(center.x), y: round(center.y) },
		radius: round(radius),
		startDeg: round(startDeg),
		endDeg: round(endDeg),
		path: `M${round(from.x)} ${round(from.y)}A${round(radius)} ${round(radius)} 0 0 ${sweep} ${round(to.x)} ${round(to.y)}`,
	};
};

export const arcPoint = (arc: TArc, angleDeg: number): TStagePoint => ({
	x: arc.center.x + arc.radius * Math.cos(angleDeg / DEGREES_PER_RADIAN),
	y: arc.center.y + arc.radius * Math.sin(angleDeg / DEGREES_PER_RADIAN),
});

export const threadArc = (key: TCapabilityKey): TArc =>
	arcBetween(HUB_POINT, NODE_LAYOUT[key].point, THREAD.BOW);

export const strandPaths = (key: TCapabilityKey): TStrands => {
	const node = NODE_LAYOUT[key].point;
	const normal = unitNormal(HUB_POINT, node);
	const gap = THREAD.STRAND_OFFSET;
	return {
		blue: arcBetween(
			offset(HUB_POINT, normal, gap),
			offset(node, normal, -gap),
			THREAD.BOW,
		).path,
		cyan: arcBetween(
			offset(HUB_POINT, normal, -gap),
			offset(node, normal, gap),
			THREAD.BOW,
		).path,
	};
};

export const aimDegrees = (key: TCapabilityKey): number => {
	const node = NODE_LAYOUT[key].point;
	return round(
		(toDegrees(Math.atan2(node.x - HUB_POINT.x, HUB_POINT.y - node.y)) +
			FULL_TURN) %
			FULL_TURN,
	);
};
