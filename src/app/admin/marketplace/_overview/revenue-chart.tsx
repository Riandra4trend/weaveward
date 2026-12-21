import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TRevenueDay } from "@/lib/marketplace/admin";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { EmptyState } from "../_components/empty-state";
import { fillTemplate } from "../_utils/format";
import styles from "../marketplace-admin.module.css";
import { RevenueTable } from "./revenue-table";
import {
	CHART,
	revenueChartModel,
	type TChartBar,
} from "./revenue-chart-model";
import { OVERVIEW_SECTION_ID } from "./section-ids";

type TRevenueChartProps = {
	days: readonly TRevenueDay[];
	hasSales: boolean;
};

const M = MARKETPLACE_MESSAGE.ADMIN_OVERVIEW;

export const RevenueChart: FC<TRevenueChartProps> = (props): ReactElement => {
	const chart = revenueChartModel(props.days);
	return (
		<section
			className={styles.panel}
			aria-labelledby={OVERVIEW_SECTION_ID.CHART}
		>
			<h2 className={styles.panelTitle} id={OVERVIEW_SECTION_ID.CHART}>
				{M.CHART_TITLE}
			</h2>
			<p className={styles.panelLead}>
				{fillTemplate(M.CHART_LEAD, { days: A.length(props.days) })}
			</p>
			{props.hasSales ? (
				<>
					<svg
						className={styles.chart}
						viewBox={`0 0 ${CHART.WIDTH} ${CHART.HEIGHT}`}
						role="img"
						aria-labelledby={`${CHART.TITLE_ID} ${CHART.DESC_ID}`}
					>
						<title id={CHART.TITLE_ID}>{M.CHART_TITLE}</title>
						<desc id={CHART.DESC_ID}>{chart.description}</desc>
						<text className={styles.chartLabel} x={CHART.SIDE} y={CHART.PEAK_Y}>
							{chart.peakLabel}
						</text>
						<line
							className={styles.chartAxis}
							x1={CHART.SIDE}
							x2={CHART.WIDTH - CHART.SIDE}
							y1={chart.baseline}
							y2={chart.baseline}
						/>
						{A.map(
							chart.bars,
							(bar: TChartBar): ReactElement => (
								<g key={bar.key}>
									<rect
										className={styles.chartBar}
										x={bar.x}
										y={bar.y}
										width={bar.width}
										height={bar.height}
										rx={2}
									>
										<title>{bar.title}</title>
									</rect>
									{bar.tick ? (
										<text
											className={styles.chartLabel}
											x={bar.center}
											y={CHART.HEIGHT - CHART.TICK_OFFSET}
											textAnchor="middle"
										>
											{bar.tick}
										</text>
									) : null}
								</g>
							),
						)}
					</svg>
					<RevenueTable days={props.days} />
				</>
			) : (
				<EmptyState
					title={M.NO_SALES_TITLE}
					description={M.NO_SALES_DESCRIPTION}
				/>
			)}
		</section>
	);
};
