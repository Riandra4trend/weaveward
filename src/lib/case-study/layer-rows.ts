import {
	STACK_LAYER,
	STACK_LAYERS,
	type TStackLayer,
	type TStackLayers,
} from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";

export type TStackLayerRow = {
	layer: TStackLayer;
	label: string;
	items: readonly string[];
};

export const stackLayerLabel = (layer: TStackLayer): string =>
	match(layer)
		.with(STACK_LAYER.FRONTEND, (): string => WORK_MESSAGE.STACK_LAYER_FRONTEND)
		.with(STACK_LAYER.BACKEND, (): string => WORK_MESSAGE.STACK_LAYER_BACKEND)
		.with(STACK_LAYER.DATA, (): string => WORK_MESSAGE.STACK_LAYER_DATA)
		.with(STACK_LAYER.AI, (): string => WORK_MESSAGE.STACK_LAYER_AI)
		.with(
			STACK_LAYER.INFRASTRUCTURE,
			(): string => WORK_MESSAGE.STACK_LAYER_INFRASTRUCTURE,
		)
		.exhaustive();

export const stackLayerRows = (
	layers: TStackLayers | undefined,
): readonly TStackLayerRow[] =>
	A.filterMap(
		STACK_LAYERS,
		(layer: TStackLayer): TStackLayerRow | undefined => {
			const items = layers?.[layer] ?? [];
			return A.isEmpty(items)
				? undefined
				: { layer, label: stackLayerLabel(layer), items };
		},
	);
