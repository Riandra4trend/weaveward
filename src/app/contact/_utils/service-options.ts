import { A } from "@mobily/ts-belt";
import { services } from "@/content/services";
import type { TService } from "@/content/types";
import { LEAD_SERVICE_OTHER } from "@/lib/leads/contract";
import { CONTACT_MESSAGE } from "@/messages";
import type { TSelectOption } from "../_constants/form-fields";

export const serviceOptions = (): readonly TSelectOption[] => [
	...A.map(
		services,
		(service: TService): TSelectOption => ({
			value: service.slug,
			label: service.name,
		}),
	),
	{ value: LEAD_SERVICE_OTHER, label: CONTACT_MESSAGE.SERVICE_OTHER },
];
