import type { Metadata } from "next";
import Link from "next/link";
import { FibonacciMark } from "@/components/fibonacci-mark";
import { MathTools } from "@/components/math-tools";
import { CalculusTools } from "@/components/calculus-tools";
import { UnitConverter } from "@/components/unit-converter";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Interactive Math Tools — Fibonacci, Sequences & Golden Ratio",
  description: "Calculate Fibonacci numbers, explore mathematical sequences, experiment with the Golden Ratio, build custom recurrences, investigate number theory, explore calculus and convert everyday measurements.",
  alternates: { canonical: "/tools" },
  openGraph: { title: "Interactive Mathematics Workspace", description: "Experiment with sequences, recurrences, derivatives, integrals, multivariable functions and metric-imperial conversions.", url: "https://fibonacci-visualized.netlify.app/tools" },
};

export default function ToolsPage() {
  return <>
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Fibonacci Visualized home"><span className="brand-mark"><FibonacciMark /></span><span>Fibonacci <span className="brand-light">Visualized</span></span></Link>
      <nav className="header-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/equations">Equations</Link><Link href="/#discoveries">Discoveries</Link><Link href="/tools" aria-current="page">Math tools</Link></nav>
    </header>
    <main className="tools-page">
      <section className="tools-hero section-shell"><p className="eyebrow"><span className="eyebrow-line"/> THE EXPERIMENTAL MATHEMATICS STUDIO</p><h1>Don&apos;t just learn the rules.<br/><em>Play with them.</em></h1><p>From sequences and recurrences to derivatives, integrals and multivariable functions, explore mathematical ideas by changing the numbers and seeing what follows.</p><div className="tools-hero-meta"><span>09 INTERACTIVE TOOLS</span><span>SYMBOLIC & NUMERICAL CALCULUS</span><span>BUILT FOR CURIOSITY</span></div></section>
      <MathTools />
      <CalculusTools />
      <UnitConverter />
    </main>
    <SiteFooter />
  </>;
}