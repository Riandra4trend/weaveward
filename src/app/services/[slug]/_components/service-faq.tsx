import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import type { TFaq } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";

export type TServiceFaqProps = {
	faqs: readonly TFaq[];
};

export const ServiceFaq: FC<TServiceFaqProps> = (props): ReactElement => (
	<section className="section section-soft">
		<div className="container split-layout">
			<SectionHeading
				eyebrow={SERVICE_MESSAGE.FAQ_EYEBROW}
				title={SERVICE_MESSAGE.FAQ_TITLE}
				description={SERVICE_MESSAGE.FAQ_DESCRIPTION}
			/>
			<div className="faq-list">
				{A.map(
					props.faqs,
					(faq: TFaq): ReactElement => (
						<details className="faq-item" key={faq.question}>
							<summary>{faq.question}</summary>
							<p>{faq.answer}</p>
						</details>
					),
				)}
			</div>
		</div>
	</section>
);
