import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	DELIVERY_KIND,
	ENTITLEMENT_KIND,
	type TDeliveryKind,
	type TEntitlementKind,
} from "../../constants";
import { fillMessage, formatMarketplaceDateTime } from "../format";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailLink,
} from "../layout/blocks";
import { renderEmail } from "../layout/text";
import type { TEmailContent } from "../types";
import { emailGreeting } from "./account";

export type TFileDeliveryKind = Exclude<
	TDeliveryKind,
	typeof DELIVERY_KIND.RECEIPT
>;

export type TDeliveryEmailFile = {
	productName: string;
	kind: TEntitlementKind;
	url: string | null;
	expiresAt: number | null;
};

export type TDeliveryEmailInput = {
	name: string;
	orderNumber: string;
	kind: TFileDeliveryKind;
	files: readonly TDeliveryEmailFile[];
	attached: boolean;
	dashboardUrl: string;
};

type TDeliveryCopy = { subject: string; heading: string };

const COPY = MARKETPLACE_MESSAGE.EMAIL_DELIVERY;

const kindCopy = (kind: TFileDeliveryKind): TDeliveryCopy =>
	match(kind)
		.with(
			DELIVERY_KIND.DESIGN_FILE,
			(): TDeliveryCopy => ({
				subject: COPY.DESIGN_SUBJECT,
				heading: COPY.DESIGN_HEADING,
			}),
		)
		.with(
			DELIVERY_KIND.SOURCE_FILE,
			(): TDeliveryCopy => ({
				subject: COPY.SOURCE_SUBJECT,
				heading: COPY.SOURCE_HEADING,
			}),
		)
		.with(
			DELIVERY_KIND.BUNDLE,
			(): TDeliveryCopy => ({
				subject: COPY.BUNDLE_SUBJECT,
				heading: COPY.BUNDLE_HEADING,
			}),
		)
		.exhaustive();

const fileLink = (file: TDeliveryEmailFile): TEmailLink => {
	const label = fillMessage(
		file.kind === ENTITLEMENT_KIND.DESIGN ? COPY.FILE_DESIGN : COPY.FILE_SOURCE,
		{ product: file.productName },
	);
	return file.url && file.expiresAt !== null
		? {
				label,
				href: file.url,
				action: COPY.FILE_DOWNLOAD,
				note: fillMessage(COPY.FILE_EXPIRES, {
					date: formatMarketplaceDateTime(file.expiresAt),
				}),
			}
		: {
				label,
				href: null,
				action: COPY.FILE_DOWNLOAD,
				note: fillMessage(COPY.FILE_PENDING, { product: file.productName }),
			};
};

const hasKind = (
	files: readonly TDeliveryEmailFile[],
	kind: TEntitlementKind,
): boolean =>
	A.some(files, (file: TDeliveryEmailFile): boolean => file.kind === kind);

const howToBlocks = (
	files: readonly TDeliveryEmailFile[],
): readonly TEmailBlock[] => [
	...(hasKind(files, ENTITLEMENT_KIND.DESIGN)
		? [
				{ kind: EMAIL_BLOCK.HEADING, text: COPY.DESIGN_HOW_HEADING } as const,
				{ kind: EMAIL_BLOCK.STEPS, items: COPY.DESIGN_HOW_STEPS } as const,
			]
		: []),
	...(hasKind(files, ENTITLEMENT_KIND.SOURCE)
		? [
				{ kind: EMAIL_BLOCK.HEADING, text: COPY.SOURCE_HOW_HEADING } as const,
				{ kind: EMAIL_BLOCK.STEPS, items: COPY.SOURCE_HOW_STEPS } as const,
			]
		: []),
];

export const fileDeliveryEmail = (
	input: TDeliveryEmailInput,
): TEmailContent => {
	const copy = kindCopy(input.kind);
	const body = input.attached ? COPY.ATTACHED_BODY : COPY.LINKS_BODY;
	return renderEmail({
		subject: fillMessage(copy.subject, { number: input.orderNumber }),
		preheader: body,
		heading: copy.heading,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: body },
			{ kind: EMAIL_BLOCK.HEADING, text: COPY.FILES_HEADING },
			{ kind: EMAIL_BLOCK.LINKS, links: A.map(input.files, fileLink) },
			...howToBlocks(input.files),
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: MARKETPLACE_MESSAGE.EMAIL.DASHBOARD_ACTION,
				href: input.dashboardUrl,
			},
			{ kind: EMAIL_BLOCK.NOTE, text: COPY.LICENSE_NOTE },
		],
	});
};
