import { Breadcrumbs } from "@/components/breadcrumbs";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import styles from "../licenses.module.css";

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

export const LicensesHero: FC = (): ReactElement => (
	<section className={`page-hero ${styles.hero}`}>
		<div className="container">
			<Breadcrumbs
				items={[
					{
						label: MARKETPLACE_MESSAGE.STOREFRONT.NAV_HOME,
						href: MARKETPLACE_PATH.ROOT,
					},
					{ label: LICENSES.BREADCRUMB },
				]}
				path={MARKETPLACE_PATH.LICENSES}
			/>
			<p className="eyebrow">{LICENSES.EYEBROW}</p>
			<h1>{LICENSES.TITLE}</h1>
			<p>{LICENSES.INTRO}</p>
			<div className="button-row">
				<Link className="button button-primary" href={MARKETPLACE_PATH.CATALOG}>
					{LICENSES.CATALOG_LINK}
				</Link>
			</div>
		</div>
	</section>
);
