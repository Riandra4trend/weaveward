import type { FC, ReactElement } from "react";
import { Eyebrow } from "./eyebrow";
import { withLineBreaks } from "./with-line-breaks";

export type TSectionHeadingProps = {
	eyebrow: string;
	title: string;
	description?: string;
};

export const SectionHeading: FC<TSectionHeadingProps> = (
	props,
): ReactElement => (
	<div className="section-heading">
		<Eyebrow>{props.eyebrow}</Eyebrow>
		<h2>{withLineBreaks(props.title)}</h2>
		{props.description && <p>{props.description}</p>}
	</div>
);
