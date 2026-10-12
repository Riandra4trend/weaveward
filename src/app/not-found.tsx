import { Arrow } from "@/components/arrow";
import { NOT_FOUND_MESSAGE } from "@/messages";
import { ROUTE } from "@/shared/routes";
import type { Metadata } from "next";
import Link from "next/link";
import type { FC, ReactElement } from "react";

export const metadata: Metadata = {
	title: NOT_FOUND_MESSAGE.META_TITLE,
};

const NotFound: FC = (): ReactElement => (
	<section className="section">
		<div className="container empty-state">
			<span className="eyebrow">{NOT_FOUND_MESSAGE.EYEBROW}</span>
			<h1>{NOT_FOUND_MESSAGE.TITLE}</h1>
			<p>{NOT_FOUND_MESSAGE.DESCRIPTION}</p>
			<div className="button-row">
				<Link href={ROUTE.HOME} className="button button-primary">
					{NOT_FOUND_MESSAGE.HOME} <Arrow />
				</Link>
				<Link href={ROUTE.CONTACT} className="button button-secondary">
					{NOT_FOUND_MESSAGE.CONTACT}
				</Link>
			</div>
		</div>
	</section>
);

export default NotFound;
