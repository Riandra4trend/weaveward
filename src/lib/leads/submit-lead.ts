import "server-only";
import { randomUUID } from "node:crypto";
import { logger } from "@/lib/logger";
import { cleanAttribution } from "./attribution";
import { requireClientAddress } from "./client-address";
import { resolveLeadRuntime } from "./configuration";
import type { TLeadReceipt } from "./contract";
import { allEmailsSent, sendLeadEmails } from "./email";
import {
	parseLeadInput,
	readLeadBody,
	rejectHoneypot,
	requireLeadOrigin,
} from "./intake";
import { LEAD_LOG_EVENT } from "./log-event";
import {
	createStoredLead,
	hashLeadIp,
	leadIpSalt,
	leadStorageOf,
	storeLead,
} from "./storage";
import { requireHuman } from "./turnstile";

export const submitLead = async (
	request: Request,
	requestId: string,
): Promise<TLeadReceipt> => {
	const origin = requireLeadOrigin(request, requestId);
	const body = await readLeadBody(request, requestId);
	rejectHoneypot(body, requestId);
	const input = parseLeadInput(body, requestId);
	const runtime = resolveLeadRuntime(requestId);
	const address = requireClientAddress(request, runtime, requestId);
	await requireHuman(
		input.turnstileToken,
		address,
		runtime.env.TURNSTILE_SECRET_KEY,
		requestId,
	);
	const lead = await storeLead(
		createStoredLead(
			{ ...input, ...cleanAttribution(input, origin) },
			hashLeadIp(address, leadIpSalt(runtime.env)),
			randomUUID(),
			Date.now(),
		),
		runtime.env,
		requestId,
	);
	const emails = await sendLeadEmails(lead, runtime.env, requestId);
	logger.info(LEAD_LOG_EVENT.SAVED, {
		requestId,
		reference: lead.id,
		storage: leadStorageOf(runtime.env),
		emailsAttempted: emails.attempted,
		emailsSent: emails.delivered,
	});
	return { saved: true, reference: lead.id, emailsSent: allEmailsSent(emails) };
};
