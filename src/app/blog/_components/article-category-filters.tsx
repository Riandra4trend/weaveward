import { ARTICLE_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TCategoryOption } from "../_utils/filter-articles";
import styles from "../blog.module.css";

export type TArticleCategoryFiltersProps = {
	categories: readonly TCategoryOption[];
	selected: string;
	onSelect: (category: string) => void;
	onClear: () => void;
};

export const ArticleCategoryFilters: FC<TArticleCategoryFiltersProps> = (
	props,
): ReactElement => (
	<fieldset className={styles.filters}>
		<legend className="sr-only">{ARTICLE_MESSAGE.CATEGORY_FILTERS}</legend>
		<button
			type="button"
			className={styles.filter}
			aria-pressed={S.isEmpty(props.selected)}
			onClick={props.onClear}
		>
			{ARTICLE_MESSAGE.ALL_CATEGORIES}
		</button>
		{A.map(
			props.categories,
			(option: TCategoryOption): ReactElement => (
				<button
					key={option.slug}
					type="button"
					className={styles.filter}
					aria-pressed={props.selected === option.slug}
					onClick={(): void => props.onSelect(option.slug)}
				>
					{option.name}
				</button>
			),
		)}
	</fieldset>
);
