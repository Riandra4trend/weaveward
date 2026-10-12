import { A } from "@mobily/ts-belt";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import { SectionHeading } from "@/components/section-heading";
import { ABOUT_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";

export const AboutPerspective: FC = (): ReactElement => (
	<section className="section">
		<div className="container split-layout">
			<SectionHeading
				eyebrow={ABOUT_MESSAGE.PERSPECTIVE_EYEBROW}
				title={ABOUT_MESSAGE.PERSPECTIVE_TITLE}
			/>
			<div className="prose">
				{A.map(
					ABOUT_MESSAGE.PERSPECTIVE_PARAGRAPHS,
					(paragraph: string): ReactElement => (
						<p key={paragraph}>{paragraph}</p>
					),
				)}
				<Link href={ROUTE.SERVICES} className="text-link">
					{ABOUT_MESSAGE.PERSPECTIVE_LINK} <Arrow />
				</Link>
			</div>
		</div>
	</section>
);
