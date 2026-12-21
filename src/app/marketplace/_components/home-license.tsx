import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { Eyebrow } from "@/components/eyebrow";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import { HOME_DOM_ID } from "../_constants/home";
import styles from "../marketplace-home.module.css";

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HomeLicense: FC = (): ReactElement => (
	<section
		className={styles.band}
		id={HOME_DOM_ID.LICENSE}
		aria-labelledby={HOME_DOM_ID.LICENSE_TITLE}
	>
		<div className="container">
			<div className={styles.licenseCard}>
				<div>
					<Eyebrow>{HOME.LICENSE_EYEBROW}</Eyebrow>
					<h2 id={HOME_DOM_ID.LICENSE_TITLE}>{HOME.LICENSE_TITLE}</h2>
				</div>
				<div className={styles.licenseBody}>
					<p>{HOME.LICENSE_BODY}</p>
					<Link
						href={MARKETPLACE_PATH.LICENSES}
						className="button button-secondary"
					>
						{HOME.LICENSE_LINK}
						<Arrow />
					</Link>
				</div>
			</div>
		</div>
	</section>
);
