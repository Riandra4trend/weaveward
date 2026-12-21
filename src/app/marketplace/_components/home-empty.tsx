import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Eyebrow } from "@/components/eyebrow";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import { HOME_DOM_ID } from "../_constants/home";
import styles from "../marketplace-home.module.css";

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HomeEmpty: FC = (): ReactElement => (
	<section
		className={styles.band}
		id={HOME_DOM_ID.EMPTY}
		aria-labelledby={HOME_DOM_ID.EMPTY_TITLE}
	>
		<div className="container">
			<div className={styles.empty}>
				<Eyebrow>{HOME.EMPTY_EYEBROW}</Eyebrow>
				<h2 id={HOME_DOM_ID.EMPTY_TITLE}>{HOME.EMPTY_TITLE}</h2>
				<p>{HOME.EMPTY_BODY}</p>
				<div className="button-row">
					<Link href={ROUTE.WORK} className="button button-primary">
						{HOME.EMPTY_PRIMARY}
					</Link>
					<Link href={ROUTE.CONTACT} className="button button-secondary">
						{HOME.EMPTY_SECONDARY}
					</Link>
				</div>
			</div>
		</div>
	</section>
);
