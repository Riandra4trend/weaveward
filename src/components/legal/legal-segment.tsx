import Link from "next/link";
import type { FC, ReactElement } from "react";
import { match, P } from "ts-pattern";
import {
	LEGAL_SEGMENT_KIND,
	type TLegalEmailSegment,
	type TLegalLinkSegment,
	type TLegalSegment,
} from "@/content/legal/types";

export type TLegalSegmentProps = {
	segment: TLegalSegment;
};

const MAILTO = "mailto:";

export const LegalSegment: FC<TLegalSegmentProps> = (props): ReactElement =>
	match(props.segment)
		.with(P.string, (text: string): ReactElement => <>{text}</>)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.LINK },
			(link: TLegalLinkSegment): ReactElement => (
				<Link href={link.href}>{link.label}</Link>
			),
		)
		.with(
			{ kind: LEGAL_SEGMENT_KIND.EMAIL },
			(email: TLegalEmailSegment): ReactElement => (
				<a href={`${MAILTO}${email.address}`}>{email.address}</a>
			),
		)
		.exhaustive();
