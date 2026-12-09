import type { SVGProps } from "react";

type FibonacciMarkProps = SVGProps<SVGSVGElement> & {
  decorative?: boolean;
};

/**
 * The Unfolding — an abstract geometric aperture.
 * Four unequal, interlocking forms create a deliberate central void:
 * the mark suggests a passage into something waiting to be discovered.
 */
export function FibonacciMark({ decorative = true, ...props }: FibonacciMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Fibonacci Visualized mark"}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path className="mark-form" d="M5 6h20v7H13v9H5V6Z" />
      <path className="mark-form" d="M28 5h14v21h-8V13h-6V5Z" />
      <path className="mark-form" d="M43 29v13H22v-8h13v-5h8Z" />
      <path className="mark-form" d="M19 43H6V26h8v9h5v8Z" />
      <path className="mark-accent" d="m25 18 6 6-6 6-6-6 6-6Z" />
    </svg>
  );
}
