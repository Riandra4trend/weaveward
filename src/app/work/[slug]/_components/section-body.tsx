import {
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyDetail,
	type TCaseStudySection,
} from "@/lib/case-study/types";
import type { FC, ReactElement } from "react";
import { match, P } from "ts-pattern";
import { ApproachSection } from "./approach-section";
import { BuiltSection } from "./built-section";
import { ChallengeSection } from "./challenge-section";
import { DesignSection } from "./design-section";
import { EngineeringSection } from "./engineering-section";
import { FitSection } from "./fit-section";
import { InsightSection } from "./insight-section";

export type TSectionBodyProps = {
	section: TCaseStudySection;
	study: TCaseStudyDetail;
};

export const SectionBody: FC<TSectionBodyProps> = (props): ReactElement =>
	match(props.section.kind)
		.with(
			CASE_STUDY_SECTION_KIND.CHALLENGE,
			(): ReactElement => <ChallengeSection section={props.section} />,
		)
		.with(
			CASE_STUDY_SECTION_KIND.BUILT,
			(): ReactElement => <BuiltSection section={props.section} />,
		)
		.with(
			CASE_STUDY_SECTION_KIND.APPROACH,
			(): ReactElement => <ApproachSection section={props.section} />,
		)
		.with(
			CASE_STUDY_SECTION_KIND.ENGINEERING,
			(): ReactElement => (
				<EngineeringSection
					section={props.section}
					layers={props.study.stackLayers}
				/>
			),
		)
		.with(
			CASE_STUDY_SECTION_KIND.DESIGN,
			(): ReactElement => (
				<DesignSection
					section={props.section}
					palette={props.study.designPalette}
				/>
			),
		)
		.with(
			CASE_STUDY_SECTION_KIND.FIT,
			(): ReactElement => <FitSection section={props.section} />,
		)
		.with(
			P.union(CASE_STUDY_SECTION_KIND.STAGE, CASE_STUDY_SECTION_KIND.OTHER),
			(): ReactElement => <InsightSection section={props.section} />,
		)
		.exhaustive();
