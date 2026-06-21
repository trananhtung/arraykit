/** A function deriving a string/number key from an item. */
export type KeySelector<T> = (item: T, index: number) => PropertyKey;

/**
 * Split an array into chunks of at most `size`.
 *
 * ```ts
 * chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 * ```
 */
export function chunk<T>(array: readonly T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("chunk: size must be a positive integer");
  }
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

/**
 * Group items by a derived key.
 *
 * ```ts
 * groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even"));
 * // { odd: [1, 3], even: [2, 4] }
 * ```
 */
export function groupBy<T>(array: readonly T[], key: KeySelector<T>): Record<PropertyKey, T[]> {
  const result: Record<PropertyKey, T[]> = Object.create(null);
  let i = 0;
  for (const item of array) {
    const k = key(item, i++);
    (result[k] ??= []).push(item);
  }
  return result;
}

/**
 * Index items by a derived key (last item wins on collision).
 *
 * ```ts
 * keyBy([{ id: "a" }, { id: "b" }], (x) => x.id);
 * // { a: { id: "a" }, b: { id: "b" } }
 * ```
 */
export function keyBy<T>(array: readonly T[], key: KeySelector<T>): Record<PropertyKey, T> {
  const result: Record<PropertyKey, T> = Object.create(null);
  let i = 0;
  for (const item of array) result[key(item, i++)] = item;
  return result;
}

/**
 * Count items by a derived key.
 *
 * ```ts
 * countBy(["a", "b", "a"], (x) => x); // { a: 2, b: 1 }
 * ```
 */
export function countBy<T>(array: readonly T[], key: KeySelector<T>): Record<PropertyKey, number> {
  const result: Record<PropertyKey, number> = Object.create(null);
  let i = 0;
  for (const item of array) {
    const k = key(item, i++);
    result[k] = (result[k] ?? 0) + 1;
  }
  return result;
}

/**
 * Split items into `[pass, fail]` by a predicate.
 *
 * ```ts
 * partition([1, 2, 3, 4], (n) => n % 2 === 0); // [[2, 4], [1, 3]]
 * ```
 */
export function partition<T>(
  array: readonly T[],
  predicate: (item: T, index: number) => boolean,
): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  let i = 0;
  for (const item of array) (predicate(item, i++) ? pass : fail).push(item);
  return [pass, fail];
}

/**
 * De-duplicate by a derived key, keeping the first occurrence. Omit `key` to
 * dedupe by `SameValueZero` identity.
 *
 * ```ts
 * uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], (x) => x.id); // [{ id: 1 }, { id: 2 }]
 * uniqueBy([1, 1, 2, 3, 3]);                                // [1, 2, 3]
 * ```
 */
export function uniqueBy<T>(array: readonly T[], key?: KeySelector<T>): T[] {
  const seen = new Set<unknown>();
  const result: T[] = [];
  let i = 0;
  for (const item of array) {
    const k = key ? key(item, i++) : item;
    if (!seen.has(k)) {
      seen.add(k);
      result.push(item);
    }
  }
  return result;
}
