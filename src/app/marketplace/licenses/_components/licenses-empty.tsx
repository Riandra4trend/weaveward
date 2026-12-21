import { MARKETPLACE_MESSAGE } from "@/messages";
import type { FC, ReactElement } from "react";
import styles from "../licenses.module.css";

const LICENSES = MARKETPLACE_MESSAGE.LICENSES;

export const LicensesEmpty: FC = (): ReactElement => (
	<section className="section">
		<div className={`container ${styles.empty}`}>
			<h2>{LICENSES.EMPTY_TITLE}</h2>
			<p>{LICENSES.EMPTY_BODY}</p>
		</div>
	</section>
);
