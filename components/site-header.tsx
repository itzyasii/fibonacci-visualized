import Link from "next/link";
import { FibonacciMark } from "@/components/fibonacci-mark";

const mathTools = [
  ["Fibonacci calculator", "/tools/fibonacci"],
  ["Sequence explorer", "/tools/sequences"],
  ["Golden Ratio explorer", "/tools/golden-ratio"],
  ["Custom recurrence builder", "/tools/recurrence"],
  ["Number theory", "/tools/number-theory"],
  ["Derivative & tangent", "/tools/derivative"],
  ["Definite integral", "/tools/integral"],
  ["Multivariable calculus", "/tools/multivariable"],
  ["Unit converter", "/tools/unit-converter"],
];

type SiteHeaderProps = { home?: boolean };

export function SiteHeader({ home = false }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Fibonacci Visualized home">
        <span className="brand-mark"><FibonacciMark /></span>
        <span>Fibonacci <span className="brand-light">Visualized</span></span>
      </Link>
      <nav className="header-nav" aria-label="Main navigation">
        {home ? <>
          <a href="#sequence">The sequence</a>
          <a href="#about">About</a>
          <a href="#nature">In nature</a>
          <Link href="/equations">Equations</Link>
          <a href="#discoveries">Discoveries</a>
          <a href="#understanding">Check your understanding</a>
          <a href="#learn">Learn</a>
        </> : <>
          <Link href="/">Home</Link>
          <Link href="/equations">Equations</Link>
          <Link href="/#discoveries">Discoveries</Link>
        </>}
        <details className="nav-tool-menu">
          <summary aria-label="Browse math tools">Math tools</summary>
          <div className="nav-tool-dropdown">
            <Link className="nav-tool-overview" href="/tools">All math tools <span aria-hidden="true">↗</span></Link>
            <div className="nav-tool-links">
              {mathTools.map(([label, href], index) => (
                <Link href={href} key={href}><span>{String(index + 1).padStart(2, "0")}</span>{label}</Link>
              ))}
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
