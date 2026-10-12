import "server-only";

const LOCAL_QUEUE_KEY = Symbol.for("weaveward.cms.private.local-queues");

type TQueueRegistry = Map<string, Promise<unknown>>;

type TQueueGlobal = typeof globalThis & {
	[LOCAL_QUEUE_KEY]?: TQueueRegistry;
};

const queueGlobal = globalThis as TQueueGlobal;

const queueRegistry = (): TQueueRegistry => {
	const existing = queueGlobal[LOCAL_QUEUE_KEY];
	if (existing) {
		return existing;
	}
	const registry: TQueueRegistry = new Map();
	Object.defineProperty(queueGlobal, LOCAL_QUEUE_KEY, {
		value: registry,
		enumerable: false,
	});
	return registry;
};

export const enqueueLocal = <T>(
	directory: string,
	operation: () => Promise<T>,
): Promise<T> => {
	const queues = queueRegistry();
	const next = (queues.get(directory) ?? Promise.resolve()).then(operation);
	queues.set(
		directory,
		next.catch((): undefined => undefined),
	);
	return next;
};
