import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import type { TStorefrontCategory } from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { marketplaceCatalogPath } from "@/shared/marketplace-routes";
import { HOME_DOM_ID } from "../_constants/home";
import styles from "../marketplace-home.module.css";

export type THomeCategoriesProps = {
	categories: readonly TStorefrontCategory[];
};

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HomeCategories: FC<THomeCategoriesProps> = (
	props,
): ReactElement => (
	<section
		className={styles.band}
		id={HOME_DOM_ID.CATEGORIES}
		aria-label={HOME.CATEGORIES_TITLE}
	>
		<div className="container">
			<SectionHeading
				eyebrow={HOME.CATEGORIES_EYEBROW}
				title={HOME.CATEGORIES_TITLE}
			/>
			<ul className={styles.categories}>
				{A.map(
					props.categories,
					(category: TStorefrontCategory): ReactElement => (
						<li key={category.slug}>
							<Link
								href={marketplaceCatalogPath({ category: category.slug })}
								className={styles.categoryTile}
							>
								<span className={styles.categoryName}>{category.name}</span>
								<span className={styles.categoryCount}>
									{HOME.CATEGORY_COUNT(category.productCount)}
								</span>
								{category.description && (
									<span className={styles.categoryDescription}>
										{category.description}
									</span>
								)}
								<Arrow className={styles.categoryArrow} />
							</Link>
						</li>
					),
				)}
			</ul>
		</div>
	</section>
);
