import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TAccountPurchase } from "@/lib/marketplace/account/types";
import styles from "../sections.module.css";
import { PurchaseCard } from "./purchase-card";

export type TPurchaseSectionProps = {
	id: string;
	title: string;
	description: string;
	howToTitle: string;
	howToSteps: readonly string[];
	empty: string;
	purchases: readonly TAccountPurchase[];
};

export const PurchaseSection: FC<TPurchaseSectionProps> = (
	props,
): ReactElement => (
	<section className={styles.section} aria-labelledby={props.id}>
		<div className={styles.sectionIntro}>
			<div>
				<h2 id={props.id} className={styles.sectionTitle}>
					{props.title}
				</h2>
				<p className={styles.sectionDescription}>{props.description}</p>
			</div>
			<div className={styles.howTo}>
				<p className={styles.howToTitle}>{props.howToTitle}</p>
				<ol className={styles.howToSteps}>
					{A.map(
						props.howToSteps,
						(step: string): ReactElement => (
							<li key={step}>{step}</li>
						),
					)}
				</ol>
			</div>
		</div>
		{A.isEmpty(props.purchases) ? (
			<p className={styles.sectionEmpty}>{props.empty}</p>
		) : (
			<div className={styles.purchaseGrid}>
				{A.map(
					props.purchases,
					(purchase: TAccountPurchase): ReactElement => (
						<PurchaseCard key={purchase.entitlementId} purchase={purchase} />
					),
				)}
			</div>
		)}
	</section>
);
