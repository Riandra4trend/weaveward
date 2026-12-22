import Image from "next/image";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceCartItem } from "@/components/marketplace/cart/cart-items";
import { formatIdr } from "@/components/marketplace/format-idr";
import { OPTION_LABEL } from "@/components/marketplace/option-labels";
import type { TQuoteLine } from "@/lib/marketplace/checkout/price-cart";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceProductPath } from "@/shared/marketplace-routes";
import styles from "../cart.module.css";
import { QuantityStepper } from "./quantity-stepper";

type TCartLineProps = {
	item: TMarketplaceCartItem;
	line: TQuoteLine | null;
	onQuantity: (quantity: number) => void;
	onRemove: () => void;
};

const COPY = MARKETPLACE_MESSAGE.CART;
const THUMB_SIZES = "(max-width: 800px) 88px, 128px";

export const CartLine: FC<TCartLineProps> = (props): ReactElement => {
	const name = props.line?.productName ?? props.item.slug;
	return (
		<li className={styles.line}>
			<Link
				href={marketplaceProductPath(props.item.slug)}
				className={styles.thumb}
				tabIndex={-1}
				aria-hidden="true"
			>
				{props.line?.thumbnail ? (
					<Image
						src={props.line.thumbnail}
						alt=""
						fill
						sizes={THUMB_SIZES}
						loading="lazy"
						unoptimized
						className={styles.thumbImage}
					/>
				) : null}
			</Link>
			<div className={styles.lineBody}>
				<h2 className={styles.lineName}>
					<Link href={marketplaceProductPath(props.item.slug)}>{name}</Link>
				</h2>
				<p className={styles.lineMeta}>
					<span>{OPTION_LABEL[props.item.option]}</span>
					<span>
						{COPY.LICENSE(props.line?.licenseName ?? props.item.license)}
					</span>
				</p>
				{props.line && props.line.issue === null ? (
					<p className={styles.unitPrice}>
						{COPY.UNIT_PRICE(formatIdr(props.line.unitPriceIdr))}
					</p>
				) : null}
				{props.line?.issue ? (
					<p className={styles.lineIssue} role="alert">
						{props.line.issue}
					</p>
				) : null}
				<div className={styles.lineControls}>
					<div className={styles.quantityGroup}>
						<span className={styles.quantityLabel}>{COPY.QUANTITY}</span>
						<QuantityStepper
							name={name}
							quantity={props.item.quantity}
							onChange={props.onQuantity}
						/>
					</div>
					<button
						type="button"
						className={styles.textButton}
						aria-label={COPY.REMOVE_LABEL(name)}
						onClick={props.onRemove}
					>
						{COPY.REMOVE}
					</button>
				</div>
			</div>
			<p className={styles.lineTotal}>
				{props.line && props.line.issue === null
					? formatIdr(props.line.lineTotalIdr)
					: ""}
			</p>
		</li>
	);
};
