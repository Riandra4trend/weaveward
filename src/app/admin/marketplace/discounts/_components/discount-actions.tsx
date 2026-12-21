import Link from "next/link";
import type { FC, ReactElement } from "react";
import type { TMarketplaceDiscount } from "@/lib/marketplace";
import {
	ADMIN_API_SEGMENT,
	adminApiPath,
} from "@/lib/marketplace/admin/api-route";
import { MARKETPLACE_MESSAGE } from "@/messages";
import { REQUEST_METHOD } from "../../../_constants/request";
import { ActionButton } from "../../_components/action-button";
import { BUTTON_TONE } from "../../_constants/tone";
import { fillTemplate } from "../../_utils/format";
import styles from "../../marketplace-admin.module.css";
import { discountEditHref, discountInputOf } from "../_utils/discount-view";

type TDiscountActionsProps = {
	discount: TMarketplaceDiscount;
};

const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const DM = MARKETPLACE_MESSAGE.ADMIN_COMMERCE.DISCOUNTS;

export const DiscountActions: FC<TDiscountActionsProps> = (
	props,
): ReactElement => {
	const path = adminApiPath(ADMIN_API_SEGMENT.DISCOUNTS, props.discount.id);
	return (
		<div className={styles.actions}>
			<Link
				className={styles.buttonSecondary}
				href={discountEditHref(props.discount.id)}
				aria-label={fillTemplate(DM.EDIT_LABEL, { code: props.discount.code })}
			>
				{SHELL.EDIT}
			</Link>
			{props.discount.active ? (
				<ActionButton
					label={DM.DEACTIVATE}
					path={path}
					method={REQUEST_METHOD.PUT}
					body={discountInputOf(props.discount, false)}
					success={DM.DEACTIVATED}
					tone={BUTTON_TONE.DANGER}
					confirm={{
						title: fillTemplate(DM.DEACTIVATE_TITLE, {
							code: props.discount.code,
						}),
						message: DM.DEACTIVATE_MESSAGE,
					}}
				/>
			) : (
				<ActionButton
					label={DM.ACTIVATE}
					path={path}
					method={REQUEST_METHOD.PUT}
					body={discountInputOf(props.discount, true)}
					success={DM.ACTIVATED}
				/>
			)}
		</div>
	);
};
