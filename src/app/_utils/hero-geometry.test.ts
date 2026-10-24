import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	CAPABILITY_KEY,
	CAPABILITY_ORDER,
	nextCapability,
	type TCapabilityKey,
} from "../_constants/capabilities";
import {
	HUB_POINT,
	NODE_LAYOUT,
	THREAD,
	type TStagePoint,
} from "../_constants/hero-stage";
import {
	aimDegrees,
	arcPoint,
	shortestTurn,
	strandPaths,
	threadArc,
} from "./hero-geometry";

const distance = (a: TStagePoint, b: TStagePoint): number =>
	Math.hypot(a.x - b.x, a.y - b.y);

const byName = (a: string, b: string): number => a.localeCompare(b);

describe("hero geometry", (): void => {
	it("draws every thread as an arc from the hub to its node", (): void => {
		A.forEach(CAPABILITY_ORDER, (key: TCapabilityKey): void => {
			const arc = threadArc(key);
			const node = NODE_LAYOUT[key].point;
			expect(distance(arcPoint(arc, arc.startDeg), HUB_POINT)).toBeLessThan(
				0.05,
			);
			expect(distance(arcPoint(arc, arc.endDeg), node)).toBeLessThan(0.05);
			expect(Math.abs(arc.endDeg - arc.startDeg)).toBeLessThan(180);
			const middle = arcPoint(arc, (arc.startDeg + arc.endDeg) / 2);
			const chordMiddle = {
				x: (HUB_POINT.x + node.x) / 2,
				y: (HUB_POINT.y + node.y) / 2,
			};
			expect(distance(middle, chordMiddle)).toBeCloseTo(
				distance(HUB_POINT, node) * THREAD.BOW,
				1,
			);
			expect(strandPaths(key).blue).not.toBe(strandPaths(key).cyan);
		});
	});

	it("aims the hub dot clockwise from straight up", (): void => {
		expect(aimDegrees(CAPABILITY_KEY.AI)).toBeCloseTo(196.7, 0);
		expect(aimDegrees(CAPABILITY_KEY.COMPUTER_VISION)).toBeCloseTo(15.2, 0);
		expect(aimDegrees(CAPABILITY_KEY.MOBILE_APPS)).toBeCloseTo(80, 0);
		expect(shortestTurn(350, 10)).toBe(370);
		expect(shortestTurn(10, 350)).toBe(-10);
	});

	it("visits the six capabilities in a loop", (): void => {
		const visited = A.reduce(
			A.range(1, A.length(CAPABILITY_ORDER) - 1),
			[CAPABILITY_KEY.AI] as readonly TCapabilityKey[],
			(keys: readonly TCapabilityKey[]): readonly TCapabilityKey[] =>
				A.append(keys, nextCapability(A.getUnsafe(keys, A.length(keys) - 1))),
		);
		expect(A.sort([...visited], byName)).toEqual(
			A.sort([...CAPABILITY_ORDER], byName),
		);
		expect(nextCapability(CAPABILITY_KEY.WEB_APPS)).toBe(CAPABILITY_KEY.AI);
	});
});
