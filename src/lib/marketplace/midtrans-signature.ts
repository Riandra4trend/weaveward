import { S } from "@mobily/ts-belt";
import { z } from "zod";
import { sha512Hex, textsMatch } from "./crypto";

export const midtransSignatureInputSchema = z.object({
	orderId: z.string().min(1),
	statusCode: z.string().min(1),
	grossAmount: z.string().min(1),
	signatureKey: z.string().min(1),
});

export type TMidtransSignatureInput = z.infer<
	typeof midtransSignatureInputSchema
>;

export type TMidtransSignedFields = Omit<
	TMidtransSignatureInput,
	"signatureKey"
>;

export const midtransSignature = (
	fields: TMidtransSignedFields,
	signatureSecretKey: string,
): Promise<string> =>
	sha512Hex(
		`${fields.orderId}${fields.statusCode}${fields.grossAmount}${signatureSecretKey}`,
	);

export const verifyMidtransSignature = async (
	input: TMidtransSignatureInput,
	signatureSecretKey: string,
): Promise<boolean> =>
	signatureSecretKey !== "" &&
	textsMatch(
		S.toLowerCase(input.signatureKey),
		await midtransSignature(input, signatureSecretKey),
	);
