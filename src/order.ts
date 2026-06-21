/** Derives a sortable (number/string) value from an item. */
export type RankSelector<T> = (item: T) => number | string;

/**
 * Return a new array sorted by one or more selectors (stable, ascending). Later
 * selectors break ties from earlier ones.
 *
 * ```ts
 * sortBy(users, (u) => u.age);                 // by age
 * sortBy(users, (u) => u.lastName, (u) => u.age); // last name, then age
 * ```
 */
export function sortBy<T>(array: readonly T[], ...selectors: RankSelector<T>[]): T[] {
  return [...array].sort((a, b) => {
    for (const select of selectors) {
      const va = select(a);
      const vb = select(b);
      if (va < vb) return -1;
      if (va > vb) return 1;
    }
    return 0;
  });
}

/**
 * Zip arrays together into tuples. Length follows the **shortest** input.
 *
 * ```ts
 * zip([1, 2, 3], ["a", "b", "c"]); // [[1, "a"], [2, "b"], [3, "c"]]
 * ```
 */
export function zip<T extends readonly unknown[][]>(
  ...arrays: T
): Array<{ [K in keyof T]: T[K] extends readonly (infer U)[] ? U : never }> {
  const length = Math.min(...arrays.map((a) => a.length));
  const result = [] as Array<{ [K in keyof T]: T[K] extends readonly (infer U)[] ? U : never }>;
  for (let i = 0; i < length; i++) {
    result.push(arrays.map((a) => a[i]) as never);
  }
  return result;
}

/**
 * Build a numeric range. `range(n)` → `0..n-1`; `range(start, end, step?)` →
 * `start` up to (but excluding) `end`. Negative steps count down.
 *
 * ```ts
 * range(4);        // [0, 1, 2, 3]
 * range(2, 6);     // [2, 3, 4, 5]
 * range(0, 10, 2); // [0, 2, 4, 6, 8]
 * range(3, 0);     // [3, 2, 1]
 * ```
 */
export function range(startOrEnd: number, end?: number, step?: number): number[] {
  const start = end === undefined ? 0 : startOrEnd;
  const stop = end === undefined ? startOrEnd : end;
  const delta = step ?? (start <= stop ? 1 : -1);
  if (delta === 0) throw new RangeError("range: step must not be 0");

  const result: number[] = [];
  if (delta > 0) for (let i = start; i < stop; i += delta) result.push(i);
  else for (let i = start; i > stop; i += delta) result.push(i);
  return result;
}
