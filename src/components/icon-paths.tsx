import { ICON_NAME, type TIconName } from "@/content/types";
import type { ReactElement } from "react";

export const ICON_PATHS: Record<TIconName, ReactElement> = {
	[ICON_NAME.WEB]: (
		<>
			<rect x="3" y="4" width="26" height="23" rx="3" />
			<path d="M3 11h26M8 8h.01M12 8h.01M12 16l-4 4 4 4m8-8 4 4-4 4" />
		</>
	),
	[ICON_NAME.DEVICES]: (
		<>
			<rect x="2" y="5" width="18" height="14" rx="2" />
			<path d="M7 26h8m-4-7v7" />
			<rect x="22" y="10" width="8" height="16" rx="2" />
			<path d="M25 23h2" />
		</>
	),
	[ICON_NAME.MOBILE]: (
		<>
			<rect x="9" y="2" width="14" height="28" rx="3" />
			<path d="M13 6h6m-4 20h2" />
		</>
	),
	[ICON_NAME.SYSTEMS]: (
		<>
			<rect x="3" y="4" width="10" height="9" rx="2" />
			<rect x="19" y="19" width="10" height="9" rx="2" />
			<path d="M13 8h8a3 3 0 0 1 3 3v8M19 24h-8a3 3 0 0 1-3-3v-8" />
		</>
	),
	[ICON_NAME.AI]: (
		<>
			<path d="m16 3 3.5 9.5L29 16l-9.5 3.5L16 29l-3.5-9.5L3 16l9.5-3.5Z" />
			<path d="m26 2 .8 3.2L30 6l-3.2.8L26 10l-.8-3.2L22 6l3.2-.8Z" />
		</>
	),
	[ICON_NAME.DASHBOARD]: (
		<>
			<rect x="3" y="3" width="26" height="26" rx="3" />
			<path d="M9 23v-6m7 6V9m7 14V13" />
		</>
	),
	[ICON_NAME.VISION]: (
		<>
			<path d="M2 16s5-9 14-9 14 9 14 9-5 9-14 9S2 16 2 16Z" />
			<circle cx="16" cy="16" r="4" />
		</>
	),
	[ICON_NAME.CONSULTING]: (
		<>
			<path d="M5 4h22v17H16l-7 7v-7H5Z" />
			<path d="M10 10h12m-12 5h8" />
		</>
	),
	[ICON_NAME.TEAM]: (
		<>
			<circle cx="16" cy="9" r="4" />
			<circle cx="5" cy="12" r="3" />
			<circle cx="27" cy="12" r="3" />
			<path d="M9 28v-5a7 7 0 0 1 14 0v5M2 26v-5a4 4 0 0 1 5-4m23 9v-5a4 4 0 0 0-5-4" />
		</>
	),
	[ICON_NAME.RETAIL]: <path d="M4 12h24v16H4ZM2 12l4-8h20l4 8M12 28V17h8v11" />,
	[ICON_NAME.LOGISTICS]: (
		<>
			<path d="M2 8h17v16H2ZM19 14h7l4 6v4H19" />
			<circle cx="8" cy="25" r="3" />
			<circle cx="25" cy="25" r="3" />
		</>
	),
	[ICON_NAME.INSURANCE]: (
		<>
			<path d="m16 3 11 4v9c0 7-11 13-11 13S5 23 5 16V7Z" />
			<path d="m11 16 4 4 7-8" />
		</>
	),
	[ICON_NAME.MANUFACTURING]: (
		<path d="M3 28V15l9 5V12l9 5V4h6v24ZM8 25h1m6 0h1m6 0h1" />
	),
	[ICON_NAME.HEALTHCARE]: (
		<>
			<rect x="4" y="4" width="24" height="24" rx="5" />
			<path d="M16 10v12m-6-6h12" />
		</>
	),
	[ICON_NAME.FOOD]: (
		<path d="M8 3v10m-4-10v7a4 4 0 0 0 8 0V3M8 14v15M24 3c-5 5-5 12 0 13V3Zm0 13v13" />
	),
	[ICON_NAME.EVENTS]: (
		<>
			<rect x="3" y="6" width="26" height="23" rx="3" />
			<path d="M3 13h26M10 3v6m12-6v6m-12 9h12m-12 5h7" />
		</>
	),
	[ICON_NAME.CHAT]: (
		<>
			<path d="M16 5C9.4 5 4 9.5 4 15c0 2.7 1.3 5.1 3.4 6.9L6 27l5.8-2.7c1.3.4 2.7.7 4.2.7 6.6 0 12-4.5 12-10S22.6 5 16 5Z" />
			<path d="M11 13h10m-10 4h6" />
		</>
	),
	[ICON_NAME.MAIL]: (
		<>
			<rect x="3" y="6" width="26" height="20" rx="3" />
			<path d="m4 8 12 9 12-9" />
		</>
	),
	[ICON_NAME.CLOCK]: (
		<>
			<circle cx="16" cy="16" r="12" />
			<path d="M16 9v7l5 3" />
		</>
	),
	[ICON_NAME.IOT]: (
		<>
			<rect x="3" y="19" width="13" height="9" rx="2" />
			<path d="M9.5 23.5h.01M16 10a9 9 0 0 1 9 9M16 3a16 16 0 0 1 16 16" />
		</>
	),
};
