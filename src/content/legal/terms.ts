import { site } from "@/content/site";
import { ROUTE } from "@/shared/routes";
import { legalLink } from "./segments";
import type { TLegalPolicy } from "./types";

export const termsOfUse: TLegalPolicy = {
	updated: "2026-10-11",
	sections: [
		{
			heading: "About this website",
			paragraphs: [
				[
					`This website introduces ${site.legalName}, our services, project portfolio, and articles. The content is provided for general information. A project enquiry starts a conversation and does not create a contract or a commitment to deliver work.`,
				],
			],
		},
		{
			heading: "Project agreements",
			paragraphs: [
				[
					"Scope, fees, delivery dates, acceptance criteria, intellectual property, confidentiality, support, and other project obligations are agreed separately in writing. Estimates or examples on this website do not replace that agreement.",
				],
			],
		},
		{
			heading: "Acceptable use",
			paragraphs: [
				[
					"Please use the website lawfully and provide accurate information when contacting us. Do not submit malicious content, impersonate another person, interfere with the service, or attempt to access restricted systems or private enquiry data.",
				],
			],
		},
		{
			heading: "Content and project examples",
			paragraphs: [
				[
					"Website content and brand assets belong to their respective owners. You may link to publicly available pages and share short extracts with attribution, subject to applicable rights. Client, project, and technology names remain the property of their respective owners.",
				],
				[
					"Portfolio descriptions refer to the stated project scope and stage. Results from one project do not guarantee the same outcome for another business.",
				],
			],
		},
		{
			heading: "Third-party links",
			paragraphs: [
				[
					"External links, including WhatsApp, email services, and technology references, are provided for convenience. Their availability and handling of your information are governed by those services.",
				],
			],
		},
		{
			heading: "Availability and information",
			paragraphs: [
				[
					"We may update the website and correct errors as the company and its services evolve. The website does not promise uninterrupted availability or that general articles are suitable for a particular business decision.",
				],
			],
		},
		{
			heading: "Your information",
			paragraphs: [
				[
					"Our ",
					legalLink("privacy policy", ROUTE.PRIVACY),
					" explains how the website handles project enquiries. Please avoid sharing confidential or sensitive information until a suitable project agreement is in place.",
				],
			],
		},
		{
			heading: "Contact and changes",
			paragraphs: [
				[
					"For questions about these terms, use the ",
					legalLink("contact page", ROUTE.CONTACT),
					". These draft terms should be reviewed against the company's registered identity and applicable law before public launch.",
				],
			],
		},
	],
};
