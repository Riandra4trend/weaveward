import { A } from "@mobily/ts-belt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { FC, ReactElement } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import {
	loadStorefrontProductPage,
	scheduleProductView,
} from "@/lib/marketplace/storefront";
import { marketplaceProductJsonLd } from "@/lib/seo/schema/marketplace-product";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_PATH,
	marketplaceProductPath,
} from "@/shared/marketplace-routes";
import { DevicePreview } from "./_components/device-preview";
import { ProductDetails } from "./_components/product-details";
import { ProductHeader } from "./_components/product-header";
import styles from "./_components/product.module.css";
import { PurchaseArea } from "./_components/purchase-area";
import { PurchaseUnavailable } from "./_components/purchase-unavailable";
import { RelatedProducts } from "./_components/related-products";
import { ShotGallery } from "./_components/shot-gallery";
import { productMetadata } from "./_utils/product-metadata";
import { canPurchase } from "./_utils/purchase";
import { productShots } from "./_utils/shots";

type TProductParams = {
	slug: string;
};

type TProductPageProps = {
	params: Promise<TProductParams>;
};

const STOREFRONT = MARKETPLACE_MESSAGE.STOREFRONT;

export const generateMetadata = async (
	props: TProductPageProps,
): Promise<Metadata> => {
	await connection();
	const params = await props.params;
	const page = await loadStorefrontProductPage(params.slug);
	return page ? productMetadata(page.product) : {};
};

const ProductPage: FC<TProductPageProps> = async (
	props,
): Promise<ReactElement> => {
	await connection();
	const params = await props.params;
	const page = await loadStorefrontProductPage(params.slug);
	if (!page) notFound();
	scheduleProductView(params.slug);
	const product = page.product;
	const [firstShot, ...otherShots] = productShots(product);
	const [firstPage, ...otherPages] = product.preview;
	return (
		<>
			<JsonLd data={marketplaceProductJsonLd(product, page.licenses)} />
			<div className={styles.page}>
				<div className="container">
					<Breadcrumbs
						items={[
							{ label: STOREFRONT.NAV_HOME, href: MARKETPLACE_PATH.ROOT },
							{ label: STOREFRONT.NAV_BROWSE, href: MARKETPLACE_PATH.CATALOG },
							{ label: product.name },
						]}
						path={marketplaceProductPath(product.slug)}
					/>
					<ProductHeader product={product} />
					<div className={styles.layout}>
						<div className={styles.galleryArea}>
							{firstShot === undefined ? (
								<p className={styles.noShots}>
									{MARKETPLACE_MESSAGE.PRODUCT.GALLERY_EMPTY}
								</p>
							) : (
								<ShotGallery shots={[firstShot, ...otherShots]} />
							)}
						</div>
						<div className={styles.panelArea}>
							{canPurchase(product.options, page.licenses) ? (
								<PurchaseArea
									slug={product.slug}
									options={product.options}
									licenses={page.licenses}
								/>
							) : (
								<PurchaseUnavailable />
							)}
						</div>
						{firstPage !== undefined && (
							<div className={styles.previewArea}>
								<DevicePreview
									name={product.name}
									previews={[firstPage, ...otherPages]}
								/>
							</div>
						)}
						<div className={styles.detailsArea}>
							<ProductDetails product={product} />
						</div>
					</div>
				</div>
			</div>
			{A.isNotEmpty(page.related) && <RelatedProducts cards={page.related} />}
		</>
	);
};

export default ProductPage;
