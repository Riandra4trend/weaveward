import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type {
	TLegalParagraph,
	TLegalSection,
	TLegalSegment,
} from "@/content/legal/types";
import { LegalSegment } from "./legal-segment";

export type TLegalSectionProps = {
	section: TLegalSection;
};

export const LegalSection: FC<TLegalSectionProps> = (props): ReactElement => (
	<>
		<h2>{props.section.heading}</h2>
		{A.mapWithIndex(
			props.section.paragraphs,
			(paragraphIndex: number, paragraph: TLegalParagraph): ReactElement => (
				<p key={paragraphIndex}>
					{A.mapWithIndex(
						paragraph,
						(segmentIndex: number, segment: TLegalSegment): ReactElement => (
							<LegalSegment key={segmentIndex} segment={segment} />
						),
					)}
				</p>
			),
		)}
	</>
);
