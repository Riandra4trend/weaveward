import type { TDesignSwatch } from "@/content/case-study-types";
import { WORK_MESSAGE } from "@/messages";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { paletteTitleId } from "../_constants/ids";
import styles from "./design.module.css";

export type TPaletteSwatchesProps = {
	sectionId: string;
	swatches: readonly TDesignSwatch[];
};

export const PaletteSwatches: FC<TPaletteSwatchesProps> = (
	props,
): ReactElement => (
	<div className={styles.palette}>
		<h3 id={paletteTitleId(props.sectionId)} className={styles.paletteTitle}>
			{WORK_MESSAGE.DESIGN_PALETTE_TITLE}
		</h3>
		<ul
			className={styles.swatches}
			aria-labelledby={paletteTitleId(props.sectionId)}
		>
			{A.mapWithIndex(
				props.swatches,
				(index: number, swatch: TDesignSwatch): ReactElement => (
					<li key={index} className={styles.swatch}>
						<span
							className={styles.colour}
							style={{ backgroundColor: swatch.hex }}
							aria-hidden
						/>
						<span className={styles.swatchName}>{swatch.name}</span>
						<code className={styles.swatchHex}>{swatch.hex}</code>
						{swatch.role !== undefined && (
							<span className={styles.swatchRole}>{swatch.role}</span>
						)}
					</li>
				),
			)}
		</ul>
	</div>
);
