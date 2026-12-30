import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };
import { SiteHeader } from "@/components/site-header";
import { FibonacciVisualizer } from "@/components/visualizer";
import { SiteFooter } from "@/components/site-footer";
import { DiscoveryGallery } from "@/components/discovery-gallery";
import { UnderstandingCheck } from "@/components/understanding-check";

const openingSequence = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];

const natureExamples = [
  {
    icon: "✳",
    title: "Sunflower seeds",
    description:
      "Seed arrangements in many sunflower heads form interlocking spirals whose counts are often neighboring Fibonacci numbers.",
  },
  {
    icon: "◌",
    title: "Pinecones",
    description:
      "The scales on many pinecones form visible spiral families that commonly follow consecutive Fibonacci counts.",
  },
  {
    icon: "✿",
    title: "Plant growth",
    description:
      "Leaves and other plant structures can show phyllotactic patterns that help distribute growth around a stem.",
  },
  {
    icon: "◎",
    title: "Spiral galaxies",
    description:
      "Some spiral galaxies have graceful arms, offering a striking visual comparison with mathematical spirals.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader home />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Fibonacci Visualized",
            url: "https://fibonacci-visualized.netlify.app/",
            description: "Interactive tool to visualize the Fibonacci sequence, Golden Ratio and Golden Spiral.",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Person", name: "Yasir Ali" },
          }).replace(/</g, "\\u003c") }}
        />
        <section className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" /> MATHEMATICS · PATTERNS ·
              DISCOVERY
            </p>
            <h1>
              Discover the patterns hidden in <em>numbers.</em>
            </h1>
            <p className="hero-description">
              Explore the Fibonacci sequence, follow the Golden Ratio, and see
              how a simple mathematical idea creates endlessly fascinating
              patterns.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#sequence">Explore the sequence <span aria-hidden="true">↗</span></a>
              <Link className="text-link" href="/tools">Open the math workspace <span aria-hidden="true">→</span></Link>
              <Link className="text-link" href="/learn/fibonacci">Read the learning guide →</Link>
            </div>
            <div className="hero-note">
              <span className="note-dot" />
              An interactive mathematics learning experience
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="Illustration of a Fibonacci spiral"
          >
            <div className="art-caption">
              FIG. 01 <span>THE GOLDEN SPIRAL</span>
            </div>
            <svg
              className="spiral-art"
              viewBox="0 0 520 440"
              role="img"
              focusable="false"
              aria-labelledby="spiral-title spiral-desc"
            >
              <title id="spiral-title">The Golden Spiral in motion</title>
              <desc id="spiral-desc">
                A logarithmic spiral grows outward by the golden ratio, with a
                softly moving point tracing its outer orbit.
              </desc>
              <defs>
                <radialGradient id="spiral-wash">
                  <stop offset="0" stopColor="#d5a34a" stopOpacity=".15" />
                  <stop offset="1" stopColor="#d5a34a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="spiral-stroke" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stopColor="#477c82" />
                  <stop offset=".52" stopColor="#b58a4a" />
                  <stop offset="1" stopColor="#d5a34a" />
                </linearGradient>
              </defs>
              <circle className="spiral-wash" cx="260" cy="220" r="190" fill="url(#spiral-wash)" />
              <g className="spiral-grid">
                <circle cx="260" cy="220" r="44" />
                <circle cx="260" cy="220" r="88" />
                <circle cx="260" cy="220" r="132" />
                <circle cx="260" cy="220" r="176" />
                <path d="M54 220H466M260 24V416" />
                <path d="M84 64L436 376M84 376L436 64" opacity=".45" />
              </g>
              <path className="spiral-guide" d="M260 220L436 220" />
              <path className="spiral-line" pathLength="1" d="M260.55 220.00 L260.55 220.03 L260.56 220.06 L260.57 220.09 L260.57 220.12 L260.57 220.15 L260.57 220.19 L260.57 220.22 L260.57 220.25 L260.56 220.29 L260.56 220.32 L260.55 220.36 L260.54 220.39 L260.52 220.42 L260.51 220.46 L260.49 220.49 L260.47 220.53 L260.45 220.56 L260.43 220.59 L260.40 220.62 L260.38 220.65 L260.35 220.68 L260.32 220.71 L260.28 220.74 L260.25 220.76 L260.21 220.79 L260.17 220.81 L260.13 220.83 L260.09 220.85 L260.05 220.87 L260.00 220.88 L259.95 220.90 L259.90 220.91 L259.85 220.92 L259.80 220.92 L259.75 220.93 L259.70 220.93 L259.65 220.92 L259.59 220.92 L259.54 220.91 L259.48 220.90 L259.43 220.88 L259.37 220.87 L259.31 220.85 L259.26 220.82 L259.20 220.80 L259.15 220.76 L259.10 220.73 L259.05 220.69 L258.99 220.65 L258.94 220.61 L258.90 220.56 L258.85 220.51 L258.81 220.46 L258.76 220.40 L258.72 220.34 L258.69 220.28 L258.65 220.21 L258.62 220.14 L258.59 220.07 L258.57 220.00 L258.55 219.92 L258.53 219.85 L258.52 219.77 L258.51 219.68 L258.50 219.60 L258.50 219.51 L258.51 219.43 L258.51 219.34 L258.53 219.25 L258.55 219.16 L258.57 219.07 L258.60 218.98 L258.63 218.89 L258.67 218.80 L258.71 218.71 L258.76 218.63 L258.82 218.54 L258.88 218.45 L258.94 218.37 L259.01 218.29 L259.09 218.21 L259.17 218.14 L259.26 218.07 L259.35 218.00 L259.45 217.94 L259.55 217.88 L259.65 217.82 L259.77 217.77 L259.88 217.72 L260.00 217.68 L260.12 217.65 L260.25 217.62 L260.38 217.60 L260.51 217.59 L260.65 217.58 L260.79 217.58 L260.93 217.58 L261.07 217.60 L261.21 217.62 L261.36 217.65 L261.50 217.68 L261.65 217.73 L261.79 217.78 L261.94 217.85 L262.08 217.92 L262.22 218.00 L262.36 218.09 L262.50 218.18 L262.63 218.29 L262.76 218.40 L262.89 218.53 L263.01 218.66 L263.13 218.80 L263.24 218.95 L263.34 219.11 L263.44 219.27 L263.53 219.44 L263.61 219.62 L263.68 219.81 L263.75 220.00 L263.80 220.20 L263.85 220.40 L263.88 220.61 L263.91 220.83 L263.92 221.05 L263.92 221.27 L263.91 221.50 L263.89 221.73 L263.86 221.96 L263.81 222.20 L263.75 222.43 L263.67 222.67 L263.59 222.90 L263.49 223.14 L263.37 223.37 L263.24 223.60 L263.10 223.82 L262.94 224.05 L262.77 224.26 L262.58 224.47 L262.38 224.68 L262.17 224.87 L261.94 225.06 L261.70 225.24 L261.45 225.40 L261.18 225.56 L260.90 225.71 L260.61 225.84 L260.31 225.96 L260.00 226.06 L259.68 226.15 L259.35 226.23 L259.00 226.28 L258.66 226.32 L258.30 226.34 L257.94 226.35 L257.57 226.33 L257.20 226.30 L256.82 226.24 L256.44 226.16 L256.06 226.06 L255.68 225.95 L255.30 225.80 L254.92 225.64 L254.55 225.45 L254.18 225.24 L253.81 225.01 L253.45 224.76 L253.10 224.48 L252.76 224.18 L252.44 223.85 L252.12 223.51 L251.82 223.14 L251.53 222.75 L251.26 222.34 L251.00 221.91 L250.77 221.46 L250.55 220.99 L250.36 220.51 L250.19 220.00 L250.05 219.48 L249.93 218.94 L249.84 218.39 L249.77 217.83 L249.73 217.25 L249.73 216.66 L249.76 216.07 L249.81 215.46 L249.90 214.86 L250.03 214.24 L250.19 213.63 L250.38 213.01 L250.61 212.40 L250.88 211.78 L251.18 211.18 L251.52 210.58 L251.89 209.99 L252.31 209.41 L252.75 208.84 L253.24 208.29 L253.76 207.76 L254.32 207.25 L254.92 206.76 L255.55 206.29 L256.21 205.85 L256.91 205.44 L257.63 205.06 L258.39 204.72 L259.18 204.40 L260.00 204.13 L260.84 203.90 L261.71 203.70 L262.60 203.55 L263.52 203.45 L264.45 203.39 L265.40 203.38 L266.36 203.42 L267.34 203.52 L268.32 203.66 L269.32 203.87 L270.31 204.12 L271.31 204.44 L272.30 204.81 L273.29 205.24 L274.27 205.73 L275.24 206.27 L276.20 206.88 L277.14 207.55 L278.05 208.28 L278.94 209.06 L279.80 209.91 L280.63 210.81 L281.43 211.78 L282.18 212.79 L282.89 213.87 L283.56 214.99 L284.17 216.17 L284.73 217.40 L285.23 218.68 L285.68 220.00 L286.06 221.37 L286.37 222.77 L286.61 224.21 L286.78 225.69 L286.87 227.20 L286.89 228.74 L286.82 230.30 L286.67 231.87 L286.43 233.47 L286.11 235.07 L285.69 236.68 L285.18 238.30 L284.58 239.91 L283.89 241.51 L283.10 243.10 L282.21 244.67 L281.23 246.21 L280.15 247.73 L278.97 249.21 L277.70 250.65 L276.33 252.04 L274.86 253.38 L273.31 254.67 L271.66 255.89 L269.92 257.04 L268.10 258.11 L266.19 259.11 L264.21 260.02 L262.14 260.83 L260.00 261.55 L257.79 262.16 L255.52 262.67 L253.18 263.06 L250.79 263.33 L248.35 263.48 L245.86 263.51 L243.34 263.40 L240.79 263.15 L238.21 262.77 L235.61 262.24 L233.00 261.57 L230.40 260.75 L227.79 259.78 L225.20 258.65 L222.63 257.37 L220.09 255.94 L217.59 254.34 L215.14 252.60 L212.74 250.69 L210.41 248.63 L208.15 246.42 L205.98 244.05 L203.90 241.53 L201.93 238.87 L200.07 236.06 L198.33 233.11 L196.72 230.02 L195.25 226.81 L193.93 223.46 L192.77 220.00 L191.78 216.42 L190.96 212.74 L190.33 208.97 L189.89 205.10 L189.64 201.15 L189.61 197.13 L189.78 193.05 L190.18 188.91 L190.80 184.74 L191.65 180.54 L192.74 176.32 L194.07 172.10 L195.64 167.88 L197.46 163.69 L199.53 159.53 L201.86 155.42 L204.43 151.38 L207.26 147.41 L210.34 143.53 L213.67 139.76 L217.26 136.11 L221.09 132.60 L225.16 129.24 L229.47 126.04 L234.02 123.03 L238.79 120.22 L243.78 117.61 L248.99 115.24 L254.40 113.10 L260.00 111.23 L265.78 109.62 L271.74 108.30 L277.85 107.27 L284.11 106.55 L290.50 106.16 L297.01 106.10 L303.61 106.38 L310.30 107.02 L317.05 108.03 L323.85 109.41 L330.67 111.17 L337.51 113.32 L344.33 115.87 L351.11 118.81 L357.84 122.16 L364.49 125.92 L371.03 130.09 L377.46 134.66 L383.73 139.65 L389.83 145.04 L395.74 150.84 L401.42 157.04 L406.86 163.63 L412.03 170.60 L416.90 177.96 L421.46 185.68 L425.67 193.76 L429.51 202.18 L432.96 210.94 L436.00 220.00" />
              <circle className="spiral-origin-ring" cx="260" cy="220" r="9" />
              <circle className="spiral-point" cx="260" cy="220" r="3.5" />
              <g className="spiral-orbit">
                <circle className="spiral-orbit-halo" cx="436" cy="220" r="9" />
                <circle className="spiral-orbit-point" cx="436" cy="220" r="3.5" />
              </g>
              <text className="spiral-math-label" x="274" y="207">φ</text>
            </svg>
            <div className="art-footer">
              <span>φ</span> ≈ 1.6180339887
            </div>
          </div>
        </section>

        <section className="sequence-section section-shell" id="sequence">
          <div className="section-heading">
            <div>
              <p className="eyebrow">START WITH TWO NUMBERS</p>
              <h2>A sequence of discoveries.</h2>
            </div>
            <p>
              Each new term is formed by adding the two that came before it.
            </p>
          </div>
          <div
            className="sequence-strip"
            aria-label="First twelve Fibonacci numbers"
          >
            {openingSequence.map((number, index) => (
              <div className="sequence-cell" key={index}>
                <span className="sequence-index">F{index}</span>
                <span className="sequence-number">{number}</span>
              </div>
            ))}
          </div>
          <p className="sequence-caption">
            1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 …
          </p>
        </section>

        <FibonacciVisualizer />

        <section className="intro-section section-shell" id="about">
          <div className="intro-label">
            <span className="section-number">01</span>
            <span>THE IDEA</span>
          </div>
          <div className="intro-content">
            <h2>
              A simple rule. <em>Remarkable growth.</em>
            </h2>
            <p>
              The Fibonacci sequence is a series of numbers in which each term
              is the sum of the two preceding terms. Starting with 0 and 1, the
              sequence continues 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144…
            </p>
            <div className="formula-panel">
              <span className="formula-label">THE RECURSIVE RULE</span>
              <p>
                <i>F</i>
                <sub>n</sub> = <i>F</i>
                <sub>n−1</sub> + <i>F</i>
                <sub>n−2</sub>
              </p>
              <span className="formula-note">
                For n ≥ 2, with F₀ = 0 and F₁ = 1
              </span>
            </div>
          </div>
        </section>

        <section className="nature-section section-shell" id="nature">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MATHEMATICS IN THE WORLD</p>
              <h2>Patterns found in nature.</h2>
            </div>
            <p>
              Fibonacci-like arrangements appear in many natural growth
              patterns, though nature is wonderfully varied.
            </p>
          </div>
          <div className="nature-grid">
            {natureExamples.map((item, index) => (
              <article className="nature-card" key={item.title}>
                <span className="nature-index">0{index + 1}</span>
                <span className="nature-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>


        <UnderstandingCheck />

        <DiscoveryGallery />

        <section className="playground-preview section-shell" id="learn">
          <div className="playground-card">
            <div>
              <p className="eyebrow">A CLOSER LOOK</p>
              <h2>
                Mathematics is better when you can <em>experiment.</em>
              </h2>
              <p>
                The sequence is a starting point. Keep exploring the
                relationships, structures and surprising ideas that mathematics
                makes visible.
              </p>
            </div>
            <div className="playground-symbol" aria-hidden="true">
              φ
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
