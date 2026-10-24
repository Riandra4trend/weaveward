import type { FC, ReactElement } from "react";
import { VIEW_BOX } from "../../../_constants/hero-stage-dom";
import styles from "./hero-scenes.module.css";

type TSensorProps = { x: number; y: number; ping: string };

const Sensor: FC<TSensorProps> = (props): ReactElement => (
	<>
		<circle className={styles.cyanFill} cx={props.x} cy={props.y} r="1.6" />
		<circle
			className={`${styles.iotPing} ${props.ping}`}
			cx={props.x}
			cy={props.y}
			r="1.6"
		/>
	</>
);

export const SceneIot: FC = (): ReactElement => (
	<svg className={styles.scene} viewBox={VIEW_BOX.SCENE} aria-hidden="true">
		<path className={styles.line} d="M4 52h112" />
		<path className={styles.dashed} d="M8 55.5h104" />
		<g className={styles.strokeSoft}>
			<rect
				className={styles.fillGhost}
				x="8"
				y="30"
				width="11"
				height="22"
				rx="1"
			/>
			<rect
				className={styles.fillGhost}
				x="23"
				y="18"
				width="14"
				height="34"
				rx="1"
			/>
			<rect
				className={styles.fillGhost}
				x="41"
				y="34"
				width="10"
				height="18"
				rx="1"
			/>
			<rect
				className={styles.fillGhost}
				x="55"
				y="12"
				width="17"
				height="40"
				rx="1"
			/>
			<rect
				className={styles.fillGhost}
				x="76"
				y="26"
				width="12"
				height="26"
				rx="1"
			/>
		</g>
		<g className={styles.fillFaint}>
			<rect x="11" y="34" width="2" height="2" />
			<rect x="15" y="34" width="2" height="2" />
			<rect x="11" y="39" width="2" height="2" />
			<rect x="26" y="22" width="2" height="2" />
			<rect x="34" y="22" width="2" height="2" />
			<rect x="26" y="28" width="2" height="2" />
			<rect x="34" y="28" width="2" height="2" />
			<rect x="44" y="38" width="2" height="2" />
			<rect x="58" y="16" width="2" height="2" />
			<rect x="66" y="16" width="2" height="2" />
			<rect x="58" y="22" width="2" height="2" />
			<rect x="66" y="22" width="2" height="2" />
			<rect x="58" y="28" width="2" height="2" />
			<rect x="79" y="30" width="2" height="2" />
			<rect x="79" y="36" width="2" height="2" />
		</g>
		<g className={styles.cyanFill}>
			<rect
				className={`${styles.iotWindow} ${styles.iotWindowA}`}
				x="30"
				y="28"
				width="2"
				height="2"
			/>
			<rect
				className={`${styles.iotWindow} ${styles.iotWindowB}`}
				x="62"
				y="22"
				width="2"
				height="2"
			/>
			<rect
				className={`${styles.iotWindow} ${styles.iotWindowC}`}
				x="83"
				y="36"
				width="2"
				height="2"
			/>
			<rect
				className={`${styles.iotWindow} ${styles.iotWindowD}`}
				x="15"
				y="39"
				width="2"
				height="2"
			/>
		</g>
		<path className={styles.strokeSoft} d="M63.5 12V5" />
		<circle className={styles.cyanFill} cx="63.5" cy="5" r="1.4" />
		<path className={styles.iotArc} d="M58.5 1.5a5 5 0 0 0 0 7" />
		<path
			className={`${styles.iotArc} ${styles.iotArcTwo}`}
			d="M68.5 1.5a5 5 0 0 1 0 7"
		/>
		<path className={styles.dashed} d="M19 30L96 14M51 34L98 16M88 26L99 17" />
		<Sensor x={19} y={30} ping={styles.iotPingA} />
		<Sensor x={51} y={34} ping={styles.iotPingB} />
		<Sensor x={88} y={26} ping={styles.iotPingC} />
		<path
			className={styles.strokeSoft}
			d="M96 17a4 4 0 0 1 1-7.5a6 6 0 0 1 11 2a4 4 0 0 1 0 5.5Z"
		/>
		<circle className={styles.iotHubDot} cx="103" cy="12.5" r="1.5" />
		<circle
			className={`${styles.iotPacket} ${styles.iotPacketA}`}
			cx="19"
			cy="30"
			r="1.3"
		/>
		<circle
			className={`${styles.iotPacket} ${styles.iotPacketB}`}
			cx="51"
			cy="34"
			r="1.3"
		/>
		<circle
			className={`${styles.iotPacket} ${styles.iotPacketC}`}
			cx="88"
			cy="26"
			r="1.3"
		/>
		<g className={styles.iotCar}>
			<rect
				className={styles.fillFaint}
				x="6"
				y="53"
				width="7"
				height="3"
				rx="1"
			/>
			<circle className={styles.cyanFill} cx="13" cy="54.5" r="0.8" />
		</g>
	</svg>
);
