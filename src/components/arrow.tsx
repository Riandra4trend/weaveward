import type { FC, ReactElement } from "react";

export type TArrowProps = {
	className?: string;
};

export const Arrow: FC<TArrowProps> = (props): ReactElement => {
	const { className = "" } = props;
	return (
		<svg
			className={`arrow ${className}`}
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
		>
			<path
				d="M5 12h14m-6-6 6 6-6 6"
				stroke="currentColor"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
