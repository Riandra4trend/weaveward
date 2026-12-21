"use client";

import { A } from "@mobily/ts-belt";
import type { ChangeEvent, FC, ReactElement } from "react";
import type { TCatalogFilter } from "@/lib/marketplace/constants/catalog";
import {
	type TCatalogState,
	toggleCatalogFilter,
} from "@/lib/marketplace/storefront/catalog-query";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_CATALOG_PARAM } from "@/shared/marketplace-routes";
import {
	FILTER_GROUPS,
	FILTER_LABEL,
	PRICE_STEP_IDR,
	type TFilterGroup,
} from "../_constants/catalog";
import type { TCatalogPatch } from "../_hooks/use-catalog-browser";
import { controlId, priceFromInput, visibleCategories } from "../_utils/panel";
import styles from "../catalog.module.css";

export type TFilterPanelProps = {
	draft: TCatalogState;
	categories: readonly TStorefrontCategory[];
	idPrefix: string;
	named: boolean;
	onSelect: (patch: TCatalogPatch) => void;
	onStage: (patch: TCatalogPatch) => void;
	onApplyPrice?: () => void;
};

const BROWSE = MARKETPLACE_MESSAGE.BROWSE;
const CHECKBOX = "checkbox";
const NUMBER = "number";
const NUMERIC = "numeric";
const EMPTY_VALUE = "";
const MIN_KEY = "min";
const MAX_KEY = "max";
const CATEGORY_KEY = "category";

export const FilterPanel: FC<TFilterPanelProps> = (props): ReactElement => {
	const name = (param: string): string | undefined =>
		props.named ? param : undefined;
	return (
		<div className={styles.panel}>
			{A.map(
				FILTER_GROUPS,
				(group: TFilterGroup): ReactElement => (
					<fieldset key={group.legend} className={styles.group}>
						<legend className={styles.legend}>{group.legend}</legend>
						{A.map(
							group.filters,
							(filter: TCatalogFilter): ReactElement => (
								<label
									key={filter}
									htmlFor={controlId(props.idPrefix, filter)}
									className={styles.check}
								>
									<input
										id={controlId(props.idPrefix, filter)}
										type={CHECKBOX}
										name={name(MARKETPLACE_CATALOG_PARAM.FILTER)}
										value={filter}
										checked={A.includes(props.draft.filters, filter)}
										onChange={(): void =>
											props.onSelect({
												filters: toggleCatalogFilter(
													props.draft.filters,
													filter,
												),
											})
										}
									/>
									<span>{FILTER_LABEL[filter]}</span>
								</label>
							),
						)}
					</fieldset>
				),
			)}
			<div className={styles.group}>
				<label
					htmlFor={controlId(props.idPrefix, CATEGORY_KEY)}
					className={styles.legend}
				>
					{BROWSE.GROUP_CATEGORY}
				</label>
				<select
					id={controlId(props.idPrefix, CATEGORY_KEY)}
					name={name(MARKETPLACE_CATALOG_PARAM.CATEGORY)}
					className={styles.select}
					value={props.draft.categorySlug ?? EMPTY_VALUE}
					onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
						props.onSelect({ categorySlug: event.target.value || null })
					}
				>
					<option value={EMPTY_VALUE}>{BROWSE.CATEGORY_ANY}</option>
					{A.map(
						visibleCategories(props.categories, props.draft.categorySlug),
						(category: TStorefrontCategory): ReactElement => (
							<option key={category.slug} value={category.slug}>
								{BROWSE.CATEGORY_OPTION(category.name, category.productCount)}
							</option>
						),
					)}
				</select>
			</div>
			<fieldset className={styles.group}>
				<legend className={styles.legend}>{BROWSE.GROUP_PRICE}</legend>
				<div className={styles.priceRow}>
					<label htmlFor={controlId(props.idPrefix, MIN_KEY)}>
						<span>{BROWSE.PRICE_MIN}</span>
						<input
							id={controlId(props.idPrefix, MIN_KEY)}
							type={NUMBER}
							inputMode={NUMERIC}
							min={0}
							step={PRICE_STEP_IDR}
							name={name(MARKETPLACE_CATALOG_PARAM.MIN_PRICE)}
							className={styles.input}
							value={props.draft.minPriceIdr ?? EMPTY_VALUE}
							onChange={(event: ChangeEvent<HTMLInputElement>): void =>
								props.onStage({
									minPriceIdr: priceFromInput(event.target.value),
								})
							}
						/>
					</label>
					<label htmlFor={controlId(props.idPrefix, MAX_KEY)}>
						<span>{BROWSE.PRICE_MAX}</span>
						<input
							id={controlId(props.idPrefix, MAX_KEY)}
							type={NUMBER}
							inputMode={NUMERIC}
							min={0}
							step={PRICE_STEP_IDR}
							name={name(MARKETPLACE_CATALOG_PARAM.MAX_PRICE)}
							className={styles.input}
							value={props.draft.maxPriceIdr ?? EMPTY_VALUE}
							onChange={(event: ChangeEvent<HTMLInputElement>): void =>
								props.onStage({
									maxPriceIdr: priceFromInput(event.target.value),
								})
							}
						/>
					</label>
				</div>
				<p className={styles.hint}>{BROWSE.PRICE_HINT}</p>
				{props.onApplyPrice && (
					<button
						type="button"
						className={`button button-secondary ${styles.applyPrice}`}
						onClick={props.onApplyPrice}
					>
						{BROWSE.FILTERS_APPLY}
					</button>
				)}
			</fieldset>
		</div>
	);
};
