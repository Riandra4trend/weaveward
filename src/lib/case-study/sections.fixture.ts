import { A, O } from "@mobily/ts-belt";
import { parseCaseStudySections } from "./parse";
import type { TCaseStudySection, TCaseStudySectionKind } from "./types";

export const STUDY = `## The challenge

Teams lose context between tools. Records sit in separate places and decisions slow down.

A second paragraph adds supporting detail.

## What we built

The prototype connects three areas:

- **Shared records.** One place for the [data](/services/web-apps) the team needs
- **Review queues.** Staff can approve or reject a proposal

A trailing note explains a limit.

## How it works

### Interfaces and API

React provides the interface. A FastAPI service owns the rules.

### Background jobs

Jobs keep slow work away from requests.

## Current stage

This is an internal prototype.

Tests were not rerun.

No client result is claimed.

## Platform attribution

An upstream tool is used under its licence.

More attribution detail.

## Where this fits

We build [AI solutions](/services/ai-solutions) and [retail work](/industries/retail), see [AI again](/services/ai-solutions), [unknown](/services/not-a-service), [external](https://example.com) or [talk to us](/contact).
`;

export const sectionOf = (
	sections: readonly TCaseStudySection[],
	kind: TCaseStudySectionKind,
): TCaseStudySection => {
	const section = O.toUndefined(
		A.find(
			sections,
			(candidate: TCaseStudySection): boolean => candidate.kind === kind,
		),
	);
	if (section === undefined) {
		throw new Error(kind);
	}
	return section;
};

export const parsedStudy = (): Promise<readonly TCaseStudySection[]> =>
	parseCaseStudySections(STUDY);
