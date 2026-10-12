import type { FC, ReactElement } from "react";
import { SectionHeading } from "@/components/section-heading";
import { TechStackGrid } from "@/components/tech-marquee/tech-stack-grid";
import { TECH_MESSAGE } from "@/messages";

export const AboutToolbox: FC = (): ReactElement => (
	<section className="section section-soft">
		<div className="container">
			<SectionHeading
				eyebrow={TECH_MESSAGE.EYEBROW}
				title={TECH_MESSAGE.TITLE}
				description={TECH_MESSAGE.DESCRIPTION}
			/>
			<TechStackGrid />
		</div>
	</section>
);
