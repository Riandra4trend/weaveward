import { ICON_NAME, type TIconName } from "@/content/types";
import type { FC, ReactElement } from "react";
import { ICON_PATHS } from "./icon-paths";

export type TIconProps = {
	name: TIconName;
	className?: string;
};

export const Icon: FC<TIconProps> = (props): ReactElement => {
	const { className = "" } = props;
	return (
		<svg
			className={`service-icon ${className}`}
			width="32"
			height="32"
			viewBox="0 0 32 32"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			{ICON_PATHS[props.name] ?? ICON_PATHS[ICON_NAME.CONSULTING]}
		</svg>
	);
};
