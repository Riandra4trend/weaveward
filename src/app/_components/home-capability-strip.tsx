import { A } from "@mobily/ts-belt";
import { Fragment, type FC, type ReactElement } from "react";
import { HOME_MESSAGE } from "@/messages";

export const HomeCapabilityStrip: FC = (): ReactElement => (
	<div className="capability-strip">
		<div className="container">
			<span>{HOME_MESSAGE.CAPABILITY_KICKER}</span>
			<div>
				{A.mapWithIndex(
					HOME_MESSAGE.CAPABILITIES,
					(index: number, capability: string): ReactElement => (
						<Fragment key={capability}>
							{index > 0 && <i />}
							<span>{capability}</span>
						</Fragment>
					),
				)}
			</div>
		</div>
	</div>
);
