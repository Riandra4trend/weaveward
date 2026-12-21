export const IDR_CURRENCY = {
	LOCALE: "id-ID",
	CODE: "IDR",
	STYLE: "currency",
} as const;

const IDR_FORMAT = new Intl.NumberFormat(IDR_CURRENCY.LOCALE, {
	style: IDR_CURRENCY.STYLE,
	currency: IDR_CURRENCY.CODE,
	maximumFractionDigits: 0,
	minimumFractionDigits: 0,
});

export const formatIdr = (amount: number): string => IDR_FORMAT.format(amount);
