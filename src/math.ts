/** Sum of an array of numbers (`0` when empty). */
export function sum(array: readonly number[]): number {
  let total = 0;
  for (const n of array) total += n;
  return total;
}

/** Sum of a numeric value derived from each item. */
export function sumBy<T>(array: readonly T[], select: (item: T) => number): number {
  let total = 0;
  for (const item of array) total += select(item);
  return total;
}

/** Arithmetic mean (`NaN` when empty). */
export function mean(array: readonly number[]): number {
  return array.length === 0 ? NaN : sum(array) / array.length;
}

/**
 * The item with the smallest derived value, or `undefined` when empty. Ties keep
 * the first occurrence.
 *
 * ```ts
 * minBy(users, (u) => u.age); // youngest user
 * ```
 */
export function minBy<T>(array: readonly T[], select: (item: T) => number): T | undefined {
  let best: T | undefined;
  let bestVal = Infinity;
  for (const item of array) {
    const v = select(item);
    if (v < bestVal) {
      bestVal = v;
      best = item;
    }
  }
  return best;
}

/**
 * The item with the largest derived value, or `undefined` when empty. Ties keep
 * the first occurrence.
 */
export function maxBy<T>(array: readonly T[], select: (item: T) => number): T | undefined {
  let best: T | undefined;
  let bestVal = -Infinity;
  for (const item of array) {
    const v = select(item);
    if (v > bestVal) {
      bestVal = v;
      best = item;
    }
  }
  return best;
}
