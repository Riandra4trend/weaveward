import { A, D, G, S } from "@mobily/ts-belt";
import {
	LEAD_FIELD,
	LEAD_LIMIT,
	type TLeadField,
	type TLeadPayload,
	type TLeadUtm,
	UTM_KEYS,
} from "@/lib/leads/contract";

const CHECKBOX_ON = "on";

const textValue = (form: FormData, field: TLeadField): string => {
	const value = form.get(field);
	return G.isString(value) ? value : "";
};

const utmFromQuery = (query: URLSearchParams): TLeadUtm =>
	D.fromPairs(
		A.map(UTM_KEYS, (key: string): readonly [string, string] => [
			key,
			S.slice(query.get(key) ?? "", 0, LEAD_LIMIT.UTM_VALUE_MAX),
		]),
	);

export const leadPayload = (
	form: FormData,
	turnstileToken: string,
	location: Location,
): TLeadPayload => ({
	name: textValue(form, LEAD_FIELD.NAME),
	company: textValue(form, LEAD_FIELD.COMPANY),
	email: textValue(form, LEAD_FIELD.EMAIL),
	whatsapp: textValue(form, LEAD_FIELD.WHATSAPP),
	service: textValue(form, LEAD_FIELD.SERVICE),
	budget: textValue(form, LEAD_FIELD.BUDGET),
	message: textValue(form, LEAD_FIELD.MESSAGE),
	consent: form.get(LEAD_FIELD.CONSENT) === CHECKBOX_ON,
	website: textValue(form, LEAD_FIELD.WEBSITE),
	turnstileToken,
	source: S.slice(location.pathname, 0, LEAD_LIMIT.SOURCE_MAX),
	utm: utmFromQuery(new URLSearchParams(location.search)),
});
