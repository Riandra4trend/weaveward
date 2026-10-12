import {
	LEAD_BUDGET,
	LEAD_FIELD,
	LEAD_LIMIT,
	type TLeadField,
} from "@/lib/leads/contract";
import { CONTACT_MESSAGE } from "@/messages";

export const INPUT_TYPE = {
	TEXT: "text",
	EMAIL: "email",
	TEL: "tel",
	CHECKBOX: "checkbox",
} as const;

export const AUTOCOMPLETE = {
	NAME: "name",
	ORGANIZATION: "organization",
	EMAIL: "email",
	TEL: "tel",
	OFF: "off",
} as const;

export const MESSAGE_ROWS = 5;

export type TSelectOption = {
	value: string;
	label: string;
};

export type TTextFieldConfig = {
	name: TLeadField;
	label: string;
	required: boolean;
	type: string;
	autoComplete: string;
	placeholder: string;
	minLength?: number;
	maxLength: number;
};

export type TSelectFieldConfig = {
	name: TLeadField;
	label: string;
	required: boolean;
	placeholder: string;
};

export type TMessageFieldConfig = {
	name: TLeadField;
	label: string;
	placeholder: string;
	hint: string;
	minLength: number;
	maxLength: number;
};

export const NAME_FIELD: TTextFieldConfig = {
	name: LEAD_FIELD.NAME,
	label: CONTACT_MESSAGE.NAME_LABEL,
	required: true,
	type: INPUT_TYPE.TEXT,
	autoComplete: AUTOCOMPLETE.NAME,
	placeholder: CONTACT_MESSAGE.NAME_PLACEHOLDER,
	minLength: LEAD_LIMIT.NAME_MIN,
	maxLength: LEAD_LIMIT.NAME_MAX,
};

export const COMPANY_FIELD: TTextFieldConfig = {
	name: LEAD_FIELD.COMPANY,
	label: CONTACT_MESSAGE.COMPANY_LABEL,
	required: false,
	type: INPUT_TYPE.TEXT,
	autoComplete: AUTOCOMPLETE.ORGANIZATION,
	placeholder: CONTACT_MESSAGE.COMPANY_PLACEHOLDER,
	maxLength: LEAD_LIMIT.COMPANY_MAX,
};

export const EMAIL_FIELD: TTextFieldConfig = {
	name: LEAD_FIELD.EMAIL,
	label: CONTACT_MESSAGE.EMAIL_LABEL,
	required: true,
	type: INPUT_TYPE.EMAIL,
	autoComplete: AUTOCOMPLETE.EMAIL,
	placeholder: CONTACT_MESSAGE.EMAIL_PLACEHOLDER,
	maxLength: LEAD_LIMIT.EMAIL_MAX,
};

export const WHATSAPP_FIELD: TTextFieldConfig = {
	name: LEAD_FIELD.WHATSAPP,
	label: CONTACT_MESSAGE.WHATSAPP_LABEL,
	required: true,
	type: INPUT_TYPE.TEL,
	autoComplete: AUTOCOMPLETE.TEL,
	placeholder: CONTACT_MESSAGE.WHATSAPP_PLACEHOLDER,
	minLength: LEAD_LIMIT.WHATSAPP_MIN,
	maxLength: LEAD_LIMIT.WHATSAPP_MAX,
};

export const SERVICE_FIELD: TSelectFieldConfig = {
	name: LEAD_FIELD.SERVICE,
	label: CONTACT_MESSAGE.SERVICE_LABEL,
	required: true,
	placeholder: CONTACT_MESSAGE.SERVICE_PLACEHOLDER,
};

export const BUDGET_FIELD: TSelectFieldConfig = {
	name: LEAD_FIELD.BUDGET,
	label: CONTACT_MESSAGE.BUDGET_LABEL,
	required: false,
	placeholder: CONTACT_MESSAGE.BUDGET_PLACEHOLDER,
};

export const MESSAGE_FIELD: TMessageFieldConfig = {
	name: LEAD_FIELD.MESSAGE,
	label: CONTACT_MESSAGE.MESSAGE_LABEL,
	placeholder: CONTACT_MESSAGE.MESSAGE_PLACEHOLDER,
	hint: CONTACT_MESSAGE.MESSAGE_HINT,
	minLength: LEAD_LIMIT.MESSAGE_MIN,
	maxLength: LEAD_LIMIT.MESSAGE_MAX,
};

export const BUDGET_OPTIONS: readonly TSelectOption[] = [
	{ value: LEAD_BUDGET.UNDER_25M, label: CONTACT_MESSAGE.BUDGET_UNDER_25M },
	{
		value: LEAD_BUDGET.FROM_25M_TO_75M,
		label: CONTACT_MESSAGE.BUDGET_25M_TO_75M,
	},
	{
		value: LEAD_BUDGET.FROM_75M_TO_150M,
		label: CONTACT_MESSAGE.BUDGET_75M_TO_150M,
	},
	{ value: LEAD_BUDGET.FROM_150M, label: CONTACT_MESSAGE.BUDGET_150M_PLUS },
	{ value: LEAD_BUDGET.NOT_SURE, label: CONTACT_MESSAGE.BUDGET_NOT_SURE },
];
