import { STACK_LAYER } from "@/content/case-study-types";
import { D } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { stackLayers } from "./stack-layers";

describe("stackLayers", (): void => {
	it("keeps the five known layers in canonical order", (): void => {
		const layers = stackLayers({
			infrastructure: ["Docker Compose"],
			ai: ["ONNX Runtime"],
			data: ["PostgreSQL"],
			backend: ["FastAPI"],
			frontend: ["React", "TypeScript"],
		});
		expect(layers).toEqual({
			[STACK_LAYER.FRONTEND]: ["React", "TypeScript"],
			[STACK_LAYER.BACKEND]: ["FastAPI"],
			[STACK_LAYER.DATA]: ["PostgreSQL"],
			[STACK_LAYER.AI]: ["ONNX Runtime"],
			[STACK_LAYER.INFRASTRUCTURE]: ["Docker Compose"],
		});
		expect(D.keys(layers ?? {})).toEqual([
			STACK_LAYER.FRONTEND,
			STACK_LAYER.BACKEND,
			STACK_LAYER.DATA,
			STACK_LAYER.AI,
			STACK_LAYER.INFRASTRUCTURE,
		]);
	});

	it("ignores unknown layer keys", (): void => {
		expect(
			stackLayers({
				frontend: ["React"],
				mobile: ["Flutter"],
				Backend: ["FastAPI"],
			}),
		).toEqual({ [STACK_LAYER.FRONTEND]: ["React"] });
	});

	it("omits empty layers and drops blank, duplicate and non-text entries", (): void => {
		expect(
			stackLayers({
				frontend: [],
				backend: "FastAPI",
				data: ["", "   "],
				ai: [" PyTorch ", "PyTorch", 7, null],
				infrastructure: null,
			}),
		).toEqual({ [STACK_LAYER.AI]: ["PyTorch"] });
	});

	it("returns nothing when no layer survives or the field is not a mapping", (): void => {
		expect(stackLayers({ frontend: [], mobile: ["Flutter"] })).toBeUndefined();
		expect(stackLayers(undefined)).toBeUndefined();
		expect(stackLayers(["React"])).toBeUndefined();
		expect(stackLayers("React")).toBeUndefined();
	});
});
