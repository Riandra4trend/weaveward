import { type RefObject, useRef, useState } from "react";

export type TMoreDrawer = {
	dialogRef: RefObject<HTMLDialogElement | null>;
	open: boolean;
	show: () => void;
	close: () => void;
	handleClose: () => void;
};

export const useMoreDrawer = (): TMoreDrawer => {
	const dialogRef = useRef<HTMLDialogElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);

	return {
		dialogRef,
		open,
		show: (): void => {
			dialogRef.current?.showModal();
			setOpen(true);
		},
		close: (): void => dialogRef.current?.close(),
		handleClose: (): void => setOpen(false),
	};
};
