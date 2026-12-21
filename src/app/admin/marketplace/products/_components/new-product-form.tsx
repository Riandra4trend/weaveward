"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import {
	ADMIN_MARKETPLACE_SECTION,
	adminMarketplacePath,
} from "@/shared/marketplace-routes";
import styles from "../../marketplace-admin.module.css";
import { useNewProduct } from "../_hooks/use-new-product";
import type { TCategoryOption } from "../_utils/options";
import { IdentityFields } from "./identity-fields";
import { ListingFields } from "./listing-fields";
import { Panel } from "./panel";
import { PricesPanel } from "./prices-panel";
import { SaveAlert } from "./save-alert";

type TNewProductFormProps = {
	categories: TCategoryOption[];
	defaultCategory: string;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;

export const NewProductForm: FC<TNewProductFormProps> = (
	props,
): ReactElement => {
	const creator = useNewProduct(props.defaultCategory);
	const errors = creator.request.fields;
	return (
		<form className={styles.stack} onSubmit={creator.create} noValidate>
			<SaveAlert
				alert={creator.request.alert}
				fields={errors}
				alertRef={creator.request.alertRef}
			/>
			<p className={styles.notice}>{M.NEW_MEDIA_NOTE}</p>
			<div className={styles.split}>
				<Panel title={M.BASICS_TITLE} lead={M.BASICS_LEAD}>
					<IdentityFields
						form={creator.form}
						errors={errors}
						onNameChange={creator.setName}
					/>
					<ListingFields
						form={creator.form}
						errors={errors}
						categories={props.categories}
					/>
				</Panel>
				<PricesPanel form={creator.form} errors={errors} />
			</div>
			<div className={styles.actions}>
				<button
					type="submit"
					className={styles.button}
					disabled={creator.request.busy}
					aria-busy={creator.request.busy}
				>
					{creator.request.busy ? M.CREATING : M.CREATE_PRODUCT}
				</button>
				<Link
					className={styles.buttonSecondary}
					href={adminMarketplacePath(ADMIN_MARKETPLACE_SECTION.PRODUCTS)}
				>
					{SHELL.CANCEL}
				</Link>
			</div>
		</form>
	);
};
