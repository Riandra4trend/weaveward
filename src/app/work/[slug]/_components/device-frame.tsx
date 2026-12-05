import {
	DEVICE,
	type TDevice,
	type TDeviceCapture,
} from "@/content/case-study-types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { FC, ReactElement } from "react";
import styles from "./page-designs.module.css";

export type TDeviceFrameProps = {
	device: TDevice;
	address: string;
	capture: TDeviceCapture;
	alt: string;
	viewportLabel: string;
};

const CAPTURE_LOADING = "lazy";

export const DeviceFrame: FC<TDeviceFrameProps> = (props): ReactElement => (
	<div className={cn(styles.frame, styles[props.device])}>
		{props.device === DEVICE.LAPTOP && (
			<div className={styles.browserBar} aria-hidden>
				<span className={styles.dots} />
				<span className={styles.address}>{props.address}</span>
			</div>
		)}
		{props.device === DEVICE.MOBILE && (
			<span className={styles.notch} aria-hidden />
		)}
		<section
			className={styles.viewport}
			aria-label={props.viewportLabel}
			// biome-ignore lint/a11y/noNoninteractiveTabindex: the capture scrolls inside a fixed-height frame, so keyboard users need to focus the frame to scroll it
			tabIndex={0}
		>
			<Image
				key={props.capture.src}
				src={props.capture.src}
				alt={props.alt}
				width={props.capture.width}
				height={props.capture.height}
				loading={CAPTURE_LOADING}
				className={styles.capture}
				unoptimized
			/>
		</section>
	</div>
);
