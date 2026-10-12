import { A, D, type Option } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	TECH_ICON,
	TECH_ITEMS,
	type TTechIcon,
	type TTechItem,
} from "@/content/tech-stack";
import { uniqueIcons } from "./marquee-data";
import { TECH_ICONS } from "./tech-icons";

describe("TECH_ICONS", () => {
	it("maps every icon key to the simple-icons entry with the same slug", (): void => {
		A.forEach(D.values(TECH_ICON), (icon: TTechIcon): void => {
			expect(TECH_ICONS[icon].slug).toBe(icon);
			expect(TECH_ICONS[icon].path).not.toBe("");
		});
	});

	it("covers every icon a listed technology uses", (): void => {
		const used = A.filterMap(
			TECH_ITEMS,
			(item: TTechItem): Option<TTechIcon> => item.icon,
		);
		expect(
			A.every(
				used,
				(icon: TTechIcon): boolean => TECH_ICONS[icon] !== undefined,
			),
		).toBe(true);
		expect(A.length(uniqueIcons(TECH_ITEMS))).toBe(A.length(A.uniq(used)));
	});
});
