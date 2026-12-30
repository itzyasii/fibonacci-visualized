import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { FibonacciVisualLesson } from "@/components/fibonacci-visual-lesson";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Fibonacci Learning Guide: Recurrence, Ratios and Examples",
  description: "Learn to build the Fibonacci sequence, calculate consecutive ratios, and understand convergence to the Golden Ratio with worked examples and practice solutions.",
  alternates: { canonical: "/learn/fibonacci" },
  openGraph: { title: "Fibonacci Learning Guide | Fibonacci Visualized", url: "/learn/fibonacci", type: "article" },
};

export default function FibonacciGuide() {
  return <>
    <SiteHeader />
    <main className="legal-page">
      <p className="eyebrow">LEARNING GUIDE · SEQUENCES</p>
      <h1>Understanding the <em>Fibonacci sequence.</em></h1>
      <p className="legal-lede">Build the sequence by hand, investigate its ratios, and check your understanding with worked examples.</p>
      <div className="legal-content">
        <section>
          <h2>1. Start with a recurrence</h2>
          <p>Set F₀ = 0 and F₁ = 1. For every integer n ≥ 2, use Fₙ = Fₙ₋₁ + Fₙ₋₂. A recurrence defines a term using earlier terms; the starting values are essential because the same rule can generate different sequences.</p>
          <p>For example, F₂ = 1 + 0 = 1, F₃ = 1 + 1 = 2, and F₄ = 2 + 1 = 3. Continuing gives 0, 1, 1, 2, 3, 5, 8, 13, 21.</p>
        </section>
        <section>
          <h2>2. Worked example: find F₈</h2>
          <p>Starting from the two initial values, calculate each missing term in order. Keep the index separate from the value: F₈ is the ninth term under zero-based indexing.</p>
          <table><thead><tr><th scope="col">Index</th><th scope="col">Calculation</th><th scope="col">Value</th></tr></thead>
            <tbody>{[
              [2,"1 + 0",1],[3,"1 + 1",2],[4,"2 + 1",3],[5,"3 + 2",5],
              [6,"5 + 3",8],[7,"8 + 5",13],[8,"13 + 8",21]
            ].map(([n, calculation, value]) => <tr key={n}><th scope="row">F<sub>{n}</sub></th><td>{calculation}</td><td>{value}</td></tr>)}</tbody>
          </table>
          <p>Therefore F₈ = 21. Check the result with the <Link href="/tools/fibonacci">Fibonacci calculator</Link>.</p>
        </section>
        <section>
          <h2>3. Why consecutive ratios approach φ</h2>
          <p>For n ≥ 2, let rₙ = Fₙ / Fₙ₋₁. The recurrence gives rₙ = 1 + 1/rₙ₋₁ whenever the denominator is nonzero. If the ratios converge to a positive limit L, then L = 1 + 1/L, so L² − L − 1 = 0. The positive solution is φ = (1 + √5)/2 ≈ 1.618034.</p>
          <p>The limit calculation identifies the candidate; it does not by itself prove convergence. The ratios alternate around φ and approach it as n increases. For example, 13/8 = 1.625 and 21/13 ≈ 1.61538.</p>
          <p><Link href="/tools/golden-ratio">Explore the Golden Ratio ratios interactively</Link>.</p>
        </section>
        <section>
          <h2>4. Practice with solutions</h2>
          <p><strong>Question:</strong> If F₆ = 8 and F₇ = 13, find F₈ and F₉.</p>
          <details><summary>Show the worked solution</summary><p>F₈ = 13 + 8 = 21. Then F₉ = 21 + 13 = 34. Each step uses the two immediately preceding terms.</p></details>
          <p><strong>Question:</strong> Does starting with 2 and 1 produce the same sequence?</p>
          <details><summary>Show the worked solution</summary><p>No. It produces the Lucas sequence 2, 1, 3, 4, 7, 11, … . The recurrence is the same, but the initial values differ.</p></details>
          <p>Compare the two in the <Link href="/tools/sequences">sequence explorer</Link>.</p>
        </section>
        <section>
          <h2>5. Common mistakes</h2>
          <ul><li>Confusing the index n with the value Fₙ.</li><li>Dividing by F₀ = 0 when computing a ratio.</li><li>Treating φ as an exact ratio of every pair of consecutive terms.</li><li>Assuming every spiral in nature is a Fibonacci spiral.</li></ul>
        </section>
        <FibonacciVisualLesson />
      </div>
    </main>
    <SiteFooter />
  </>;
}
