import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { ordinalLabel } from "@/components/company-page/ordinal-label";
import { SectionHeading } from "@/components/section-heading";
import type { TTitledText } from "@/content/types";
import { ABOUT_MESSAGE } from "@/messages";

export const AboutValues: FC = (): ReactElement => (
	<section className="section section-soft">
		<div className="container">
			<SectionHeading
				eyebrow={ABOUT_MESSAGE.VALUES_EYEBROW}
				title={ABOUT_MESSAGE.VALUES_TITLE}
				description={ABOUT_MESSAGE.VALUES_DESCRIPTION}
			/>
			<div className="grid-2">
				{A.mapWithIndex(
					ABOUT_MESSAGE.VALUES,
					(index: number, value: TTitledText): ReactElement => (
						<div className="detail-card" key={value.title}>
							<span className="number-label">{ordinalLabel(index)}</span>
							<h3>{value.title}</h3>
							<p>{value.body}</p>
						</div>
					),
				)}
			</div>
		</div>
	</section>
);
