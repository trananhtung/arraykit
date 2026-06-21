import { describe, it, expect } from "vitest";
import { chunk, groupBy, keyBy, countBy, partition, uniqueBy } from "../src/index.js";

describe("chunk", () => {
  it("splits into chunks of the given size", () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  it("handles size larger than length and empty arrays", () => {
    expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    expect(chunk([], 3)).toEqual([]);
  });

  it("throws on a non-positive size", () => {
    expect(() => chunk([1], 0)).toThrow(RangeError);
    expect(() => chunk([1], 1.5)).toThrow(RangeError);
  });
});

describe("groupBy", () => {
  it("groups by a derived key", () => {
    expect(groupBy([1, 2, 3, 4], (n) => (n % 2 ? "odd" : "even"))).toEqual({
      odd: [1, 3],
      even: [2, 4],
    });
  });

  it("passes the index to the selector", () => {
    expect(groupBy(["a", "b", "c"], (_, i) => (i < 2 ? "head" : "tail"))).toEqual({
      head: ["a", "b"],
      tail: ["c"],
    });
  });
});

describe("keyBy", () => {
  it("indexes by key, last wins on collision", () => {
    expect(keyBy([{ id: "a", v: 1 }, { id: "b", v: 2 }], (x) => x.id)).toEqual({
      a: { id: "a", v: 1 },
      b: { id: "b", v: 2 },
    });
    expect(keyBy([{ id: "a", v: 1 }, { id: "a", v: 9 }], (x) => x.id)).toEqual({
      a: { id: "a", v: 9 },
    });
  });
});

describe("countBy", () => {
  it("counts occurrences per key", () => {
    expect(countBy(["a", "b", "a", "c", "a"], (x) => x)).toEqual({ a: 3, b: 1, c: 1 });
  });
});

describe("partition", () => {
  it("splits into pass and fail", () => {
    expect(partition([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([
      [2, 4],
      [1, 3],
    ]);
  });
});

describe("uniqueBy", () => {
  it("dedupes by identity when no key is given", () => {
    expect(uniqueBy([1, 1, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    expect(uniqueBy([NaN, NaN])).toEqual([NaN]); // SameValueZero
  });

  it("dedupes by a derived key, keeping the first", () => {
    expect(
      uniqueBy([{ id: 1, n: "a" }, { id: 1, n: "b" }, { id: 2, n: "c" }], (x) => x.id),
    ).toEqual([{ id: 1, n: "a" }, { id: 2, n: "c" }]);
  });
});
