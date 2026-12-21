import { match } from "ts-pattern";
import {
	BUTTON_TONE,
	PILL_TONE,
	type TButtonTone,
	type TPillTone,
} from "../_constants/tone";
import styles from "../marketplace-admin.module.css";

export const pillToneClass = (tone: TPillTone): string =>
	match(tone)
		.with(PILL_TONE.NEUTRAL, (): string => "")
		.with(PILL_TONE.SUCCESS, (): string => styles.toneSuccess)
		.with(PILL_TONE.WARNING, (): string => styles.toneWarning)
		.with(PILL_TONE.DANGER, (): string => styles.toneDanger)
		.with(PILL_TONE.INFO, (): string => styles.toneInfo)
		.exhaustive();

export const buttonToneClass = (tone: TButtonTone): string =>
	match(tone)
		.with(BUTTON_TONE.PRIMARY, (): string => styles.button)
		.with(BUTTON_TONE.SECONDARY, (): string => styles.buttonSecondary)
		.with(BUTTON_TONE.DANGER, (): string => styles.buttonDanger)
		.with(BUTTON_TONE.GHOST, (): string => styles.buttonGhost)
		.exhaustive();
