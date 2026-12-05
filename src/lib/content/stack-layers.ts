import {
	STACK_LAYERS,
	type TStackLayer,
	type TStackLayers,
} from "@/content/case-study-types";
import { A, D } from "@mobily/ts-belt";
import { record, uniqueTrimmed } from "./fields";

const NO_LAYERS: TStackLayers = {};

export const stackLayers = (value: unknown): TStackLayers | undefined => {
	const source = record(value);
	const layers = A.reduce(
		STACK_LAYERS,
		NO_LAYERS,
		(collected: TStackLayers, layer: TStackLayer): TStackLayers => {
			const items = uniqueTrimmed(source[layer]);
			return A.isEmpty(items) ? collected : { ...collected, [layer]: items };
		},
	);
	return D.isEmpty(layers) ? undefined : layers;
};
