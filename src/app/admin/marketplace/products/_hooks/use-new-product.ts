"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useCallback } from "react";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { adminMarketplaceProductPath } from "@/shared/marketplace-routes";
import { REQUEST_METHOD } from "../../../_constants/request";
import { productInput, blankProductValues } from "../_utils/product-form";
import { slugFromName } from "../_utils/slug";
import { type TProductForm, useProductForm } from "./use-product-form";
import { type TProductSubmit, useProductSubmit } from "./use-product-submit";

export type TNewProduct = {
	form: TProductForm;
	request: TProductSubmit;
	setName: (name: string) => void;
	create: (event: FormEvent<HTMLFormElement>) => void;
};

export const useNewProduct = (categorySlug: string): TNewProduct => {
	const router = useRouter();
	const form = useProductForm(blankProductValues(categorySlug));
	const request = useProductSubmit();
	const setName = useCallback(
		(name: string): void =>
			form.update(
				form.values.slug === slugFromName(form.values.name)
					? { name, slug: slugFromName(name) }
					: { name },
			),
		[form],
	);
	const create = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			void request
				.submit(
					REQUEST_METHOD.POST,
					adminApiPath(ADMIN_API_SEGMENT.PRODUCTS),
					productInput(form.values),
					MARKETPLACE_MESSAGE.ADMIN_PRODUCTS.SAVED,
				)
				.then((detail): void => {
					if (detail) {
						router.push(adminMarketplaceProductPath(detail.product.id));
					}
				});
		},
		[form.values, request, router],
	);
	return { form, request, setName, create };
};
