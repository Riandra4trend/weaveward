import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import {
	TECH_GROUPS,
	TECH_ITEMS,
	type TTechStackGroup,
} from "@/content/tech-stack";
import { TECH_MESSAGE } from "@/messages";
import { uniqueIcons } from "./marquee-data";
import { MotionToggle } from "./motion-toggle";
import { TechLogoSprite } from "./tech-logo-sprite";
import styles from "./tech-marquee.module.css";
import { TechMarqueeRow } from "./tech-marquee-row";

export const TechMarquee: FC = (): ReactElement => (
	<section className={styles.marquee}>
		<TechLogoSprite icons={uniqueIcons(TECH_ITEMS)} />
		<div className="container">
			<div className={styles.head}>
				<SectionHeading
					eyebrow={TECH_MESSAGE.EYEBROW}
					title={TECH_MESSAGE.TITLE}
					description={TECH_MESSAGE.DESCRIPTION}
				/>
				<MotionToggle />
			</div>
			<div className={styles.rows}>
				{A.map(
					TECH_GROUPS,
					(group: TTechStackGroup): ReactElement => (
						<TechMarqueeRow group={group} key={group.id} />
					),
				)}
			</div>
		</div>
	</section>
);
