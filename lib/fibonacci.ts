/**
 * Exact Fibonacci utilities.
 *
 * BigInt keeps generated terms exact beyond Number.MAX_SAFE_INTEGER.
 * The sequence convention here is F(0) = 0 and F(1) = 1.
 */

export function fibonacciAt(index: number): bigint {
  assertValidIndex(index);

  let previous = 0n;
  let current = 1n;

  for (let position = 0; position < index; position += 1) {
    [previous, current] = [current, previous + current];
  }

  return previous;
}

export function fibonacciSequence(length: number): bigint[] {
  if (!Number.isSafeInteger(length) || length < 0) {
    throw new RangeError("Sequence length must be a non-negative safe integer.");
  }

  const sequence: bigint[] = [];
  let previous = 0n;
  let current = 1n;

  for (let index = 0; index < length; index += 1) {
    sequence.push(previous);
    [previous, current] = [current, previous + current];
  }

  return sequence;
}

export function fibonacciSum(length: number): bigint {
  if (!Number.isSafeInteger(length) || length < 0) {
    throw new RangeError("Sequence length must be a non-negative safe integer.");
  }

  if (length === 0) return 0n;

  // Sum(F(0) ... F(n - 1)) = F(n + 1) - 1.
  return fibonacciAt(length + 1) - 1n;
}

function assertValidIndex(index: number): void {
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new RangeError("Fibonacci index must be a non-negative safe integer.");
  }
}
