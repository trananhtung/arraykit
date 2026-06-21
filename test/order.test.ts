import { describe, it, expect } from "vitest";
import { sortBy, zip, range } from "../src/index.js";

describe("sortBy", () => {
  it("sorts ascending by a selector without mutating input", () => {
    const input = [{ age: 30 }, { age: 20 }, { age: 25 }];
    const out = sortBy(input, (u) => u.age);
    expect(out.map((u) => u.age)).toEqual([20, 25, 30]);
    expect(input[0]!.age).toBe(30); // original untouched
  });

  it("breaks ties with later selectors", () => {
    const people = [
      { last: "Smith", age: 40 },
      { last: "Smith", age: 30 },
      { last: "Adams", age: 50 },
    ];
    const out = sortBy(people, (p) => p.last, (p) => p.age);
    expect(out).toEqual([
      { last: "Adams", age: 50 },
      { last: "Smith", age: 30 },
      { last: "Smith", age: 40 },
    ]);
  });

  it("is stable for equal keys", () => {
    const input = [{ k: 1, i: 0 }, { k: 1, i: 1 }, { k: 1, i: 2 }];
    expect(sortBy(input, (x) => x.k).map((x) => x.i)).toEqual([0, 1, 2]);
  });
});

describe("zip", () => {
  it("zips equal-length arrays into tuples", () => {
    expect(zip([1, 2, 3], ["a", "b", "c"])).toEqual([
      [1, "a"],
      [2, "b"],
      [3, "c"],
    ]);
  });

  it("stops at the shortest array", () => {
    expect(zip([1, 2, 3], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
  });

  it("zips three arrays", () => {
    expect(zip([1], ["a"], [true])).toEqual([[1, "a", true]]);
  });
});

describe("range", () => {
  it("single-arg counts from 0", () => {
    expect(range(4)).toEqual([0, 1, 2, 3]);
    expect(range(0)).toEqual([]);
  });

  it("two-arg uses start and end", () => {
    expect(range(2, 6)).toEqual([2, 3, 4, 5]);
  });

  it("supports a step and descending ranges", () => {
    expect(range(0, 10, 2)).toEqual([0, 2, 4, 6, 8]);
    expect(range(3, 0)).toEqual([3, 2, 1]);
    expect(range(10, 0, -3)).toEqual([10, 7, 4, 1]);
  });

  it("throws on a zero step", () => {
    expect(() => range(0, 5, 0)).toThrow(RangeError);
  });
});
