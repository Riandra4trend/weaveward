import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import local from "../products.module.css";

type TProductThumbProps = {
	name: string;
	src: string | null;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;
const THUMB_WIDTH = 400;
const THUMB_HEIGHT = 300;
const LAZY = "lazy";
const ASYNC = "async";

export const ProductThumb: FC<TProductThumbProps> = (props): ReactElement =>
	props.src ? (
		// biome-ignore lint/performance/noImgElement: thumbnails are owner media paths or https URLs on any host, and next.config defines no image loader patterns for them
		<img
			className={`${styles.thumb} ${local.tileImage}`}
			src={props.src}
			alt={fillTemplate(M.THUMBNAIL_ALT, { name: props.name })}
			width={THUMB_WIDTH}
			height={THUMB_HEIGHT}
			loading={LAZY}
			decoding={ASYNC}
		/>
	) : (
		<div className={local.tilePlaceholder}>{M.NO_THUMBNAIL}</div>
	);
