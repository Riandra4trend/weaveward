import { A } from "@mobily/ts-belt";
import { match, P } from "ts-pattern";
import { PRODUCT_STATUS } from "../../src/lib/marketplace/constants/product";
import type {
	TFileProductRow,
	TFilesUpdate,
} from "../../src/lib/marketplace/seed/files-plan";
import {
	FILES_MESSAGE,
	FILES_PUBLISHED,
	type TFilesPublished,
} from "./files-messages.mjs";

export type TReportRow = {
	before: TFileProductRow;
	update: TFilesUpdate;
};

const publishedCell = (row: TReportRow, publish: boolean): TFilesPublished =>
	match({
		was: row.before.status,
		blocked: row.update.blocked,
		publishable: row.update.publishable,
	})
		.with(
			{ was: PRODUCT_STATUS.PUBLISHED },
			(): TFilesPublished => FILES_PUBLISHED.YES,
		)
		.with(
			{ publishable: true },
			(): TFilesPublished =>
				publish ? FILES_PUBLISHED.NOW : FILES_PUBLISHED.WOULD,
		)
		.with({ blocked: true }, (): TFilesPublished => FILES_PUBLISHED.BLOCKED)
		.with({ was: P.string }, (): TFilesPublished => FILES_PUBLISHED.NO)
		.exhaustive();

export const printTable = (
	rows: readonly TReportRow[],
	publish: boolean,
): void => {
	const heading = FILES_MESSAGE.HEADING;
	console.log(
		FILES_MESSAGE.ROW(
			heading.SLUG,
			heading.DESIGN,
			heading.SOURCE,
			heading.PUBLISHED,
		),
	);
	for (const row of rows) {
		const product = row.update.product;
		console.log(
			FILES_MESSAGE.ROW(
				product.slug,
				FILES_MESSAGE.FILE_CELL(product.designFileSize, product.figmaStatus),
				FILES_MESSAGE.FILE_CELL(product.sourceFileSize, product.sourceStatus),
				publishedCell(row, publish),
			),
		);
	}
	const pending = A.length(
		A.filter(
			rows,
			(row: TReportRow): boolean =>
				publishedCell(row, publish) === FILES_PUBLISHED.WOULD,
		),
	);
	if (pending > 0) {
		console.log(FILES_MESSAGE.PUBLISH_HINT(pending));
	}
};
