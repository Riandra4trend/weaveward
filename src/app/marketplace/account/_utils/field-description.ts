import { A, pipe } from "@mobily/ts-belt";
import { DESCRIPTION_SUFFIX } from "../_constants/account-dom";

const ID_SEPARATOR = "-";
const LIST_SEPARATOR = " ";

export type TFieldDescription = {
	hintId: string;
	errorId: string;
	describedBy: string | undefined;
};

export const fieldDescription = (
	id: string,
	hasHint: boolean,
	hasError: boolean,
): TFieldDescription => {
	const hintId = `${id}${ID_SEPARATOR}${DESCRIPTION_SUFFIX.HINT}`;
	const errorId = `${id}${ID_SEPARATOR}${DESCRIPTION_SUFFIX.ERROR}`;
	const ids = pipe(
		[hasHint ? hintId : null, hasError ? errorId : null],
		A.filterMap((value: string | null): string | null => value),
	);
	return {
		hintId,
		errorId,
		describedBy: A.isEmpty(ids) ? undefined : A.join(ids, LIST_SEPARATOR),
	};
};
