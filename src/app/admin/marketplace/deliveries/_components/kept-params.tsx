import { A } from "@mobily/ts-belt";
import type { FC, ReactElement } from "react";
import { keptParams } from "../_utils/queries";

type TKeptParamsProps = {
	params: Record<string, string>;
	keys: readonly string[];
};

export const KeptParams: FC<TKeptParamsProps> = (props): ReactElement => (
	<>
		{A.map(
			keptParams(props.params, props.keys),
			([name, value]: readonly [string, string]): ReactElement => (
				<input key={name} type="hidden" name={name} value={value} />
			),
		)}
	</>
);
