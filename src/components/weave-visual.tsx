import type { FC, ReactElement } from "react";
import { HOME_MESSAGE } from "@/messages";

const WEAVE_COLOR = {
	BLUE_DEEP: "#0053d4",
	BLUE: "#0066fb",
	CYAN_SOFT: "#b8eef5",
	CYAN: "#0ecdeb",
	GRID: "#dce4ee",
	GUIDE: "#9caec4",
} as const;

const WEAVE_ID = {
	GRADIENT: "weave-blue",
	GRID: "weave-grid",
	SHADOW: "weave-shadow",
} as const;

const svgReference = (id: string): string => `url(#${id})`;

const WeaveGraphic: FC = (): ReactElement => (
	<svg
		className="weave-svg"
		viewBox="0 0 560 440"
		fill="none"
		aria-hidden="true"
	>
		<defs>
			<linearGradient
				id={WEAVE_ID.GRADIENT}
				x1="100"
				y1="70"
				x2="450"
				y2="370"
				gradientUnits="userSpaceOnUse"
			>
				<stop stopColor={WEAVE_COLOR.BLUE_DEEP} />
				<stop offset="1" stopColor={WEAVE_COLOR.BLUE} />
			</linearGradient>
			<pattern
				id={WEAVE_ID.GRID}
				width="28"
				height="28"
				patternUnits="userSpaceOnUse"
			>
				<path d="M28 0H0v28" stroke={WEAVE_COLOR.GRID} strokeWidth=".6" />
			</pattern>
			<filter id={WEAVE_ID.SHADOW} x="-30%" y="-30%" width="160%" height="160%">
				<feDropShadow
					dx="0"
					dy="12"
					stdDeviation="10"
					floodColor={WEAVE_COLOR.BLUE_DEEP}
					floodOpacity=".14"
				/>
			</filter>
		</defs>
		<rect width="560" height="440" fill={svgReference(WEAVE_ID.GRID)} />
		<g transform="translate(55 10)">
			<path
				d="m65 90 70 210 75-160 75 160 80-210"
				stroke={WEAVE_COLOR.CYAN_SOFT}
				strokeWidth="48"
				strokeLinejoin="round"
			/>
			<path
				d="m105 160 52 158 56-117 56 117 60-158"
				stroke={WEAVE_COLOR.CYAN}
				strokeWidth="37"
				strokeLinejoin="round"
			/>
			<path
				d="m45 65 70 210 75-160 75 160 80-210"
				stroke={svgReference(WEAVE_ID.GRADIENT)}
				strokeWidth="48"
				strokeLinejoin="round"
				filter={svgReference(WEAVE_ID.SHADOW)}
			/>
			<path
				d="m190 115 15 32"
				stroke={WEAVE_COLOR.BLUE_DEEP}
				strokeWidth="48"
			/>
			<path
				d="M20 355h130m240-260h60"
				stroke={WEAVE_COLOR.GUIDE}
				strokeWidth="1"
				strokeDasharray="4 4"
			/>
			<circle cx="20" cy="355" r="4" fill={WEAVE_COLOR.BLUE} />
			<circle cx="450" cy="95" r="4" fill={WEAVE_COLOR.BLUE} />
		</g>
	</svg>
);

export const WeaveVisual: FC = (): ReactElement => (
	<div className="weave-visual" aria-hidden="true">
		<div className="visual-header">
			<span className="visual-dot" />
			<span>{HOME_MESSAGE.VISUAL_HEADER}</span>
			<span className="visual-plus">{HOME_MESSAGE.VISUAL_PLUS}</span>
		</div>
		<WeaveGraphic />
		<div className="visual-chip chip-top">
			<span className="chip-dot" />
			{HOME_MESSAGE.VISUAL_CHIP_BUSINESS}
		</div>
		<div className="visual-chip chip-bottom">
			<span className="chip-dot chip-cyan" />
			{HOME_MESSAGE.VISUAL_CHIP_POSSIBILITIES}
		</div>
		<div className="visual-footer">
			<span>{HOME_MESSAGE.VISUAL_FOOTER}</span>
			<span>{HOME_MESSAGE.VISUAL_MARK}</span>
		</div>
	</div>
);
