"use client";

import type { FC, ReactElement } from "react";
import { useSessionKeepAlive } from "../../_hooks/use-session-keep-alive";

export const SessionKeepAlive: FC = (): ReactElement => {
	useSessionKeepAlive();
	return <span hidden />;
};
