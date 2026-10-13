import {
	STACK_LAYERS,
	type TStackLayer,
	type TStackLayers,
} from "@/content/case-study-types";
import { A, D, S } from "@mobily/ts-belt";
import { record, strings } from "./fields";

const NO_LAYERS: TStackLayers = {};

const layerItems = (value: unknown): string[] => [
	...A.uniq(A.filter(A.map(strings(value), S.trim), S.isNotEmpty)),
];

export const stackLayers = (value: unknown): TStackLayers | undefined => {
	const source = record(value);
	const layers = A.reduce(
		STACK_LAYERS,
		NO_LAYERS,
		(collected: TStackLayers, layer: TStackLayer): TStackLayers => {
			const items = layerItems(source[layer]);
			return A.isEmpty(items) ? collected : { ...collected, [layer]: items };
		},
	);
	return D.isEmpty(layers) ? undefined : layers;
};
