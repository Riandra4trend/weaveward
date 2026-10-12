import { Arrow } from "@/components/arrow";
import { Icon } from "@/components/icon";
import { fitCards, type TFitCard } from "@/lib/case-study/fit-cards";
import { contactLink } from "@/lib/case-study/select";
import {
	CASE_STUDY_LINK_KIND,
	type TCaseStudyLinkKind,
	type TCaseStudySection,
} from "@/lib/case-study/types";
import { WORK_MESSAGE } from "@/messages";
import { A, S } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { match } from "ts-pattern";
import { joinHtml } from "../_utils/format";
import styles from "./fit.module.css";
import { HtmlBlock } from "./html-block";

export type TFitSectionProps = {
	section: TCaseStudySection;
};

const kindLabel = (kind: TCaseStudyLinkKind): string =>
	match(kind)
		.with(CASE_STUDY_LINK_KIND.SERVICE, (): string => WORK_MESSAGE.FIT_SERVICE)
		.with(
			CASE_STUDY_LINK_KIND.INDUSTRY,
			(): string => WORK_MESSAGE.FIT_INDUSTRY,
		)
		.with(CASE_STUDY_LINK_KIND.CONTACT, (): string => WORK_MESSAGE.FIT_CONTACT)
		.exhaustive();

export const FitSection: FC<TFitSectionProps> = (props): ReactElement => {
	const section = props.section;
	const cards = fitCards(section.links);
	const contact = contactLink(section.links);
	return (
		<div className={styles.fit}>
			{!S.isEmpty(section.lead) && (
				<HtmlBlock html={section.lead} className={styles.lead} />
			)}
			{A.isNotEmpty(section.blocks) && (
				<HtmlBlock html={joinHtml(section.blocks)} />
			)}
			{A.isNotEmpty(cards) && (
				<ul className={styles.cards}>
					{A.map(
						cards,
						(card: TFitCard): ReactElement => (
							<li key={card.href}>
								<Link href={card.href} className={styles.card}>
									<span className={styles.cardIcon}>
										<Icon name={card.icon} />
									</span>
									<span className={styles.cardText}>
										<span className={styles.cardKind}>
											{kindLabel(card.kind)}
										</span>
										<span className={styles.cardName}>{card.name}</span>
									</span>
									<Arrow className={styles.cardArrow} />
								</Link>
							</li>
						),
					)}
				</ul>
			)}
			{contact !== undefined && (
				<Link
					href={contact.href}
					className={`button button-primary ${styles.contact}`}
				>
					<span className={styles.contactLabel}>{contact.label}</span>
					<Arrow />
				</Link>
			)}
		</div>
	);
};
