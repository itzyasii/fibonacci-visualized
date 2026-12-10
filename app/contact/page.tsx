import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Fibonacci Visualized project to share feedback, report an issue, or suggest an improvement.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <p className="eyebrow"><span className="eyebrow-line" /> SAY HELLO</p>
        <h1>Questions, corrections, <em>ideas?</em></h1>
        <p className="legal-lede">
          Feedback helps make Fibonacci Visualized clearer, more useful, and
          more accessible. Choose the project issue tracker to share a report
          or suggestion.
        </p>
        <div className="legal-content">
          <section>
            <h2>Project feedback and support</h2>
            <p>
              Use the GitHub issue tracker for bug reports, mathematical
              corrections, accessibility feedback, and feature suggestions.
              Include the page URL and a short description so the issue can be
              understood and reproduced.
            </p>
            <a className="legal-action" href="https://github.com/itzyasii/fibonacci-visualized/issues" target="_blank" rel="noreferrer">
              Open project issues <span aria-hidden="true">↗</span>
            </a>
          </section>
          <section>
            <h2>Privacy or sensitive concerns</h2>
            <p>
              Please do not include passwords, personal information, or other
              sensitive details in public issues. If your message concerns
              privacy, describe the concern without sharing private data.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
