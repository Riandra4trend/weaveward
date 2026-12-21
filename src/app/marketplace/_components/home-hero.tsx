import { A } from "@mobily/ts-belt";
import Form from "next/form";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { formatIdr } from "@/components/marketplace/format-idr";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	MARKETPLACE_CATALOG_PARAM,
	MARKETPLACE_PATH,
} from "@/shared/marketplace-routes";
import { HOME_DOM_ID, HOME_OFFERS, type THomeOffer } from "../_constants/home";
import styles from "../marketplace-home.module.css";

export type THomeHeroProps = {
	total: number;
	priceFloorIdr: number | null;
};

const HOME = MARKETPLACE_MESSAGE.HOME;
const SEARCH_TYPE = "search";

export const HomeHero: FC<THomeHeroProps> = (props): ReactElement => (
	<section className={styles.hero} aria-labelledby={HOME_DOM_ID.TITLE}>
		<div className="container">
			<Breadcrumbs
				items={[{ label: HOME.BREADCRUMB }]}
				path={MARKETPLACE_PATH.ROOT}
			/>
			<div className={styles.heroGrid}>
				<div className={styles.heroCopy}>
					<Eyebrow>{HOME.EYEBROW}</Eyebrow>
					<h1 id={HOME_DOM_ID.TITLE}>{HOME.TITLE}</h1>
					<p className={styles.heroLead}>{HOME.LEAD}</p>
					{props.total > 0 && (
						<>
							<Form
								action={MARKETPLACE_PATH.CATALOG}
								className={styles.search}
								role={SEARCH_TYPE}
							>
								<label htmlFor={HOME_DOM_ID.SEARCH} className="sr-only">
									{HOME.SEARCH_LABEL}
								</label>
								<input
									id={HOME_DOM_ID.SEARCH}
									name={MARKETPLACE_CATALOG_PARAM.QUERY}
									type={SEARCH_TYPE}
									placeholder={HOME.SEARCH_PLACEHOLDER}
									className={styles.searchInput}
									enterKeyHint={SEARCH_TYPE}
								/>
								<button
									type="submit"
									className={`button button-primary ${styles.searchButton}`}
								>
									{HOME.SEARCH_SUBMIT}
								</button>
							</Form>
							<p className={styles.heroFacts}>
								<span>{HOME.COUNT_LINE(props.total)}</span>
								{props.priceFloorIdr !== null && (
									<span>{HOME.FROM_LINE(formatIdr(props.priceFloorIdr))}</span>
								)}
								<Link href={MARKETPLACE_PATH.CATALOG} className="text-link">
									{HOME.BROWSE_ALL}
									<Arrow />
								</Link>
							</p>
						</>
					)}
				</div>
				<ul className={styles.offers} aria-label={HOME.OFFER_LABEL}>
					{A.mapWithIndex(
						HOME_OFFERS,
						(index: number, offer: THomeOffer): ReactElement => (
							<li key={offer.title} className={styles.offer}>
								<span className={styles.offerIndex} aria-hidden="true">
									{index + 1}
								</span>
								<div>
									<h2 className={styles.offerTitle}>{offer.title}</h2>
									<p>{offer.body}</p>
								</div>
							</li>
						),
					)}
				</ul>
			</div>
		</div>
	</section>
);
