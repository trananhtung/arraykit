import { describe, it, expect } from "vitest";
import { sum, sumBy, mean, minBy, maxBy } from "../src/index.js";

describe("sum / sumBy", () => {
  it("sums numbers", () => {
    expect(sum([1, 2, 3, 4])).toBe(10);
    expect(sum([])).toBe(0);
  });

  it("sums a derived value", () => {
    expect(sumBy([{ n: 1 }, { n: 2 }, { n: 3 }], (x) => x.n)).toBe(6);
  });
});

describe("mean", () => {
  it("averages numbers", () => {
    expect(mean([2, 4, 6])).toBe(4);
  });

  it("is NaN for an empty array", () => {
    expect(mean([])).toBeNaN();
  });
});

describe("minBy / maxBy", () => {
  const users = [
    { name: "a", age: 30 },
    { name: "b", age: 20 },
    { name: "c", age: 40 },
  ];

  it("finds the extremes by a selector", () => {
    expect(minBy(users, (u) => u.age)).toEqual({ name: "b", age: 20 });
    expect(maxBy(users, (u) => u.age)).toEqual({ name: "c", age: 40 });
  });

  it("returns undefined for an empty array", () => {
    expect(minBy([], (x: number) => x)).toBeUndefined();
    expect(maxBy([], (x: number) => x)).toBeUndefined();
  });

  it("keeps the first item on ties", () => {
    const items = [{ id: 1, w: 5 }, { id: 2, w: 5 }];
    expect(maxBy(items, (x) => x.w)!.id).toBe(1);
    expect(minBy(items, (x) => x.w)!.id).toBe(1);
  });
});
