import { A } from "@mobily/ts-belt";
import { match } from "ts-pattern";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	DELIVERY_KIND,
	ENTITLEMENT_KIND,
	type TDeliveryKind,
	type TEntitlementKind,
} from "../../constants";
import {
	fillMessage,
	formatFileSize,
	formatMarketplaceDateTime,
} from "../format";
import {
	EMAIL_BLOCK,
	type TEmailBlock,
	type TEmailFile,
} from "../layout/blocks";
import { renderEmail } from "../layout/render";
import type { TEmailContent } from "../types";
import { emailGreeting } from "./account";

export type TFileDeliveryKind = Exclude<
	TDeliveryKind,
	typeof DELIVERY_KIND.RECEIPT
>;

export type TDeliveryEmailFile = {
	productName: string;
	fileName: string;
	sizeBytes: number | null;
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
const EMAIL_COPY = MARKETPLACE_MESSAGE.EMAIL;
const DETAIL_SEPARATOR = " · ";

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

const fileRow = (file: TDeliveryEmailFile): TEmailFile => {
	const kind =
		file.kind === ENTITLEMENT_KIND.DESIGN
			? COPY.FILE_KIND_DESIGN
			: COPY.FILE_KIND_SOURCE;
	const status =
		file.url !== null && file.expiresAt !== null
			? fillMessage(COPY.FILE_EXPIRES, {
					date: formatMarketplaceDateTime(file.expiresAt),
				})
			: COPY.FILE_PENDING;
	const href = file.expiresAt === null ? null : file.url;
	return {
		title: file.productName,
		detail:
			file.sizeBytes === null
				? file.fileName
				: `${file.fileName}${DETAIL_SEPARATOR}${formatFileSize(file.sizeBytes)}`,
		note: `${kind}${DETAIL_SEPARATOR}${status}`,
		href,
		action: href === null ? COPY.FILE_PREPARING : COPY.FILE_DOWNLOAD,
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
		eyebrow: fillMessage(EMAIL_COPY.EYEBROW_ORDER, {
			number: input.orderNumber,
		}),
		heading: copy.heading,
		greeting: emailGreeting(input.name),
		blocks: [
			{ kind: EMAIL_BLOCK.PARAGRAPH, text: body },
			{ kind: EMAIL_BLOCK.HEADING, text: COPY.FILES_HEADING },
			{ kind: EMAIL_BLOCK.FILES, files: A.map(input.files, fileRow) },
			...howToBlocks(input.files),
			{
				kind: EMAIL_BLOCK.BUTTON,
				label: EMAIL_COPY.DASHBOARD_ACTION,
				href: input.dashboardUrl,
				fallback: false,
			},
			{ kind: EMAIL_BLOCK.NOTE, text: COPY.LICENSE_NOTE },
		],
		reason: EMAIL_COPY.REASON_ORDER,
	});
};
