"use client";

import { type FC, type ReactElement, useId } from "react";
import type {
	TMarketplacePrice,
	TMarketplaceProduct,
	TMarketplaceRelease,
	TProductGalleryImage,
	TProductPreview,
} from "@/lib/marketplace";
import { PRODUCT_STATUS } from "@/lib/marketplace/constants";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import styles from "../../marketplace-admin.module.css";
import { useProductEditor } from "../_hooks/use-product-editor";
import type { TCategoryOption } from "../_utils/options";
import type { TPublishGuard } from "../_utils/readiness";
import local from "../products.module.css";
import { CatalogPanel } from "./catalog-panel";
import { CopyPanel } from "./copy-panel";
import { FilesPanel } from "./files-panel";
import { GalleryPanel } from "./gallery-panel";
import { LinksPanel } from "./links-panel";
import { PalettePanel } from "./palette-panel";
import { PreviewsPanel } from "./previews-panel";
import { PricesPanel } from "./prices-panel";
import { ReleasesPanel } from "./releases-panel";
import { ReviewPanel } from "./review-panel";
import { SaveAlert } from "./save-alert";
import { SaveBar } from "./save-bar";
import { StatusPanel } from "./status-panel";
import { ThumbnailPanel } from "./thumbnail-panel";

type TProductEditorProps = {
	product: TMarketplaceProduct;
	prices: TMarketplacePrice[];
	releases: TMarketplaceRelease[];
	categories: TCategoryOption[];
	guard: TPublishGuard;
};

export const ProductEditor: FC<TProductEditorProps> = (props): ReactElement => {
	const formId = useId();
	const editor = useProductEditor(props.product, props.prices);
	const form = editor.form;
	const errors = editor.request.fields;
	return (
		<div className={styles.stack}>
			<SaveAlert
				alert={editor.request.alert}
				fields={errors}
				alertRef={editor.request.alertRef}
			/>
			<div className={styles.split}>
				<div className={styles.stack}>
					<form
						id={formId}
						className={styles.stack}
						onSubmit={editor.save}
						noValidate
					>
						<CopyPanel form={form} errors={errors} />
						<CatalogPanel
							form={form}
							errors={errors}
							categories={props.categories}
						/>
						<ThumbnailPanel
							productId={props.product.id}
							value={form.values.thumbnail}
							onChange={(thumbnail: string | null): void =>
								form.update({ thumbnail })
							}
						/>
						<GalleryPanel
							productId={props.product.id}
							value={form.values.gallery}
							onChange={(gallery: TProductGalleryImage[]): void =>
								form.update({ gallery })
							}
						/>
						<PreviewsPanel
							productId={props.product.id}
							value={form.values.preview}
							onChange={(preview: TProductPreview[]): void =>
								form.update({ preview })
							}
						/>
						<PalettePanel form={form} errors={errors} />
						<LinksPanel form={form} errors={errors} />
						<ReviewPanel form={form} errors={errors} />
					</form>
					<FilesPanel product={props.product} />
					<ReleasesPanel
						productId={props.product.id}
						releases={props.releases}
					/>
				</div>
				<div className={`${styles.stack} ${local.side}`}>
					<SaveBar
						formId={formId}
						busy={editor.request.busy}
						dirty={form.dirty}
						success={editor.request.success}
						storefrontHref={
							props.product.status === PRODUCT_STATUS.PUBLISHED
								? marketplaceProductPath(props.product.slug)
								: null
						}
					/>
					<StatusPanel form={form} errors={errors} guard={props.guard} />
					<PricesPanel form={form} errors={errors} />
				</div>
			</div>
		</div>
	);
};
