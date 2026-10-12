import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import type { TLegalPolicy, TLegalSection } from "@/content/legal/types";
import { formatDate } from "@/lib/utils";
import { LEGAL_MESSAGE } from "@/messages";
import styles from "./legal-page.module.css";
import { LegalSection } from "./legal-section";

export type TLegalPageProps = {
	path: string;
	eyebrow: string;
	title: string;
	description: string;
	policy: TLegalPolicy;
};

export const LegalPage: FC<TLegalPageProps> = (props): ReactElement => (
	<>
		<section className="page-hero">
			<div className="container">
				<Breadcrumbs items={[{ label: props.title }]} path={props.path} />
				<Eyebrow>{props.eyebrow}</Eyebrow>
				<h1>{props.title}</h1>
				<p className="hero-description">{props.description}</p>
			</div>
		</section>
		<section className="section">
			<article className={`container legal-copy ${styles.article}`}>
				<p className="muted">
					{LEGAL_MESSAGE.LAST_UPDATED}{" "}
					<time dateTime={props.policy.updated}>
						{formatDate(props.policy.updated)}
					</time>
					. {LEGAL_MESSAGE.DRAFT_NOTE}
				</p>
				{A.map(
					props.policy.sections,
					(section: TLegalSection): ReactElement => (
						<LegalSection key={section.heading} section={section} />
					),
				)}
			</article>
		</section>
	</>
);
