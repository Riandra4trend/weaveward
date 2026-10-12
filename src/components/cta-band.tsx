import { APP_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import Link from "next/link";
import type { FC, ReactElement } from "react";
import { Arrow } from "./arrow";
import { Eyebrow } from "./eyebrow";
import { withLineBreaks } from "./with-line-breaks";

export type TCtaBandProps = {
	title?: string;
	description?: string;
};

export const CtaBand: FC<TCtaBandProps> = (props): ReactElement => {
	const {
		title = APP_MESSAGE.CTA_TITLE,
		description = APP_MESSAGE.CTA_DESCRIPTION,
	} = props;
	return (
		<section className="cta-band">
			<div className="container cta-inner">
				<div>
					<Eyebrow>{APP_MESSAGE.CTA_EYEBROW}</Eyebrow>
					<h2>{withLineBreaks(title)}</h2>
					<p>{description}</p>
				</div>
				<Link href={ROUTE.CONTACT} className="button button-white">
					{APP_MESSAGE.CTA_BUTTON} <Arrow />
				</Link>
			</div>
		</section>
	);
};
