import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import type { TFaq } from "@/content/types";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { HOME_DOM_ID, HOME_FAQS } from "../_constants/home";
import styles from "../marketplace-home.module.css";

const HOME = MARKETPLACE_MESSAGE.HOME;

export const HomeFaq: FC = (): ReactElement => (
	<section
		className={`${styles.band} ${styles.bandSoft}`}
		id={HOME_DOM_ID.FAQ}
		aria-label={HOME.FAQ_TITLE}
	>
		<div className={`container ${styles.faqLayout}`}>
			<SectionHeading eyebrow={HOME.FAQ_EYEBROW} title={HOME.FAQ_TITLE} />
			<div className="faq-list">
				{A.map(
					HOME_FAQS,
					(faq: TFaq): ReactElement => (
						<details key={faq.question}>
							<summary>{faq.question}</summary>
							<p>{faq.answer}</p>
						</details>
					),
				)}
			</div>
		</div>
	</section>
);
