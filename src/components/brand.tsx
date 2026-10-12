import { APP_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";

export type TBrandProps = {
	compact?: boolean;
};

const BRAND_CYAN = "#0ECDEB";
const BRAND_BLUE = "#0066FB";

export const Brand: FC<TBrandProps> = (props): ReactElement => {
	const { compact = false } = props;
	return (
		<span className="brand">
			<svg
				width="46"
				height="36"
				viewBox="0 0 60 44"
				fill="none"
				aria-hidden="true"
			>
				<path
					d="m17 15 7 23 9-18 8 18 9-23"
					stroke={BRAND_CYAN}
					strokeWidth="7"
					strokeLinejoin="round"
				/>
				<path
					d="m5 5 9 27 10-22 10 22L44 5"
					stroke={BRAND_BLUE}
					strokeWidth="8"
					strokeLinejoin="round"
				/>
			</svg>
			{!compact && (
				<span>
					{APP_MESSAGE.BRAND_WORDMARK}
					<span className="brand-period">{APP_MESSAGE.BRAND_PERIOD}</span>
				</span>
			)}
		</span>
	);
};
