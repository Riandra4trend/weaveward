import { describe, expect, it } from "vitest";
import { CMS_MEDIA_MIME } from "@/lib/cms/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ADMIN_UPLOAD_KIND, ADMIN_UPLOAD_LIMIT } from "./constants";
import {
	isPublicMediaKey,
	productAssetKey,
	productImageKey,
} from "./media-key";
import {
	assetRejection,
	detectImage,
	fileExtension,
	isFigmaFile,
	isZipArchive,
	sizeRejection,
} from "./upload-validation";

const MESSAGE = MARKETPLACE_MESSAGE.ADMIN_ERROR;
const PNG = Uint8Array.from(
	Buffer.from(
		"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+XhioAAAAASUVORK5CYII=",
		"base64",
	),
);
const ZIP = Uint8Array.from([0x50, 0x4b, 0x03, 0x04, 20, 0, 0, 0]);
const EMPTY_ZIP = Uint8Array.from([0x50, 0x4b, 0x05, 0x06, 0, 0, 0, 0]);
const FIG = new TextEncoder().encode("fig-kiwi\u0000\u0000\u0000\u0000");
const TEXT = new TextEncoder().encode("PK but not really a zip");

describe("upload validation", (): void => {
	it("recognises zip and fig signatures", (): void => {
		expect(isZipArchive(ZIP)).toBe(true);
		expect(isZipArchive(EMPTY_ZIP)).toBe(false);
		expect(isZipArchive(TEXT)).toBe(false);
		expect(isZipArchive(new Uint8Array(2))).toBe(false);
		expect(isFigmaFile(FIG)).toBe(true);
		expect(isFigmaFile(ZIP)).toBe(true);
		expect(isFigmaFile(PNG)).toBe(false);
	});

	it("reads the lowercase extension", (): void => {
		expect(fileExtension("Design.FIG")).toBe("fig");
		expect(fileExtension("archive.tar.zip")).toBe("zip");
		expect(fileExtension("README")).toBe("");
	});

	it("checks extension, size and content per asset kind", (): void => {
		expect(
			assetRejection(ADMIN_UPLOAD_KIND.SOURCE, "site.zip", ZIP),
		).toBeNull();
		expect(
			assetRejection(ADMIN_UPLOAD_KIND.DESIGN, "site.fig", FIG),
		).toBeNull();
		expect(assetRejection(ADMIN_UPLOAD_KIND.SOURCE, "site.fig", ZIP)).toBe(
			MESSAGE.UPLOAD_SOURCE_EXTENSION,
		);
		expect(assetRejection(ADMIN_UPLOAD_KIND.DESIGN, "site.zip", FIG)).toBe(
			MESSAGE.UPLOAD_DESIGN_EXTENSION,
		);
		expect(assetRejection(ADMIN_UPLOAD_KIND.SOURCE, "site.zip", TEXT)).toBe(
			MESSAGE.UPLOAD_SOURCE_CONTENT,
		);
		expect(assetRejection(ADMIN_UPLOAD_KIND.DESIGN, "site.fig", PNG)).toBe(
			MESSAGE.UPLOAD_DESIGN_CONTENT,
		);
		expect(
			assetRejection(ADMIN_UPLOAD_KIND.SOURCE, "site.zip", new Uint8Array()),
		).toBe(MESSAGE.UPLOAD_EMPTY);
	});

	it("enforces the size limits", (): void => {
		const max = ADMIN_UPLOAD_LIMIT.ASSET_MAX_BYTES;
		expect(max).toBe(95 * 1024 * 1024);
		expect(sizeRejection(max, max)).toBeNull();
		expect(sizeRejection(max + 1, max)).toBe(MESSAGE.UPLOAD_TOO_LARGE_ASSET);
		expect(
			sizeRejection(
				ADMIN_UPLOAD_LIMIT.IMAGE_MAX_BYTES + 1,
				ADMIN_UPLOAD_LIMIT.IMAGE_MAX_BYTES,
			),
		).toBe(MESSAGE.UPLOAD_TOO_LARGE_IMAGE);
		expect(sizeRejection(0, max)).toBe(MESSAGE.UPLOAD_EMPTY);
	});

	it("accepts images only when the bytes match the declared type", (): void => {
		expect(detectImage(PNG, CMS_MEDIA_MIME.PNG)).toEqual({
			extension: "png",
			contentType: CMS_MEDIA_MIME.PNG,
			size: PNG.length,
		});
		expect(detectImage(PNG, CMS_MEDIA_MIME.JPEG)).toBeNull();
		expect(detectImage(ZIP, CMS_MEDIA_MIME.PNG)).toBeNull();
	});

	it("keeps public media and private files apart", (): void => {
		const image = productImageKey(
			"demo-shop",
			ADMIN_UPLOAD_KIND.GALLERY,
			"png",
			1,
		);
		const design = productAssetKey(
			"demo-shop",
			ADMIN_UPLOAD_KIND.DESIGN,
			"fig",
			1,
		);
		expect(image).toMatch(
			/^media\/products\/demo-shop\/gallery-1-[a-f0-9]{8}\.png$/,
		);
		expect(isPublicMediaKey(image)).toBe(true);
		expect(isPublicMediaKey(design)).toBe(false);
		expect(isPublicMediaKey("media/../products/x.fig")).toBe(false);
		expect(isPublicMediaKey("media/products/UPPER.png")).toBe(false);
	});
});
