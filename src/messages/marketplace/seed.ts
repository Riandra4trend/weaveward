export const MARKETPLACE_SEED_MESSAGE = {
	FIGMA_PENDING:
		"No Figma design exists for this product yet. The design and bundle options stay unavailable until a .fig file is exported, uploaded and marked available.",
	FIGMA_PROVENANCE:
		"The owner's Figma file for this product exists. Confirm its provenance, then upload the .fig export before selling the design or bundle option.",
	SHOWCASE_PACKAGE:
		"Source is public in weaveward-showcase. The uploaded source ZIP must ship placeholder images and photo credits instead of the Pexels photos.",
	PRIVATE_SOURCE:
		"Source lives in a separate repository and is not packaged for sale. Prepare and upload a source ZIP or a .fig file before publishing.",
	DESIGN_FILE_MISSING:
		"Missing file: the design .fig file is not uploaded yet.",
	SOURCE_FILE_MISSING: "Missing file: the source ZIP is not uploaded yet.",
	CO_FOUNDER_APPROVAL: "Needs co-founder approval.",
	NOTHING_PURCHASABLE:
		"No option is purchasable yet, so the product stays in draft.",
	TEMPLATE_DESIGN_PENDING:
		"Missing file: no design .fig file is linked in the templates manifest yet.",
	TEMPLATE_SOURCE_PENDING:
		"Missing file: no source ZIP is linked in the templates manifest yet.",
	NOTE_SEPARATOR: " ",
} as const;
