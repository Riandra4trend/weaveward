---
name: ts-conventions
description: Apply this project's TypeScript conventions. Load this BEFORE writing or editing any .ts/.tsx file in this repo, including a one-line change, and re-check it before calling the work done. Covers the React component signature (`const X: FC<TProps> = (props): ReactElement =>`, props read as `props.x`), Next.js file conventions (default exports, async server components, route handlers), arrow functions only, no plain strings (user-facing copy in src/messages, domain keys and routes in src/shared), 200-line file limit, logic/UI separation, T/I/E naming prefixes, ts-pattern for conditionals, ts-belt for arrays/objects, typed errors mapped once at the HTTP boundary, the structured logger instead of console, explicit return types everywhere, and no em dashes anywhere in the repository.
---

# TypeScript conventions

Non-negotiable rules for every `.ts`/`.tsx` file written or edited in this project. They follow the shared engineering standard, with the Next.js specifics spelled out where the framework dictates a shape.

Read the whole file before writing code, and run through it again before calling the work done; the rule most often missed on the second pass is **no plain strings**.

## React component signature

Every component is written exactly like this:

```tsx
export const WorkCard: FC<TWorkCardProps> = (props): ReactElement => {
	return <Link href={workPath(props.study.slug)}>{props.study.project}</Link>;
};
```

Three parts, all required:

1. The const carries `FC`, or `FC<TProps>` when the component takes props
2. The return type `ReactElement` is still written out, even though `FC` implies it
3. **Props are never destructured in the parameter list.** The parameter is a single `props`, and values are read as `props.study`

The one case that destructures is a props type with defaults or a rest element, where the destructuring moves to the first line of the body and the rest element is named `rest`, never `props`:

```tsx
export const Arrow: FC<TArrowProps> = (props): ReactElement => {
	const { className = "", ...rest } = props;
	return <svg className={cn("arrow", className)} {...rest} />;
};
```

### Async server components and Next.js file conventions

A server component that awaits data is still an `FC`, returning `Promise<ReactElement>`:

```tsx
const WorkDetailPage: FC<TWorkDetailPageProps> = async (props): Promise<ReactElement> => {
	const params = await props.params;
	...
};

export default WorkDetailPage;
```

Next.js requires a default export from `page.tsx`, `layout.tsx`, `not-found.tsx`, `error.tsx`, `robots.ts`, `sitemap.ts` and the other file conventions. Declare the arrow const first and export it on its own line. The named exports Next.js reads (`metadata`, `generateMetadata`, `generateStaticParams`, `dynamicParams`, `revalidate`) and route handler methods follow the same arrow rule:

```ts
export const generateStaticParams = async (): Promise<TSlugParam[]> => ...;
export const GET = async (request: Request): Promise<Response> => ...;
```

`"use client"` stays on the first line of a client component file, and a client component never imports `server-only` modules.

## Arrow functions only

Every function is an arrow function assigned to a `const`. The `function` keyword is not used: not for components, not for pages, not for route handlers, not for helpers. **The one exception is generators**, because an arrow function cannot be a generator.

## No plain strings

Every string that carries meaning is named by a shared constant and referenced from there.

**User-facing copy** in code (labels, headings, button text, status text, error messages, empty states, aria labels, metadata titles and descriptions) lives in `src/messages/<feature>/message.ts`: one `SCREAMING_SNAKE` const object per feature, declared `as const`, re-exported from `src/messages/index.ts`.

```ts
export const NAV_MESSAGE = {
	SERVICES: "Services",
	ARTICLES: "Articles",
	OPEN_MENU: "Open navigation",
} as const;
```

Long-form structured page content (service descriptions, industry pages, the technology showcase, company facts) lives in `src/content/`, and Markdown content lives in `content/`. Those are the content sources themselves, so they hold copy directly.

**Domain keys and enum-like values** (statuses, service slugs, routes, header names, content types, env keys, storage keys, log event names) live in a const object in `src/shared/` or beside their domain, with the union type derived from it:

```ts
export const CASE_STUDY_STATUS = { PRODUCTION: "Production", PILOT: "Pilot", PROTOTYPE: "Prototype", RESEARCH: "Research" } as const;
export type TCaseStudyStatus = (typeof CASE_STUDY_STATUS)[keyof typeof CASE_STUDY_STATUS];
```

Reference the constant at **every** call site, including `z.literal(...)`, `match(...).with(...)` arms and object literals: rename a value and a stale literal still compiles, silently never matching.

