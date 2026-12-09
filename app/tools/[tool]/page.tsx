import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FibonacciMark } from "@/components/fibonacci-mark";
import { MathTools } from "@/components/math-tools";
import { CalculusTools } from "@/components/calculus-tools";
import { UnitConverter } from "@/components/unit-converter";
import { SiteFooter } from "@/components/site-footer";

const toolPages = {
  fibonacci: { title:"Fibonacci calculator", description:"Calculate exact Fibonacci numbers by index.", intro:"Find the exact value of a Fibonacci term and inspect its neighboring terms.", group:"SEQUENCES", component:"math", tab:"calculator" },
  sequences: { title:"Sequence explorer", description:"Compare classic integer sequences and their rules.", intro:"Change the sequence family and watch its structure and growth unfold.", group:"SEQUENCES", component:"math", tab:"sequence" },
  "golden-ratio": { title:"Golden Ratio explorer", description:"Explore the convergence of Fibonacci ratios toward the Golden Ratio.", intro:"Follow consecutive Fibonacci ratios as they approach the mathematical constant φ.", group:"PROPORTION & LIMITS", component:"math", tab:"golden" },
  recurrence: { title:"Custom recurrence builder", description:"Build and inspect your own second-order recurrence.", intro:"Choose initial values and coefficients, then generate a sequence from your own rule.", group:"SEQUENCES", component:"math", tab:"recurrence" },
  "number-theory": { title:"Number theory", description:"Explore prime factors, GCD and LCM.", intro:"Investigate the multiplicative building blocks and shared divisors of integers.", group:"NUMBER SYSTEMS", component:"math", tab:"number" },
  derivative: { title:"Derivative & tangent", description:"Differentiate functions and visualize tangent lines.", intro:"Move from a function to its derivative, then see the tangent slope at a chosen point.", group:"CALCULUS", component:"calculus", tab:"derivative" },
  integral: { title:"Definite integral", description:"Approximate definite integrals and visualize signed area.", intro:"Set an interval, approximate the integral and inspect the shaded area under the curve.", group:"CALCULUS", component:"calculus", tab:"integral" },
  multivariable: { title:"Multivariable calculus", description:"Explore partial derivatives, gradient fields and double integrals.", intro:"Study how a function of two variables changes across a surface and a region.", group:"CALCULUS", component:"calculus", tab:"multi" },
  "unit-converter": { title:"Unit converter", description:"Convert metric, imperial and scientific units.", intro:"Translate measurements between units in either direction, across eleven categories.", group:"MEASUREMENTS", component:"unit", tab:"" },
} as const;

export function generateStaticParams() { return Object.keys(toolPages).map(tool => ({ tool })); }
export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool } = await params;
  const item = toolPages[tool as keyof typeof toolPages];
  if (!item) return { title: "Math tool not found" };
  return { title: item.title + " — Fibonacci Visualized", description: item.description, alternates: { canonical: "/tools/" + tool } };
}
export default async function ToolDetailPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const item = toolPages[tool as keyof typeof toolPages];
  if (!item) notFound();
  return <>
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Fibonacci Visualized home"><span className="brand-mark"><FibonacciMark /></span><span>Fibonacci <span className="brand-light">Visualized</span></span></Link>
      <nav className="header-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/equations">Equations</Link><Link href="/#discoveries">Discoveries</Link><Link href="/tools" aria-current="page">Math tools</Link></nav>
    </header>
    <main className="tools-page">
      <section className="tool-detail-hero section-shell"><Link className="tool-back-link" href="/tools">← All math tools</Link><p className="eyebrow">{item.group} / INTERACTIVE TOOL</p><h1>{item.title.split(" & ")[0]}{item.title.includes(" & ") ? <> <em>& {item.title.split(" & ")[1]}</em></> : null}</h1><p>{item.intro}</p><label className="tool-detail-select">JUMP TO ANOTHER TOOL<select value={tool} onChange={event => window.location.assign("/tools/" + event.target.value)}>{Object.entries(toolPages).map(([slug, value])=><option key={slug} value={slug}>{value.title}</option>)}</select></label></section>
      {item.component === "math" && <MathTools initialTab={item.tab as "calculator" | "sequence" | "golden" | "recurrence" | "number"} standalone />}
      {item.component === "calculus" && <CalculusTools initialMode={item.tab as "derivative" | "integral" | "multi"} standalone />}
      {item.component === "unit" && <UnitConverter standalone />}
    </main>
    <SiteFooter />
  </>;
}