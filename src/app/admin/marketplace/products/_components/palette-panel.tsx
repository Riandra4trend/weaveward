"use client";

import { A, D } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TProductPaletteSwatch } from "@/lib/marketplace";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import { PRODUCT_FIELD } from "../_constants/product-field";
import { usePaletteEditor } from "../_hooks/use-palette-editor";
import type { TProductPanelProps } from "../_utils/panel-props";
import { PaletteRow } from "./palette-row";
import { Panel } from "./panel";

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const PalettePanel: FC<TProductPanelProps> = (props): ReactElement => {
	const editor = usePaletteEditor(props.form);
	const listError = D.get(props.errors, PRODUCT_FIELD.PALETTE);
	return (
		<Panel title={M.PALETTE_TITLE} lead={M.PALETTE_LEAD}>
			{A.isEmpty(props.form.values.palette) ? (
				<p className={styles.muted}>{M.PALETTE_EMPTY}</p>
			) : (
				A.mapWithIndex(
					props.form.values.palette,
					(index: number, swatch: TProductPaletteSwatch): ReactElement => (
						<PaletteRow
							key={index}
							swatch={swatch}
							index={index}
							editor={editor}
							errors={props.errors}
						/>
					),
				)
			)}
			{listError ? (
				<p className={styles.fieldError} role="alert">
					{listError}
				</p>
			) : null}
			<div className={styles.actions}>
				<button
					type="button"
					className={styles.buttonSecondary}
					onClick={editor.add}
				>
					{M.ADD_SWATCH}
				</button>
			</div>
		</Panel>
	);
};
