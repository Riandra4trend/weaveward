import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceProductListing } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceProductPath } from "@/shared/marketplace-routes";
import { StatusPill } from "../../_components/status-pill";
import { PILL_TONE } from "../../_constants/tone";
import { fillTemplate, formatDate } from "../../_utils/format";
import {
	assetStatusLabel,
	productStatusLabel,
	sourceLabel,
} from "../../_utils/labels";
import { assetStatusTone, productStatusTone } from "../../_utils/status-tone";
import styles from "../../marketplace-admin.module.css";
import { fromPriceText } from "../_utils/product-list";
import local from "../products.module.css";
import { ProductThumb } from "./product-thumb";

type TProductTileProps = {
	product: TMarketplaceProductListing;
	categoryName: string;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const ProductTile: FC<TProductTileProps> = (props): ReactElement => (
	<li className={local.tile}>
		<div className={local.tileMedia}>
			<ProductThumb name={props.product.name} src={props.product.thumbnail} />
			{props.product.featured ? (
				<span className={local.tileFeatured}>
					<StatusPill label={M.FEATURED} tone={PILL_TONE.INFO} />
				</span>
			) : null}
		</div>
		<div className={local.tileBody}>
			<h2 className={local.tileTitle}>
				<Link href={adminMarketplaceProductPath(props.product.id)}>
					{props.product.name}
				</Link>
			</h2>
			<p className={styles.mono}>{props.product.slug}</p>
			<p className={styles.muted}>
				{props.categoryName}
				{M.META_SEPARATOR}
				{sourceLabel(props.product.source)}
			</p>
			<div className={local.pills}>
				<StatusPill
					label={productStatusLabel(props.product.status)}
					tone={productStatusTone(props.product.status)}
				/>
				<StatusPill
					label={fillTemplate(M.DESIGN_PILL, {
						status: assetStatusLabel(props.product.figmaStatus),
					})}
					tone={assetStatusTone(props.product.figmaStatus)}
				/>
				<StatusPill
					label={fillTemplate(M.CODE_PILL, {
						status: assetStatusLabel(props.product.sourceStatus),
					})}
					tone={assetStatusTone(props.product.sourceStatus)}
				/>
			</div>
			<div className={local.tileFoot}>
				<span className={local.price}>
					{fromPriceText(props.product.fromPriceIdr)}
				</span>
				<span className={styles.muted}>
					{fillTemplate(M.UPDATED, {
						date: formatDate(props.product.updatedAt),
					})}
				</span>
			</div>
		</div>
	</li>
);
