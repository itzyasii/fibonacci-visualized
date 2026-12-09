import type { SVGProps } from "react";

type FibonacciMarkProps = SVGProps<SVGSVGElement> & {
  decorative?: boolean;
};

export function FibonacciMark({ decorative = true, ...props }: FibonacciMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Fibonacci Visualized mark"}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path className="mark-frame" d="M5 5h38v38H5zM5 29h24V5M29 29h14V15M19 29v14" />
      <path className="mark-arc" d="M43 29a14 14 0 0 1-14 14 14 14 0 0 1-14-14 14 14 0 0 1 14-14" />
      <circle className="mark-core" cx="29" cy="29" r="2.8" />
    </svg>
  );
}
