const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

const JAKARTA_MIDNIGHT = "T00:00:00+07:00";

export const siteDateTime = (day: string): string | undefined =>
	ISO_DAY.test(day) ? `${day}${JAKARTA_MIDNIGHT}` : undefined;
