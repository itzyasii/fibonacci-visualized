import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "About Fibonacci Visualized",
  description: "Learn about Fibonacci Visualized, an independent educational project for exploring mathematical patterns through explanations and interactive tools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <p className="eyebrow"><span className="eyebrow-line" /> ABOUT THE PROJECT</p>
        <h1>Mathematics, made <em>explorable.</em></h1>
        <p className="legal-lede">
          Fibonacci Visualized is an independent educational project built to
          make mathematical ideas easier to see, question, and experiment with.
        </p>
        <div className="legal-content">
          <section>
            <h2>Why Fibonacci?</h2>
            <p>
              The Fibonacci sequence begins with a wonderfully simple rule:
              each term is the sum of the two before it. That small idea opens
              doors to recurrence relations, number theory, the Golden Ratio,
              visual patterns, and connections across mathematics.
            </p>
          </section>
          <section>
            <h2>What you can explore</h2>
            <p>
              The site brings together an interactive Fibonacci visualizer,
              explanations of mathematical ideas, an equation library, and a
              growing collection of focused tools for sequences, proportions,
              number theory, calculus, and measurement.
            </p>
            <p>
              Start with the <Link href="/">Fibonacci experience</Link>, browse
              the <Link href="/equations">equation library</Link>, or open the
              complete collection of <Link href="/tools">interactive math tools</Link>.
            </p>
          </section>
          <section>
            <h2>Who makes it?</h2>
            <p>
              Fibonacci Visualized is created by Yasir Ali and developed as
              part of <a href="https://yap-studios.vercel.app/" target="_blank" rel="noreferrer">YAP Studios</a>.
              The goal is to build thoughtful digital experiences that help
              people learn by exploring, not just by reading.
            </p>
          </section>
          <section>
            <h2>Corrections and ideas are welcome</h2>
            <p>
              Mathematics deserves careful explanations. If you spot an error,
              have an accessibility suggestion, or want to propose a useful
              addition, please get in touch through the project contact page.
            </p>
            <Link className="legal-action" href="/contact">Contact the project <span aria-hidden="true">↗</span></Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
