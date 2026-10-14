import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import { TECH_ITEMS, type TTechItem } from "@/content/tech-stack";
import { findTechItem } from "./find-tech-item";

const nameOf = (stackName: string): string | undefined =>
	findTechItem(stackName)?.name;

const namesOf = (item: TTechItem): readonly string[] => [
	item.name,
	...(item.aliases ?? []),
];

describe("findTechItem", () => {
	it("resolves every listed technology by its own name and aliases", (): void => {
		A.forEach(TECH_ITEMS, (item: TTechItem): void => {
			A.forEach(namesOf(item), (name: string): void => {
				expect(findTechItem(name)).toBe(item);
			});
		});
	});

	it("matches case-study stack names that combine or qualify a technology", (): void => {
		expect(nameOf("PostgreSQL + pgvector")).toBe("PostgreSQL");
		expect(nameOf("PostgreSQL + PostGIS")).toBe("PostgreSQL");
		expect(nameOf("PGlite (PostgreSQL)")).toBe("PostgreSQL");
		expect(nameOf("Docker Compose")).toBe("Docker");
		expect(nameOf("fastembed + ONNX Runtime")).toBe("ONNX Runtime");
		expect(nameOf("Cloudflare Workers")).toBe("Cloudflare");
		expect(nameOf("Cloudflare D1")).toBe("Cloudflare");
		expect(nameOf("SQLite edge outbox")).toBe("SQLite");
		expect(nameOf("tesseract.js")).toBe("Tesseract OCR");
		expect(nameOf("ChromaDB")).toBe("Chroma");
		expect(nameOf("Llama")).toBe("Meta Llama");
		expect(nameOf("zod")).toBe("Zod");
		expect(nameOf("Next.js 16")).toBe("Next.js");
		expect(nameOf("Radix UI Slot")).toBe("Radix UI");
		expect(nameOf("pnpm workspaces")).toBe("pnpm");
		expect(nameOf("NATS JetStream")).toBe("NATS");
	});

	it("prefers the most specific technology", (): void => {
		expect(nameOf("React Native")).toBe("React Native");
		expect(nameOf("React Router")).toBe("React Router");
		expect(nameOf("React")).toBe("React");
		expect(nameOf("Go")).toBe("Go");
	});

	it("returns undefined for technologies that are not listed", (): void => {
		const unknown = [
			"TanStack Router",
			"Uvicorn",
			"GoRules ZEN",
			"Torchvision",
			"RapidOCR",
			"WebSockets",
			"BM25 retrieval",
			"Web Speech API",
			"",
		];
		expect(
			A.filter(
				unknown,
				(name: string): boolean => findTechItem(name) !== undefined,
			),
		).toEqual([]);
	});

	it("lists every technology once", (): void => {
		const names = A.map(TECH_ITEMS, (item: TTechItem): string => item.name);
		expect(A.uniq(names)).toEqual(names);
	});
});
