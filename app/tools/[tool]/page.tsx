import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { MathTools } from "@/components/math-tools";
import { CalculusTools } from "@/components/calculus-tools";
import { UnitConverter } from "@/components/unit-converter";
import { SiteFooter } from "@/components/site-footer";
import { ToolSelect } from "@/components/tool-select";

const toolPages = {
  fibonacci: { title:"Fibonacci calculator", description:"Calculate exact Fibonacci numbers by index with a free online Fibonacci calculator. Explore Fₙ, neighboring terms, exact values and digit counts.", intro:"Find the exact value of a Fibonacci term and inspect its neighboring terms.", group:"SEQUENCES", component:"math", tab:"calculator" },
  sequences: { title:"Sequence explorer", description:"Compare Fibonacci, Lucas, Tribonacci, triangular, square and powers-of-two sequences in an interactive sequence explorer.", intro:"Change the sequence family and watch its structure and growth unfold.", group:"SEQUENCES", component:"math", tab:"sequence" },
  "golden-ratio": { title:"Golden Ratio explorer", description:"Explore the Golden Ratio φ ≈ 1.618 and watch ratios of consecutive Fibonacci numbers converge toward it.", intro:"Follow consecutive Fibonacci ratios as they approach the mathematical constant φ.", group:"PROPORTION & LIMITS", component:"math", tab:"golden" },
  recurrence: { title:"Custom recurrence builder", description:"Build a custom second-order recurrence by choosing starting values and coefficients, then inspect its generated terms.", intro:"Choose initial values and coefficients, then generate a sequence from your own rule.", group:"SEQUENCES", component:"math", tab:"recurrence" },
  "number-theory": { title:"Number theory", description:"Use free number theory tools to calculate prime factorization, greatest common divisors (GCD) and least common multiples (LCM).", intro:"Investigate the multiplicative building blocks and shared divisors of integers.", group:"NUMBER SYSTEMS", component:"math", tab:"number" },
  derivative: { title:"Derivative & tangent", description:"Differentiate mathematical functions, evaluate derivatives and explore tangent lines and instantaneous rates of change.", intro:"Move from a function to its derivative, then see the tangent slope at a chosen point.", group:"CALCULUS", component:"calculus", tab:"derivative" },
  integral: { title:"Definite integral", description:"Calculate definite integrals numerically and visualize signed area under a curve with an interactive calculus tool.", intro:"Set an interval, approximate the integral and inspect the shaded area under the curve.", group:"CALCULUS", component:"calculus", tab:"integral" },
  multivariable: { title:"Multivariable calculus", description:"Explore partial derivatives, numerical gradients, gradient-vector fields, 3D function surfaces and double integrals.", intro:"Study how a function of two variables changes across a surface and a region.", group:"CALCULUS", component:"calculus", tab:"multi" },
  "unit-converter": { title:"Unit converter", description:"Convert length, mass, temperature, area, volume, speed, pressure, energy, power, time and digital storage across metric and imperial units.", intro:"Translate measurements between units in either direction, across eleven categories.", group:"MEASUREMENTS", component:"unit", tab:"" },
} as const;

export function generateStaticParams() { return Object.keys(toolPages).map(tool => ({ tool })); }
export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool } = await params;
  const item = toolPages[tool as keyof typeof toolPages];
  if (!item) return { title: "Math tool not found" };
  const canonical = "/tools/" + tool;
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      title: item.title + " | Fibonacci Visualized",
      description: item.description,
      url: canonical,
    },
    twitter: {
      card: "summary",
      title: item.title + " | Fibonacci Visualized",
      description: item.description,
    },
    robots: { index: true, follow: true },
  };
}
export default async function ToolDetailPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const item = toolPages[tool as keyof typeof toolPages];
  if (!item) notFound();
  return <>
    <SiteHeader />
    <main className="tools-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: item.title,
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          url: "https://fibonacci-visualized.netlify.app/tools/" + tool,
          description: item.description,
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author: { "@type": "Person", name: "Yasir Ali" },
        }).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://fibonacci-visualized.netlify.app/" },
            { "@type": "ListItem", position: 2, name: "Math Tools", item: "https://fibonacci-visualized.netlify.app/tools" },
            { "@type": "ListItem", position: 3, name: item.title, item: "https://fibonacci-visualized.netlify.app/tools/" + tool },
          ],
        }).replace(/</g, "\\u003c") }}
      />
      <section className="tool-detail-hero section-shell"><Link className="tool-back-link" href="/tools">← All math tools</Link><p className="eyebrow">{item.group} / INTERACTIVE TOOL</p><h1>{item.title.split(" & ")[0]}{item.title.includes(" & ") ? <> <em>& {item.title.split(" & ")[1]}</em></> : null}</h1><p>{item.intro}</p><ToolSelect label="JUMP TO ANOTHER TOOL" value={tool} basePath="/tools/" options={Object.entries(toolPages).map(([slug, value])=>({ value: slug, label: value.title }))} /></section>
      {item.component === "math" && <MathTools initialTab={item.tab as "calculator" | "sequence" | "golden" | "recurrence" | "number"} standalone />}
      {item.component === "calculus" && <CalculusTools initialMode={item.tab as "derivative" | "integral" | "multi"} standalone />}
      {item.component === "unit" && <UnitConverter standalone />}
    </main>
    <SiteFooter />
  </>;
}