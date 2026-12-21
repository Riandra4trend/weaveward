"use client";

import Link from "next/link";
import type { FC, ReactElement } from "react";
import { MARKETPLACE_MESSAGE } from "@/messages";
import styles from "../../marketplace-admin.module.css";
import local from "../products.module.css";

type TSaveBarProps = {
	formId: string;
	busy: boolean;
	dirty: boolean;
	success: string | null;
	storefrontHref: string | null;
};

const M = MARKETPLACE_MESSAGE.ADMIN_PRODUCTS;
const SHELL = MARKETPLACE_MESSAGE.ADMIN;
const NEW_TAB = "_blank";
const EXTERNAL_REL = "noopener noreferrer";

export const SaveBar: FC<TSaveBarProps> = (props): ReactElement => (
	<section className={local.saveBar} aria-label={M.SAVE_BAR_LABEL}>
		<p className={props.dirty ? local.unsaved : local.saved} role="status">
			{props.dirty ? M.UNSAVED : (props.success ?? M.ALL_SAVED)}
		</p>
		<div className={styles.actions}>
			<button
				type="submit"
				form={props.formId}
				className={styles.button}
				disabled={props.busy}
				aria-busy={props.busy}
			>
				{props.busy ? SHELL.SAVING : M.SAVE_PRODUCT}
			</button>
			{props.storefrontHref ? (
				<Link
					className={styles.buttonSecondary}
					href={props.storefrontHref}
					target={NEW_TAB}
					rel={EXTERNAL_REL}
				>
					{M.VIEW_ON_STOREFRONT}
				</Link>
			) : null}
		</div>
	</section>
);
