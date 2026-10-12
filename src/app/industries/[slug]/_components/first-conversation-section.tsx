import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { INDUSTRY_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

const CONVERSATION_QUESTIONS: readonly string[] = [
	INDUSTRY_MESSAGE.CONVERSATION_DIFFICULT,
	INDUSTRY_MESSAGE.CONVERSATION_PEOPLE,
	INDUSTRY_MESSAGE.CONVERSATION_SYSTEMS,
	INDUSTRY_MESSAGE.CONVERSATION_IMPROVEMENT,
];

export const FirstConversationSection: FC = (): ReactElement => (
	<section className="section">
		<div className="container split-layout">
			<SectionHeading
				eyebrow={INDUSTRY_MESSAGE.CONVERSATION_EYEBROW}
				title={INDUSTRY_MESSAGE.CONVERSATION_TITLE}
				description={INDUSTRY_MESSAGE.CONVERSATION_DESCRIPTION}
			/>
			<div className="detail-card">
				<h3>{INDUSTRY_MESSAGE.CONVERSATION_CARD_TITLE}</h3>
				<ul className="plain-list">
					{A.map(
						CONVERSATION_QUESTIONS,
						(question: string): ReactElement => (
							<li key={question}>{question}</li>
						),
					)}
				</ul>
				<Link href={ROUTE.CONTACT} className="text-link">
					{INDUSTRY_MESSAGE.CONVERSATION_LINK} <Arrow />
				</Link>
			</div>
		</div>
	</section>
);
