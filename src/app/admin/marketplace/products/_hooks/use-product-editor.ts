"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useCallback } from "react";
import type { TMarketplacePrice, TMarketplaceProduct } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import { productFormValues, productInput } from "../_utils/product-form";
import { type TProductForm, useProductForm } from "./use-product-form";
import { type TProductSubmit, useProductSubmit } from "./use-product-submit";

export type TProductEditor = {
	form: TProductForm;
	request: TProductSubmit;
	save: (event: FormEvent<HTMLFormElement>) => void;
};

export const useProductEditor = (
	product: TMarketplaceProduct,
	prices: readonly TMarketplacePrice[],
): TProductEditor => {
	const router = useRouter();
	const form = useProductForm(productFormValues(product, prices));
	const request = useProductSubmit();
	const save = useCallback(
		(event: FormEvent<HTMLFormElement>): void => {
			event.preventDefault();
			void request
				.submit(
					REQUEST_METHOD.PUT,
					adminApiPath(ADMIN_API_SEGMENT.PRODUCTS, product.id),
					productInput(form.values),
					MARKETPLACE_MESSAGE.ADMIN_PRODUCTS.SAVED,
				)
				.then((detail): void => {
					if (detail) {
						form.reset(productFormValues(detail.product, detail.prices));
						router.refresh();
					}
				});
		},
		[form, product.id, request, router],
	);
	return { form, request, save };
};
