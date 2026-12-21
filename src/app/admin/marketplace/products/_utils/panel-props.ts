import type { TProductForm } from "../_hooks/use-product-form";
import type { TCategoryOption } from "./options";
import type { TFieldErrors } from "./field-errors";

export type TProductPanelProps = {
	form: TProductForm;
	errors: TFieldErrors;
};

export type TListingPanelProps = TProductPanelProps & {
	categories: readonly TCategoryOption[];
};
