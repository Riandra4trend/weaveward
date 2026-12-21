"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import styles from "./marketplace-home.module.css";

type TMarketplaceErrorProps = {
	error: unknown;
	retry: () => void;
};

const STOREFRONT = MARKETPLACE_MESSAGE.STOREFRONT;

const MarketplaceError: FC<TMarketplaceErrorProps> = (props): ReactElement => (
	<section className={styles.band}>
		<div className="container">
			<div className={styles.empty} role="alert">
				<h1>{STOREFRONT.LOAD_FAILED_TITLE}</h1>
				<p>{STOREFRONT.LOAD_FAILED_BODY}</p>
				<div className="button-row">
					<button
						type="button"
						className="button button-primary"
						onClick={props.retry}
					>
						{STOREFRONT.RETRY}
					</button>
					<Link
						href={MARKETPLACE_PATH.ROOT}
						className="button button-secondary"
					>
						{STOREFRONT.NAV_HOME}
					</Link>
				</div>
			</div>
		</div>
	</section>
);

export default MarketplaceError;