Routes come from `ROUTE` and the path builders in `src/shared/routes.ts` (`ROUTE.CONTACT`, `workPath(slug)`), so the navigation, sitemap, llms.txt and structured data cannot drift apart.

**Exempt:** Tailwind and CSS class strings inside `className`, CSS module lookups, and the literal values Next.js requires in segment config (`export const dynamic = "force-static"`).

## File size

200 lines max per file. Split by responsibility (one component, one hook, one builder per file), not by chopping a large file in half. Generated files (`src/content/generated.json`), CSS and Markdown are exempt.

## Separate logic from UI

Components render. Nothing else.

- State, effects, data shaping, filtering and event handling for a client component live in a hook in the route's `_hooks/` folder (or `src/components/<component>/use-*.ts` for a shared component)
- Server data loading lives in `src/lib/`, and a page calls it, then renders

```
work-browser.tsx     -> renders the filter buttons and the grid
use-work-filters.ts  -> owns the selected filters and the filtered list
```

## No comments

Code has to read clearly enough that a comment adds nothing. Rename, extract or restructure instead. A non-obvious external constraint belongs in the pull request description or a document under `docs/`. Lint suppressions keep the reason Biome requires (`// biome-ignore lint/...: reason`).

## No em dashes

The rule and the rewrites that replace it are in `AGENTS.md`, and they cover source files and copy too.

## Naming prefixes

- `T` for anything declared with `type`: `TCaseStudy`, `TLeadInput`, `TNavLink`
- `I` only for a literal `interface` declaration, which is rare
- `E` for enums and for error classes: `ECmsError`, `ELeadRejected`

Every type alias, interface, enum and error class carries its prefix.

## No inline object types on inputs

A parameter is never typed with an object literal. Input shapes come from the zod schemas beside their domain (`TLeadInput = z.infer<typeof leadInputSchema>`) or a named `T` type, and a function takes exactly that type. Values that are not part of the input (a request id, a timestamp) travel as separate parameters.

## Errors

Expected failures are error classes with an `E` prefix that carry a stable `code`, an HTTP `status` and a user-facing message from `src/messages`. Route handlers never build error JSON by hand: they `throw` or return through `toErrorResponse` in `src/lib/http/`, which maps an expected error to its status and the `{ error: { code, message, fields } }` envelope, and maps anything unexpected to a 500 with a generic message while logging the cause. The client never sees a stack trace or a raw exception message.

## Logging

Use `logger` from `src/lib/logger/` (`logger.info(event, fields)`, `logger.error(event, fields)`), never `console.*` in application code. It writes one JSON object per line, honours `LOG_LEVEL`, and redacts known secret fields. Event names are constants in `LOG_EVENT`. Scripts under `scripts/` may print to stdout for their command-line output.

## ts-pattern for conditionals

Replace `if`/`else` chains, `switch` and nested ternaries with `match(...).with(...).exhaustive()`. Use `.otherwise()` only when a fallback is intentional. A plain ternary for a single true/false branch is fine, and so is an early-return guard (`if (!study) notFound();`).

## ts-belt for arrays and objects

Use `@mobily/ts-belt`'s `A` (array), `D` (dict), `S` (string) and `O` (option) modules instead of native `Array.prototype`/`Object.*` methods.

```ts
import { A, D, pipe } from "@mobily/ts-belt";

const slugs = A.map(studies, (study) => study.slug);
const featured = pipe(studies, A.filter((study) => study.featured), A.take(3));
```

Native syntax is fine only where ts-belt has no equivalent: object/array literals, spread, destructuring, `for...of` over an async iterator, and the JSX `key` prop. ts-belt arrays are readonly; convert with `[...array]` (or `A.copy`) where a mutable array is required by an API.

## Explicit return types

Every function, arrow function and method declares its return type. Never rely on inference.

```ts
const statusLabel = (status: TCaseStudyStatus): string =>
	match(status)
		.with(CASE_STUDY_STATUS.PRODUCTION, () => WORK_MESSAGE.STATUS_PRODUCTION)
		.with(CASE_STUDY_STATUS.PILOT, () => WORK_MESSAGE.STATUS_PILOT)
		.with(CASE_STUDY_STATUS.PROTOTYPE, () => WORK_MESSAGE.STATUS_PROTOTYPE)
		.with(CASE_STUDY_STATUS.RESEARCH, () => WORK_MESSAGE.STATUS_RESEARCH)
		.exhaustive();
```
