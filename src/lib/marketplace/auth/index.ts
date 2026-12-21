export {
	changeCustomerPassword,
	requestCustomerDeletion,
	updateCustomerName,
	updateCustomerPreferences,
} from "./account";
export { claimGuestPurchases, type TClaimResult } from "./claim";
export {
	expiredSessionCookieHeader,
	sessionCookieHeader,
	sessionTokenFromRequest,
} from "./cookie";
export {
	getCurrentCustomer,
	optionalCustomerSession,
	requireCustomerSession,
} from "./current-customer";
export { authDeps, type TAuthDeps } from "./deps";
export { loginCustomer, logoutCustomer, type TLoginResult } from "./login";
export {
	getCustomerPreferences,
	type TCustomerPreferences,
} from "./preferences";
export { registerCustomer } from "./register";
export { requestPasswordReset, resetCustomerPassword } from "./reset";
export {
	changePasswordInputSchema,
	deletionInputSchema,
	forgotInputSchema,
	loginInputSchema,
	parseAuthInput,
	preferencesInputSchema,
	profileInputSchema,
	registerInputSchema,
	resetInputSchema,
	tokenInputSchema,
} from "./schema";
export { resendVerification, verifyCustomerEmail } from "./verify";
