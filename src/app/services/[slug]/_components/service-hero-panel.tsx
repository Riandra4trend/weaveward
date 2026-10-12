import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { Arrow } from "@/components/arrow";
import styles from "@/components/company-page/company-page.module.css";
import { Icon } from "@/components/icon";
import type { TService, TTitledText } from "@/content/types";
import { SERVICE_MESSAGE } from "@/messages";

const PANEL_ITEM_LIMIT = 3;

export type TServiceHeroPanelProps = {
	service: TService;
};

export const ServiceHeroPanel: FC<TServiceHeroPanelProps> = (
	props,
): ReactElement => (
	<div className="hero-panel service-hero-panel">
		<span className="card-icon">
			<Icon name={props.service.icon} />
		</span>
		<span className="eyebrow">{SERVICE_MESSAGE.PANEL_EYEBROW}</span>
		<h2 className={styles.lines}>{SERVICE_MESSAGE.PANEL_TITLE}</h2>
		<div className="service-panel-list">
			{A.map(
				A.take(props.service.deliverables, PANEL_ITEM_LIMIT),
				(item: TTitledText): ReactElement => (
					<div key={item.title}>
						<span className="status-dot" />
						<span>{item.title}</span>
						<Arrow />
					</div>
				),
			)}
		</div>
		<p className="muted">{SERVICE_MESSAGE.PANEL_NOTE}</p>
	</div>
);
