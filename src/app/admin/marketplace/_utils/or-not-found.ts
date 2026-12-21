import "server-only";
import { notFound } from "next/navigation";
import { isAppError } from "@/lib/http";
import { HTTP_STATUS } from "@/shared/http";

export const orNotFound = async <T>(load: Promise<T>): Promise<T> => {
	try {
		return await load;
	} catch (cause) {
		if (isAppError(cause) && cause.status === HTTP_STATUS.NOT_FOUND) {
			notFound();
		}
		throw cause;
	}
};
