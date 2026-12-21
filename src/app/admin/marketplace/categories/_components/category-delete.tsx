"use client";

import { type FC, type ReactElement, useId } from "react";
import type { TMarketplaceCategoryCount } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import { ActionButton } from "../../_components/action-button";
import { BUTTON_TONE } from "../../_constants/tone";
import { fillTemplate, formatNumber } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";

type TCategoryDeleteProps = {
	category: TMarketplaceCategoryCount;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const C = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.CATEGORIES;

export const CategoryDelete: FC<TCategoryDeleteProps> = (
	props,
): ReactElement => {
	const hintId = useId();
	return props.category.productCount > 0 ? (
		<div>
			<button
				type="button"
				className={styles.buttonDanger}
				aria-describedby={hintId}
				disabled
			>
				{SHELL.DELETE}
			</button>
			<p id={hintId} className={styles.hint}>
				{fillTemplate(C.DELETE_BLOCKED, {
					count: formatNumber(props.category.productCount),
				})}
			</p>
		</div>
	) : (
		<ActionButton
			label={SHELL.DELETE}
			path={adminApiPath(ADMIN_API_SEGMENT.CATEGORIES, props.category.slug)}
			method={REQUEST_METHOD.DELETE}
			success={C.DELETED}
			tone={BUTTON_TONE.DANGER}
			confirm={{
				title: fillTemplate(C.DELETE_TITLE, { name: props.category.name }),
				message: C.DELETE_MESSAGE,
			}}
		/>
	);
};
