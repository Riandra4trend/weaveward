"use client";

import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { formatIdr } from "@/components/marketplace/format-idr";
import { cn } from "@/lib/utils";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { OPTION_BLOCK_LABEL } from "../_constants/option-block-label";
import { PRODUCT_DOM_ID, RADIO_NAME, scopedDomId } from "../_constants/product";
import type { TPurchaseState } from "../_hooks/use-purchase";
import type { TOptionChoice } from "../_utils/purchase";
import styles from "./purchase.module.css";

export type TOptionPickerProps = {
	purchase: TPurchaseState;
};

const PRODUCT = MARKETPLACE_MESSAGE.PRODUCT;

export const OptionPicker: FC<TOptionPickerProps> = (props): ReactElement => (
	<fieldset className={styles.fieldset}>
		<legend className={styles.legend}>{PRODUCT.OPTION_LEGEND}</legend>
		<div className={styles.choices}>
			{A.map(
				props.purchase.optionChoices,
				(choice: TOptionChoice): ReactElement => {
					const excludes = PRODUCT.OPTION_EXCLUDES[choice.option];
					const hintId = scopedDomId(PRODUCT_DOM_ID.OPTION_HINT, choice.option);
					return (
						<label
							key={choice.option}
							className={cn(
								styles.choice,
								choice.block !== null && styles.choiceDisabled,
							)}
						>
							<input
								type="radio"
								name={RADIO_NAME.OPTION}
								value={choice.option}
								className={styles.radio}
								checked={props.purchase.option === choice.option}
								disabled={choice.block !== null}
								aria-describedby={hintId}
								onChange={(): void =>
									props.purchase.selectOption(choice.option)
								}
							/>
							<span className={styles.choiceBody}>
								<span className={styles.choiceHead}>
									<span className={styles.choiceName}>
										{PRODUCT.OPTION_NAME[choice.option]}
									</span>
									{choice.priceIdr !== null && (
										<span className={styles.choicePrice}>
											{formatIdr(choice.priceIdr)}
										</span>
									)}
								</span>
								<span id={hintId} className={styles.choiceHint}>
									<span className={styles.included}>
										<span className="sr-only">{PRODUCT.INCLUDED}</span>
										{PRODUCT.OPTION_INCLUDES[choice.option]}
									</span>
									{excludes !== null && (
										<span className={styles.excluded}>
											<span className="sr-only">{PRODUCT.EXCLUDED}</span>
											{excludes}
										</span>
									)}
									{choice.block !== null && (
										<span className={styles.blocked}>
											{OPTION_BLOCK_LABEL[choice.block]}
										</span>
									)}
								</span>
							</span>
						</label>
					);
				},
			)}
		</div>
	</fieldset>
);
