import { D } from "@mobily/ts-belt";

export const STACK_LAYER = {
	FRONTEND: "frontend",
	BACKEND: "backend",
	DATA: "data",
	AI: "ai",
	INFRASTRUCTURE: "infrastructure",
} as const;

export type TStackLayer = (typeof STACK_LAYER)[keyof typeof STACK_LAYER];

export const STACK_LAYERS: readonly TStackLayer[] = D.values(STACK_LAYER);

export type TStackLayers = Partial<Record<TStackLayer, string[]>>;

export type TDesignSwatch = { name: string; hex: string; role?: string };
