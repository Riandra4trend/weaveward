const ERROR_ID_SUFFIX = "-error";

export type TInvalidProps = {
	"aria-invalid": boolean;
	"aria-describedby": string | undefined;
};

export const fieldErrorId = (name: string): string =>
	`${name}${ERROR_ID_SUFFIX}`;

export const invalidProps = (
	name: string,
	error: string | undefined,
): TInvalidProps => ({
	"aria-invalid": Boolean(error),
	"aria-describedby": error ? fieldErrorId(name) : undefined,
});
