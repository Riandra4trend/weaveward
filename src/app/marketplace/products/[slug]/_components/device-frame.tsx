import Image from "next/image";
import type { FC, ReactElement } from "react";
import {
	DEVICE_CAPTURE,
	type TDeviceCapture,
} from "@/lib/marketplace/constants/product";
import type { TProductDeviceCapture } from "@/lib/marketplace/schema/media";
import { cn } from "@/lib/utils";
import { IMAGE_LOADING } from "../_constants/product";
import styles from "./preview.module.css";

export type TDeviceFrameProps = {
	device: TDeviceCapture;
	address: string;
	capture: TProductDeviceCapture;
	alt: string;
	viewportLabel: string;
};

export const DeviceFrame: FC<TDeviceFrameProps> = (props): ReactElement => (
	<div className={cn(styles.frame, styles[props.device])}>
		{props.device === DEVICE_CAPTURE.LAPTOP && (
			<div className={styles.browserBar} aria-hidden="true">
				<span className={styles.dots} />
				<span className={styles.address}>{props.address}</span>
			</div>
		)}
		{props.device === DEVICE_CAPTURE.MOBILE && (
			<span className={styles.notch} aria-hidden="true" />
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
				loading={IMAGE_LOADING.LAZY}
				className={styles.capture}
				unoptimized
			/>
		</section>
	</div>
);
