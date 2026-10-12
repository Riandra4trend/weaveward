export type TCmsRequestErrorOptions = {
	status: number;
	message: string;
	reference?: string;
};

export class ECmsRequestError extends Error {
	readonly status: number;
	readonly reference?: string;

	constructor(options: TCmsRequestErrorOptions) {
		super(options.message);
		this.name = new.target.name;
		this.status = options.status;
		this.reference = options.reference;
	}
}
