import type { Metadata } from "next";
import Link from "next/link";
import { FibonacciMark } from "@/components/fibonacci-mark";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Math Tools — Interactive Mathematics Studio",
  description: "Choose a focused mathematics tool: Fibonacci calculator, sequence explorer, Golden Ratio, recurrence builder, number theory, calculus and unit conversion.",
  alternates: { canonical: "/tools" },
  openGraph: { title: "Math Tools — Fibonacci Visualized", description: "A collection of focused, interactive mathematics tools.", url: "https://fibonacci-visualized.netlify.app/tools" },
};

const tools = [
  { number:"01", title:"Fibonacci calculator", category:"SEQUENCES", description:"Find exact Fibonacci terms by index, inspect neighboring values and understand the recurrence.", href:"/tools/fibonacci", symbol:"Fₙ" },
  { number:"02", title:"Sequence explorer", category:"SEQUENCES", description:"Compare Fibonacci, Lucas, Tribonacci, triangular, square and power sequences.", href:"/tools/sequences", symbol:"aₙ" },
  { number:"03", title:"Golden Ratio explorer", category:"PROPORTION & LIMITS", description:"Watch ratios of consecutive Fibonacci numbers approach φ.", href:"/tools/golden-ratio", symbol:"φ" },
  { number:"04", title:"Custom recurrence builder", category:"SEQUENCES", description:"Set your own initial values and coefficients to generate a second-order recurrence.", href:"/tools/recurrence", symbol:"aₙ" },
  { number:"05", title:"Number theory", category:"NUMBER SYSTEMS", description:"Explore prime factorization, greatest common divisors and least common multiples.", href:"/tools/number-theory", symbol:"ℤ" },
  { number:"06", title:"Derivative & tangent", category:"CALCULUS", description:"Differentiate supported functions, evaluate slopes and inspect an interactive tangent visualization.", href:"/tools/derivative", symbol:"dy/dx" },
  { number:"07", title:"Definite integral", category:"CALCULUS", description:"Approximate accumulated signed area and see the region shaded beneath a curve.", href:"/tools/integral", symbol:"∫" },
  { number:"08", title:"Multivariable calculus", category:"CALCULUS", description:"Explore partial derivatives, gradient vectors, 3D surfaces and double integrals.", href:"/tools/multivariable", symbol:"∇" },
  { number:"09", title:"Unit converter", category:"MEASUREMENTS", description:"Convert between metric, imperial and scientific units across eleven measurement categories.", href:"/tools/unit-converter", symbol:"↔" },
];

export default function ToolsPage() {
  return <>
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Fibonacci Visualized home"><span className="brand-mark"><FibonacciMark /></span><span>Fibonacci <span className="brand-light">Visualized</span></span></Link>
      <nav className="header-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/equations">Equations</Link><Link href="/#discoveries">Discoveries</Link><Link href="/tools" aria-current="page">Math tools</Link></nav>
    </header>
    <main className="tools-page">
      <section className="tools-hero section-shell"><p className="eyebrow"><span className="eyebrow-line"/> THE EXPERIMENTAL MATHEMATICS STUDIO</p><h1>One question at a time.<br/><em>One tool at a time.</em></h1><p>A focused collection of interactive mathematical instruments. Choose an experiment and give the idea room to unfold.</p><div className="tools-hero-meta"><span>09 DEDICATED TOOLS</span><span>SEQUENCES · CALCULUS · MEASUREMENTS</span><span>BUILT FOR CURIOSITY</span></div></section>
      <section className="tool-directory section-shell" aria-labelledby="tool-directory-title">
        <div className="tool-directory-head"><div><p className="eyebrow">THE TOOL INDEX</p><h2 id="tool-directory-title">Choose your <em>starting point.</em></h2><p>Every instrument opens on its own page, with only the controls and visual explanations relevant to that subject.</p></div><label className="tool-directory-select">JUMP TO A TOOL<select defaultValue="" onChange={event => { if (event.target.value) window.location.assign(event.target.value); }}><option value="" disabled>Browse all tools…</option>{tools.map(tool=><option key={tool.href} value={tool.href}>{tool.number} · {tool.title}</option>)}</select></label></div>
        <div className="tool-directory-grid">{tools.map(tool=><Link className="tool-directory-card" href={tool.href} key={tool.href}><span className="tool-directory-number">{tool.number} / {tool.category}</span><span className="tool-directory-symbol" aria-hidden="true">{tool.symbol}</span><h3>{tool.title}</h3><p>{tool.description}</p><span className="tool-directory-link">Open tool <b aria-hidden="true">↗</b></span></Link>)}</div>
      </section>
    </main>
    <SiteFooter />
  </>;
}