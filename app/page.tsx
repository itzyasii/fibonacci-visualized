import Link from "next/link";
import { FibonacciMark } from "@/components/fibonacci-mark";
import { FibonacciVisualizer } from "@/components/visualizer";
import { SiteFooter } from "@/components/site-footer";

const openingSequence = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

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
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Fibonacci Visualized home">
          <span className="brand-mark">
            <FibonacciMark />
          </span>
          <span>
            Fibonacci <span className="brand-light">Visualized</span>
          </span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#sequence">The sequence</a>
          <a href="#about">About</a>
          <a href="#nature">In nature</a>
          <a href="#learn">Learn</a>
        </nav>
      </header>

      <main>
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
              <Link className="text-link" href="/equations">Explore the equations <span aria-hidden="true">→</span></Link>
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
              aria-labelledby="spiral-title spiral-desc"
            >
              <title id="spiral-title">Golden spiral illustration</title>
              <desc id="spiral-desc">
                A mathematical spiral drawn over a subtle golden-ratio
                construction grid.
              </desc>
              <g className="spiral-grid">
                <path d="M40 40H480M40 120H480M40 200H480M40 280H480M40 360H480M40 40V400M120 40V400M200 40V400M280 40V400M360 40V400M440 40V400" />
                <rect x="120" y="40" width="320" height="320" />
                <rect x="120" y="40" width="200" height="200" />
                <rect x="200" y="120" width="120" height="120" />
              </g>
              <g className="spiral-tiles">
                <path d="M120 40H440V360H120V240H320V120H200V240H120Z" />
              </g>
              <path
                className="spiral-line"
                d="M440 200 C440 111.6 368.4 40 280 40 C191.6 40 120 111.6 120 200 C120 288.4 191.6 360 280 360 C368.4 360 440 288.4 440 200 C440 111.6 368.4 40 280 40"
              />
              <circle className="spiral-point" cx="280" cy="200" r="5" />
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
                <span className="sequence-index">F{index + 1}</span>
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


        <section className="discoveries-section section-shell" id="discoveries">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A UNIVERSE OF QUESTIONS</p>
              <h2>Curiosity goes <em>beyond numbers.</em></h2>
            </div>
            <p>From the strange rules of the quantum world to the scale of the cosmos, physics is full of ideas that stretch intuition.</p>
          </div>
          <div className="discovery-groups">
            <article className="discovery-group">
              <div className="discovery-group-heading"><span>01 / THE COSMOS</span><h3>Space</h3><p>Worlds, stars and the vastness between them.</p></div>
              <div className="discovery-facts">
                <div className="discovery-fact"><span className="discovery-symbol">◌</span><h4>Sixteen sunrises a day</h4><p>The International Space Station circles Earth roughly every 90 minutes. Its crew can see about 16 sunrises and sunsets in a 24-hour day.</p><a href="https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions/" target="_blank" rel="noreferrer">NASA · ISS facts ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">✧</span><h4>A teaspoon of a star</h4><p>A teaspoon of neutron-star material would have a mass comparable to Mount Everest. Matter is packed into an extraordinarily dense remnant.</p><a href="https://science.nasa.gov/universe/stories/quick-reads/whats-inside-a-dead-star/" target="_blank" rel="noreferrer">NASA · Neutron stars ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">◎</span><h4>A one-way boundary</h4><p>Inside a black hole’s event horizon, not even light can escape. Astronomers study the hot matter and motion around black holes to detect them.</p><a href="https://science.nasa.gov/universe/black-holes/anatomy/" target="_blank" rel="noreferrer">NASA · Black holes ↗</a></div>
              </div>
            </article>
            <article className="discovery-group">
              <div className="discovery-group-heading"><span>02 / THE VERY SMALL</span><h3>Quantum</h3><p>Nature at scales where everyday intuition breaks.</p></div>
              <div className="discovery-facts">
                <div className="discovery-fact"><span className="discovery-symbol">⌁</span><h4>Nature has a built-in uncertainty</h4><p>Position and momentum cannot both have arbitrarily small spreads in the same quantum state. This is a feature of the theory, not just poor instruments.</p><a href="https://plato.stanford.edu/entries/qt-uncertainty/" target="_blank" rel="noreferrer">Stanford Encyclopedia ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">⧖</span><h4>States can be superposed</h4><p>Quantum states can combine into superpositions. Their components can interfere, producing patterns that have no classical-wave or particle-only equivalent.</p><a href="https://www.bristol.ac.uk/qet-labs/outreach/quantum-timeline/theory/" target="_blank" rel="noreferrer">University of Bristol ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">↗</span><h4>Particles can tunnel</h4><p>Quantum tunnelling gives a particle a non-zero chance of crossing an energy barrier that classical physics says it could not cross.</p><a href="https://www.nobelprize.org/prizes/physics/1973/summary/" target="_blank" rel="noreferrer">Nobel Prize · Tunnelling ↗</a></div>
              </div>
            </article>
            <article className="discovery-group">
              <div className="discovery-group-heading"><span>03 / THE RULES OF REALITY</span><h3>Physics</h3><p>Elegant laws hiding inside everyday technology.</p></div>
              <div className="discovery-facts">
                <div className="discovery-fact"><span className="discovery-symbol">c</span><h4>Light has a defined speed</h4><p>In vacuum, light travels at exactly 299,792,458 metres per second. The value of c is fixed by the modern definition of the metre.</p><a href="https://www.nist.gov/si-redefinition/meter" target="_blank" rel="noreferrer">NIST · The metre ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">◷</span><h4>Your GPS uses relativity</h4><p>Satellite clocks run at a different rate from clocks on Earth. Relativistic corrections are essential for GPS positioning to work accurately.</p><a href="https://www.nist.gov/blogs/taking-measure/putting-einstein-test-worlds-most-accurate-clocks" target="_blank" rel="noreferrer">NIST · GPS and relativity ↗</a></div>
                <div className="discovery-fact"><span className="discovery-symbol">〰</span><h4>Sound needs something to travel through</h4><p>Sound is a mechanical disturbance carried by matter. In the near-vacuum of space, there is no air to carry the familiar sound waves.</p><a href="https://science.nasa.gov/solar-system/what-is-space/" target="_blank" rel="noreferrer">NASA · Space ↗</a></div>
              </div>
            </article>
          </div>
          <div className="discoveries-cta"><p>Want to see the mathematics behind these ideas?</p><Link className="button button-primary" href="/equations">Explore equations <span aria-hidden="true">↗</span></Link></div>
        </section>
\n        <section className="playground-preview section-shell" id="learn">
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

      <footer className="site-footer">
        <Link className="brand" href="/">
          <span className="brand-mark">
            <FibonacciMark />
          </span>
          <span>
            Fibonacci <span className="brand-light">Visualized</span>
          </span>
        </Link>
        <p>
          An educational experience by{" "}
          <a
            href="https://yap-studios.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            YAP Studios
          </a>
          .
        </p>
      </footer>
    </>
  );
}
