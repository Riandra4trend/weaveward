import { GOOGLE_MAPS_SEARCH_URL, MAILTO_PREFIX } from "../_constants/links";

export const mailtoHref = (email: string): string => `${MAILTO_PREFIX}${email}`;

export const mapsSearchUrl = (address: string): string =>
	`${GOOGLE_MAPS_SEARCH_URL}${encodeURIComponent(address)}`;
