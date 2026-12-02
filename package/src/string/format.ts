import { isOdd } from "../math/validation";
import type { Join, Stringable } from "@inzero/ts-ut/string";
import type { Not } from "@inzero/ts-ut/other";
import type { Dict, Prettify } from "@inzero/ts-ut/dict";

type ExtractVariableData<V extends string> = V extends `${infer N}=${infer D}` ? [N, D] : [V, null];

type SuggestValues<T extends Stringable> = T | (string & {}) | (number & {});

export type ExtractContext<T extends string> = T extends `${string}{${infer V}}${infer R}`
	? V extends `${string}${"{" | "}"}${string}`
		? ExtractContext<Join<[V, "}", R]>>
		: ExtractVariableData<V> extends [infer N extends string, infer D extends string | null]
			? Prettify<
					(D extends string ? Partial<Dict<N, SuggestValues<D>>> : Dict<N, Stringable>) &
						ExtractContext<R>
				>
			: never
	: {};

/**
 * Formats a string by replacing placeholders with values from a context object.
 *
 * Supports `{name}` and `{name=default}` placeholders.
 *
 * Matching starts at the first `{` and ends at the first `}` and fails if there's another `{` in between.
 *
 * @example
 * formatString("Hello {name}", { name: "InZero" }); // "Hello InZero"
 * formatString("Hello {name=user}", {}); // "Hello user"
 *
 * formatString("Hello {na{me}", { me: "<<<" }); // "Hello {na<<<"
 *
 * formatString("Hello, {name}! Your age is {age=unknown}.", { name: "John" }); // "Hello, John! Your age is unknown."
 * formatString("{{a}-{b}-{c}}", {a: 1, b: 2, c: 3}); // "{1-2-3}"
 */
export function formatString<P extends string>(pattern: P, context: ExtractContext<P>): string {
	return pattern.replace(/{([^{}=]+)(?:=([^{}]*))?}/g, (match, name, defaultValue) => {
		return context[name as never] ?? defaultValue ?? match;
	});
}
