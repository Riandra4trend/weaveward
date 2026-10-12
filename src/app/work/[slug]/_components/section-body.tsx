import {
	CASE_STUDY_SECTION_KIND,
	type TCaseStudyDetail,
	type TCaseStudySection,
} from "@/lib/case-study/types";
import type { FC, ReactElement } from "react";
import { match } from "ts-pattern";
import { ApproachSection } from "./approach-section";
import { BuiltSection } from "./built-section";
import { ChallengeSection } from "./challenge-section";
import { FitSection } from "./fit-section";
import { InsightSection } from "./insight-section";
import { StageSection } from "./stage-section";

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
			CASE_STUDY_SECTION_KIND.STAGE,
			(): ReactElement => (
				<StageSection section={props.section} status={props.study.status} />
			),
		)
		.with(
			CASE_STUDY_SECTION_KIND.FIT,
			(): ReactElement => <FitSection section={props.section} />,
		)
		.with(
			CASE_STUDY_SECTION_KIND.OTHER,
			(): ReactElement => <InsightSection section={props.section} />,
		)
		.exhaustive();
