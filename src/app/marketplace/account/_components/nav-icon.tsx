import type { FC, ReactElement } from "react";
import type { TAccountIcon } from "../_constants/account-nav";

export type TNavIconProps = {
	icon: TAccountIcon;
	className?: string;
};

const ICON_SIZE = 20;
const ICON_VIEW_BOX = "0 0 24 24";
const ICON_STROKE_WIDTH = 1.8;

export const NavIcon: FC<TNavIconProps> = (props): ReactElement => (
	<svg
		className={props.className}
		width={ICON_SIZE}
		height={ICON_SIZE}
		viewBox={ICON_VIEW_BOX}
		fill="none"
		stroke="currentColor"
		strokeWidth={ICON_STROKE_WIDTH}
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
		focusable="false"
	>
		<path d={props.icon} />
	</svg>
);
