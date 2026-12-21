import { MARKETPLACE_MESSAGE } from "@/messages";
import { HTTP_HEADER } from "@/shared/http";
import { REQUEST_METHOD } from "../../_constants/request";
import {
	envelopeMessage,
	parseErrorEnvelope,
} from "../../_utils/cms-error-envelope";
import { ECmsRequestError } from "../../_utils/cms-request-error";

const PERCENT = 100;
const OCTET_STREAM = "application/octet-stream";
const JSON_RESPONSE: XMLHttpRequestResponseType = "json";
const LOAD = "load";
const ERROR = "error";
const PROGRESS = "progress";
const OK_MIN = 200;
const OK_MAX = 299;

export const uploadAdminFile = <T>(
	path: string,
	file: File,
	onProgress: (percent: number) => void,
): Promise<T> =>
	new Promise<T>((resolve, reject): void => {
		const request = new XMLHttpRequest();
		request.open(REQUEST_METHOD.POST, path);
		request.responseType = JSON_RESPONSE;
		request.setRequestHeader(
			HTTP_HEADER.CONTENT_TYPE,
			file.type || OCTET_STREAM,
		);
		request.upload.addEventListener(PROGRESS, (event: ProgressEvent): void => {
			if (event.lengthComputable) {
				onProgress(Math.round((event.loaded / event.total) * PERCENT));
			}
		});
		request.addEventListener(LOAD, (): void => {
			if (request.status >= OK_MIN && request.status <= OK_MAX) {
				resolve(request.response as T);
				return;
			}
			reject(
				new ECmsRequestError({
					status: request.status,
					message: envelopeMessage(parseErrorEnvelope(request.response)),
				}),
			);
		});
		request.addEventListener(ERROR, (): void =>
			reject(
				new ECmsRequestError({
					status: 0,
					message: MARKETPLACE_MESSAGE.ADMIN.UNREACHABLE,
				}),
			),
		);
		request.send(file);
	});
