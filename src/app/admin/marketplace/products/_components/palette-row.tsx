"use client";

import type { ChangeEvent, FC, ReactElement } from "react";
import type { TProductPaletteSwatch } from "@/lib/marketplace";
import { PRODUCT_LIMIT } from "@/lib/marketplace/constants";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	FormField,
	type TFormFieldControl,
} from "../../_components/form-field";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { INPUT_TYPE } from "../_constants/input";
import { PRODUCT_FIELD, SWATCH_FIELD } from "../_constants/product-field";
import type { TPaletteEditor } from "../_hooks/use-palette-editor";
import { fieldError, type TFieldErrors } from "../_utils/field-errors";
import { pickerHex } from "../_utils/palette";
import local from "../products.module.css";
import { TextField } from "./text-field";

type TPaletteRowProps = {
	swatch: TProductPaletteSwatch;
	index: number;
	editor: TPaletteEditor;
	errors: TFieldErrors;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;

export const PaletteRow: FC<TPaletteRowProps> = (props): ReactElement => {
	const position = { index: props.index + 1 };
	const error = (field: string): string | null =>
		fieldError(props.errors, PRODUCT_FIELD.PALETTE, props.index, field);
	return (
		<fieldset className={`${styles.fieldset} ${local.swatch}`}>
			<legend className={styles.label}>
				<span
					className={local.swatchChip}
					style={{ background: pickerHex(props.swatch.hex) }}
					aria-hidden="true"
				/>
				{fillTemplate(M.PALETTE_ROW, position)}
			</legend>
			<div className={local.swatchFields}>
				<TextField
					label={M.SWATCH_NAME}
					value={props.swatch.name}
					onChange={(name: string): void =>
						props.editor.change(props.index, { name })
					}
					error={error(SWATCH_FIELD.NAME)}
					maxLength={PRODUCT_LIMIT.NAME_MAX}
					required
				/>
				<FormField label={M.SWATCH_PICKER}>
					{(field: TFormFieldControl): ReactElement => (
						<input
							id={field.id}
							className={local.picker}
							type={INPUT_TYPE.COLOR}
							value={pickerHex(props.swatch.hex)}
							onChange={(event: ChangeEvent<HTMLInputElement>): void =>
								props.editor.change(props.index, { hex: event.target.value })
							}
						/>
					)}
				</FormField>
				<TextField
					label={M.SWATCH_HEX}
					value={props.swatch.hex}
					onChange={(hex: string): void =>
						props.editor.change(props.index, { hex })
					}
					error={error(SWATCH_FIELD.HEX)}
					spellCheck={false}
				/>
				<TextField
					label={M.SWATCH_ROLE}
					placeholder={M.SWATCH_ROLE_PLACEHOLDER}
					value={props.swatch.role ?? ""}
					onChange={(role: string): void =>
						props.editor.change(props.index, { role })
					}
					error={error(SWATCH_FIELD.ROLE)}
					maxLength={PRODUCT_LIMIT.CAPTION_MAX}
				/>
			</div>
			<div className={styles.actions}>
				<button
					type="button"
					className={styles.buttonDanger}
					onClick={(): void => props.editor.remove(props.index)}
				>
					{fillTemplate(M.REMOVE_SWATCH, position)}
				</button>
			</div>
		</fieldset>
	);
};
