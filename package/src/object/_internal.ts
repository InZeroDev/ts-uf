import type { Dict, DictKey, Keys, Known } from "@inzero/ts-ut/dict";
import type { IsNever, LacksType, Not } from "@inzero/ts-ut/other";

export type IsKnownKey<K extends DictKey> = LacksType<DictKey, K>;
export type IsKnownDict<T extends Dict> = Not<IsNever<Keys<Known<T>>>>;
