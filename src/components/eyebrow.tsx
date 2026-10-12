import type { FC, ReactElement, ReactNode } from "react";

export type TEyebrowProps = {
	children: ReactNode;
};

export const Eyebrow: FC<TEyebrowProps> = (props): ReactElement => (
	<p className="eyebrow">{props.children}</p>
);
