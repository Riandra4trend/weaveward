import type { TErrorFields } from "@/lib/http";

export const LEAD_OUTCOME = {
	SAVED: "saved",
	FAILED: "failed",
} as const;

export type TLeadFailure = {
	message: string;
	fields: TErrorFields;
	reference?: string;
};

export type TLeadSaved = {
	kind: typeof LEAD_OUTCOME.SAVED;
	reference: string;
};

export type TLeadFailed = {
	kind: typeof LEAD_OUTCOME.FAILED;
	failure: TLeadFailure;
};

export type TLeadOutcome = TLeadSaved | TLeadFailed;
