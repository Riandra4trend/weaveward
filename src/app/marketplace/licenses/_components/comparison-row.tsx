import { anchorPath } from "@/shared/routes";
import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import type { TLicenseView } from "../_utils/license-view";

type TComparisonRowProps = {
	license: TLicenseView;
};

export const ComparisonRow: FC<TComparisonRowProps> = (props): ReactElement => (
	<tr>
		<th scope="row">
			<a href={anchorPath(props.license.anchor)}>{props.license.name}</a>
		</th>
		<td>{props.license.multiplierShort}</td>
		{A.mapWithIndex(
			props.license.examples,
			(index: number, price: string): ReactElement => (
				<td key={`${props.license.tier}-${index}`}>{price}</td>
			),
		)}
	</tr>
);
