import { A, pipe, S } from "@mobily/ts-belt";
import type {
	TProductGalleryImage,
	TProductPreview,
} from "@/lib/marketplace/schema/media";
import type { TStorefrontProduct } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { SHOT_SIZE } from "../_constants/product";

export type TProductShot = {
	src: string;
	alt: string;
	caption: string | null;
	width: number;
	height: number;
	tall: boolean;
};

export type TShotSource = Pick<
	TStorefrontProduct,
	"name" | "thumbnail" | "gallery" | "preview"
>;

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

const sizedShot = (
	src: string,
	alt: string,
	caption: string | null,
): TProductShot => ({
	src,
	alt,
	caption,
	width: SHOT_SIZE.WIDTH,
	height: SHOT_SIZE.HEIGHT,
	tall: false,
});

export const productShots = (product: TShotSource): readonly TProductShot[] => {
	const cover =
		product.thumbnail === null
			? []
			: [
					sizedShot(
						product.thumbnail,
						PRODUCT.SHOT_COVER_ALT(product.name),
						null,
					),
				];
	const gallery = A.mapWithIndex(
		product.gallery,
		(index: number, image: TProductGalleryImage): TProductShot =>
			sizedShot(
				image.src,
				S.isEmpty(S.trim(image.alt))
					? PRODUCT.SHOT_GALLERY_ALT(product.name, index + 1)
					: image.alt,
				image.caption ?? null,
			),
	);
	const pages = A.map(
		product.preview,
		(page: TProductPreview): TProductShot => ({
			src: page.laptop.src,
			alt: PRODUCT.SHOT_PAGE_ALT(product.name, page.name),
			caption: page.name,
			width: page.laptop.width,
			height: page.laptop.height,
			tall: page.laptop.height / page.laptop.width > SHOT_SIZE.TALL_RATIO,
		}),
	);
	return pipe(
		A.concatMany([cover, gallery, pages]),
		A.uniqBy((shot: TProductShot): string => shot.src),
	);
};
