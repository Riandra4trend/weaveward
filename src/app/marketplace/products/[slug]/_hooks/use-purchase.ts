import { A } from "@mobily/ts-belt";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useMarketplaceCart } from "@/components/marketplace/cart/use-marketplace-cart";
import type { TMarketplaceCartItem } from "@/components/marketplace/cart/cart-items";
import type {
	TLicenseTier,
	TPurchaseOption,
} from "@/lib/marketplace/constants/product";
import type {
	TStorefrontLicense,
	TStorefrontOption,
} from "@/lib/marketplace/storefront/types";
import { MARKETPLACE_PATH } from "@/shared/marketplace-routes";
import {
	defaultSelection,
	findLicense,
	findOption,
	licenseChoices,
	optionChoices,
	selectionTotal,
	type TLicenseChoice,
	type TOptionChoice,
	type TPurchaseSelection,
} from "../_utils/purchase";

export type TPurchaseInput = {
	slug: string;
	options: readonly TStorefrontOption[];
	licenses: readonly TStorefrontLicense[];
};

export type TPurchaseState = {
	option: TPurchaseOption | null;
	license: TStorefrontLicense | null;
	optionChoices: readonly TOptionChoice[];
	licenseChoices: readonly TLicenseChoice[];
	totalIdr: number | null;
	added: boolean;
	selectOption: (option: TPurchaseOption) => void;
	selectTier: (tier: TLicenseTier) => void;
	addToCart: () => void;
	buyNow: () => void;
};

const SINGLE_COPY = 1;

export const usePurchase = (input: TPurchaseInput): TPurchaseState => {
	const router = useRouter();
	const cart = useMarketplaceCart();
	const [selection, setSelection] = useState<TPurchaseSelection>(
		(): TPurchaseSelection => defaultSelection(input.options, input.licenses),
	);
	const [added, setAdded] = useState<boolean>(false);
	const option = findOption(input.options, selection.option);
	const license = findLicense(input.licenses, selection.tier);
	const totalIdr = selectionTotal(input.options, input.licenses, selection);
	const options = useMemo(
		(): readonly TOptionChoice[] => optionChoices(input.options, license),
		[input.options, license],
	);
	const licenses = useMemo(
		(): readonly TLicenseChoice[] => licenseChoices(input.licenses, option),
		[input.licenses, option],
	);

	const inCart = A.some(
		cart.items,
		(item: TMarketplaceCartItem): boolean =>
			item.slug === input.slug &&
			item.option === selection.option &&
			item.license === selection.tier,
	);

	const addSelection = (): boolean => {
		if (
			selection.option === null ||
			selection.tier === null ||
			totalIdr === null
		) {
			return false;
		}
		cart.add({
			slug: input.slug,
			option: selection.option,
			license: selection.tier,
			quantity: SINGLE_COPY,
		});
		return true;
	};

	return {
		option: selection.option,
		license,
		optionChoices: options,
		licenseChoices: licenses,
		totalIdr,
		added,
		selectOption: (next: TPurchaseOption): void => {
			setAdded(false);
			setSelection(
				(current: TPurchaseSelection): TPurchaseSelection => ({
					...current,
					option: next,
				}),
			);
		},
		selectTier: (tier: TLicenseTier): void => {
			setAdded(false);
			setSelection(
				(current: TPurchaseSelection): TPurchaseSelection => ({
					...current,
					tier,
				}),
			);
		},
		addToCart: (): void => {
			setAdded(addSelection());
		},
		buyNow: (): void => {
			if (inCart || addSelection()) {
				router.push(MARKETPLACE_PATH.CHECKOUT);
			}
		},
	};
};
