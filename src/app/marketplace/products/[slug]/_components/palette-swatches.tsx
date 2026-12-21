import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TProductPaletteSwatch } from "@/lib/marketplace/schema/media";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { SWATCH_TEXT, swatchContrast } from "../_utils/contrast";
import styles from "./details.module.css";

export type TPaletteSwatchesProps = {
	swatches: readonly TProductPaletteSwatch[];
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const PaletteSwatches: FC<TPaletteSwatchesProps> = (
	props,
): ReactElement => (
	<div className={styles.block}>
		<h3 className={styles.blockTitle}>{PRODUCT.PALETTE_TITLE}</h3>
		<ul className={styles.swatches}>
			{A.mapWithIndex(
				props.swatches,
				(index: number, swatch: TProductPaletteSwatch): ReactElement => {
					const contrast = swatchContrast(swatch.hex);
					const light = contrast.text === SWATCH_TEXT.LIGHT;
					return (
						<li key={`${swatch.hex}-${index}`} className={styles.swatch}>
							<span
								className={cn(
									styles.colour,
									light ? styles.colourLight : styles.colourDark,
								)}
								style={{ backgroundColor: swatch.hex }}
								aria-hidden="true"
							>
								{PRODUCT.PALETTE_SAMPLE}
							</span>
							<span className={styles.swatchName}>{swatch.name}</span>
							<code className={styles.swatchHex}>{swatch.hex}</code>
							{swatch.role && (
								<span className={styles.swatchRole}>{swatch.role}</span>
							)}
							<span className={styles.swatchContrast}>
								{PRODUCT.CONTRAST(
									light ? PRODUCT.CONTRAST_LIGHT : PRODUCT.CONTRAST_DARK,
									String(contrast.ratio),
								)}
							</span>
						</li>
					);
				},
			)}
		</ul>
	</div>
);
