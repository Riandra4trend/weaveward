import { A } from "@mobily/ts-belt";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ASSET_STATUS,
	PURCHASE_OPTIONS,
	type TPurchaseOption,
} from "../constants";
import {
	isDesignDeliverable,
	isOptionAvailable,
	isSourceDeliverable,
	type TPricingAssets,
} from "../pricing";

export type TSeedNotesInput = {
	files: TPricingAssets;
	extra: readonly string[];
};

const SEED = MARKETPLACE_MESSAGE.SEED;

export const anyPurchasable = (files: TPricingAssets): boolean =>
	A.some(PURCHASE_OPTIONS, (option: TPurchaseOption): boolean =>
		isOptionAvailable(files, option),
	);

const missingFileNotes = (files: TPricingAssets): readonly string[] => [
	...(files.figmaStatus === ASSET_STATUS.AVAILABLE &&
	!isDesignDeliverable(files)
		? [SEED.DESIGN_FILE_MISSING]
		: []),
	...(files.sourceStatus === ASSET_STATUS.AVAILABLE &&
	!isSourceDeliverable(files)
		? [SEED.SOURCE_FILE_MISSING]
		: []),
];

export const seedNotes = (notes: TSeedNotesInput): string =>
	A.join(
		[
			...notes.extra,
			...missingFileNotes(notes.files),
			...(anyPurchasable(notes.files) ? [] : [SEED.NOTHING_PURCHASABLE]),
		],
		SEED.NOTE_SEPARATOR,
	);
