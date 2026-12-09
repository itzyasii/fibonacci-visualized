import { describe, expect, it } from "vitest";
import { fibonacciAt, fibonacciSequence, fibonacciSum } from "./fibonacci";

describe("fibonacciAt", () => {
  it("returns the first terms using the standard zero-based convention", () => {
    expect([0, 1, 2, 3, 4, 5, 6].map(fibonacciAt)).toEqual([
      0n, 1n, 1n, 2n, 3n, 5n, 8n,
    ]);
  });

  it("keeps large terms exact", () => {
    expect(fibonacciAt(100)).toBe(354224848179261915075n);
  });

  it("rejects invalid indices", () => {
    expect(() => fibonacciAt(-1)).toThrow(RangeError);
    expect(() => fibonacciAt(1.5)).toThrow(RangeError);
  });
});

describe("fibonacciSequence", () => {
  it("returns the requested number of terms", () => {
    expect(fibonacciSequence(7)).toEqual([0n, 1n, 1n, 2n, 3n, 5n, 8n]);
  });

  it("returns an empty sequence for zero length", () => {
    expect(fibonacciSequence(0)).toEqual([]);
  });

  it("rejects negative lengths", () => {
    expect(() => fibonacciSequence(-2)).toThrow(RangeError);
  });
});

describe("fibonacciSum", () => {
  it("calculates the sum of the requested leading terms", () => {
    expect(fibonacciSum(7)).toBe(20n);
    expect(fibonacciSum(0)).toBe(0n);
  });
});
