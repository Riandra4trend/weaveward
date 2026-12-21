import { A } from "@mobily/ts-belt";
import { describe, expect, it } from "vitest";
import {
	ASSET_STATUS,
	PURCHASE_OPTION,
	type TAssetStatus,
	type TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import type { TProductDeviceCapture } from "@/lib/marketplace/schema/media";
import type { TStorefrontOption } from "@/lib/marketplace/storefront/types";
import { SWATCH_TEXT, swatchContrast } from "./contrast";
import {
	descriptionParagraphs,
	type TFileFormat,
	fileFormats,
	formatFileSize,
} from "./details";
import { productShots, type TProductShot } from "./shots";

const status = (
	option: TPurchaseOption,
	assetStatus: TAssetStatus,
): TStorefrontOption => ({
	option,
	purchasable: false,
	basePriceIdr: null,
	assetStatus,
});

const capture = (
	src: string,
	width: number,
	height: number,
): TProductDeviceCapture => ({ src, width, height });

describe("file details", (): void => {
	it("formats file sizes in decimal units", (): void => {
		expect(formatFileSize(512)).toBe("512 byte");
		expect(formatFileSize(14_500_000)).toBe("14.5 MB");
		expect(formatFileSize(2_000_000_000)).toBe("2 GB");
	});

	it("lists the formats that are offered, with sizes when known", (): void => {
		const formats = fileFormats({
			options: [
				status(PURCHASE_OPTION.DESIGN, ASSET_STATUS.AVAILABLE),
				status(PURCHASE_OPTION.SOURCE, ASSET_STATUS.UNAVAILABLE),
				status(PURCHASE_OPTION.BUNDLE, ASSET_STATUS.UNAVAILABLE),
			],
			designFile: { sizeBytes: 3_200_000, ready: true },
			sourceFile: { sizeBytes: null, ready: false },
		});
		expect(
			A.map(formats, (format: TFileFormat): string => format.label),
		).toEqual([".fig for Figma, 3.2 MB"]);
	});

	it("splits the description into paragraphs", (): void => {
		expect(
			descriptionParagraphs("First.\n\n  \nSecond line\nwraps.\n\n"),
		).toEqual(["First.", "Second line\nwraps."]);
	});
});

describe("swatch contrast", (): void => {
	it("picks the more readable text colour with its ratio", (): void => {
		expect(swatchContrast("#0066fb")).toEqual({
			text: SWATCH_TEXT.LIGHT,
			ratio: 4.8,
		});
		expect(swatchContrast("#fff")).toEqual({
			text: SWATCH_TEXT.DARK,
			ratio: 18.7,
		});
		expect(swatchContrast("#000000ff").text).toBe(SWATCH_TEXT.LIGHT);
	});
});

describe("product shots", (): void => {
	it("orders cover, gallery and page captures without duplicates", (): void => {
		const shots = productShots({
			name: "Harbor",
			thumbnail: "/cover.png",
			gallery: [
				{ src: "/cover.png", alt: "Duplicate" },
				{ src: "/detail.png", alt: "", caption: "Checkout" },
			],
			preview: [
				{
					key: "home",
					name: "Home",
					path: "/",
					laptop: capture("/home-laptop.png", 1440, 5000),
					tablet: capture("/home-tablet.png", 834, 4000),
					mobile: capture("/home-mobile.png", 390, 3000),
				},
			],
		});
		expect(A.map(shots, (shot: TProductShot): string => shot.alt)).toEqual([
			"Harbor cover shot",
			"Harbor shot 2",
			"Harbor, Home page on desktop",
		]);
		expect(A.map(shots, (shot: TProductShot): boolean => shot.tall)).toEqual([
			false,
			false,
			true,
		]);
	});
});
