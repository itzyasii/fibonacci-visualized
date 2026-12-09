import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { FibonacciMark } from "@/components/fibonacci-mark";

export const metadata: Metadata = {
  title: "Equations Explained — The Ideas and Thinkers Behind Them",
  description: "Explore landmark equations in mathematics and physics. Learn what each equation means, how to read its symbols, and the thinkers who developed the ideas.",
  alternates: { canonical: "/equations" },
  openGraph: {
    title: "Equations Explained | Fibonacci Visualized",
    description: "The ideas, symbols and thinkers behind landmark equations in mathematics and physics.",
    url: "/equations",
    type: "article",
  },
  twitter: {
    card: "summary",
    title: "Equations Explained | Fibonacci Visualized",
    description: "Explore landmark equations in mathematics and physics, with clear explanations of their symbols, history and meaning.",
  },
  robots: { index: true, follow: true },
};

const equations = [
  {
    number: "01",
    field: "SEQUENCES · NUMBER THEORY",
    title: "The Fibonacci recurrence",
    formula: "Fₙ = Fₙ₋₁ + Fₙ₋₂",
    lines: [],
    conditions: "F₀ = 0,  F₁ = 1",
    meaning: "Every term is built by adding the two terms immediately before it. Start with 0 and 1: the next term is 1, then 2, then 3, then 5. The rule is simple, but its patterns connect to combinatorics, number theory, growth models and the Golden Ratio.",
    symbols: [
      ["Fₙ", "The term at position n."],
      ["Fₙ₋₁", "The term immediately before it."],
      ["Fₙ₋₂", "The term two positions before it."],
    ],
    thinker: "No single inventor is known. Related patterns were studied in Indian prosody centuries before Fibonacci, with important accounts associated with Virahanka, Gopala and Hemachandra. Leonardo of Pisa (Fibonacci) presented the rabbit problem in Liber Abaci (1202), helping introduce the sequence to a European readership.",
    attribution: "Earlier mathematical history · popularized in Europe by Fibonacci",
    note: "The name “Fibonacci sequence” came much later; the underlying recurrence did not begin with Fibonacci.",
  },
  {
    number: "02",
    field: "CLASSICAL MECHANICS",
    title: "Newton’s second law",
    formula: "ΣF = dp / dt",
    lines: [],
    conditions: "For constant mass:  ΣF = ma",
    meaning: "The net force on an object equals the rate at which its momentum changes. If the object's mass stays constant, momentum change reduces to mass multiplied by acceleration. More net force means a greater change in motion; more mass means more force is needed for the same acceleration.",
    symbols: [
      ["ΣF", "The vector sum of all external forces."],
      ["p", "Momentum: mass multiplied by velocity."],
      ["m", "Mass of the object."],
      ["a", "Acceleration: the rate of change of velocity."],
    ],
    thinker: "Isaac Newton formulated the laws of motion in Philosophiæ Naturalis Principia Mathematica (1687). His work built on a long line of investigations into motion, including those of Galileo Galilei and others.",
    attribution: "Isaac Newton · 1687",
    note: "The compact F = ma form assumes constant mass and is not the most general statement of the law.",
  },
  {
    number: "03",
    field: "GRAVITATION",
    title: "Newton’s law of universal gravitation",
    formula: "F = G · m₁m₂ / r²",
    lines: [],
    conditions: "Magnitude of the force between two point masses",
    meaning: "Every pair of masses attracts each other. The force grows with either mass and weakens with the square of the distance between their centres. Double the distance and the force becomes one quarter as strong.",
    symbols: [
      ["F", "Magnitude of the gravitational attraction."],
      ["G", "Universal gravitational constant."],
      ["m₁, m₂", "The two masses."],
      ["r", "Distance between their centres."],
    ],
    thinker: "Isaac Newton published the universal law in 1687. It unified the motion of falling objects on Earth with the motion of the Moon and planets in one mathematical framework.",
    attribution: "Isaac Newton · 1687",
    note: "Einstein’s general theory of relativity later provided a deeper description of gravity as the geometry of spacetime.",
  },
  {
    number: "04",
    field: "ELECTROMAGNETISM",
    title: "Maxwell’s equations",
    formula: "∇ · E = ρ / ε₀",
    lines: [
      "∇ · B = 0",
      "∇ × E = −∂B / ∂t",
      "∇ × B = μ₀J + μ₀ε₀ ∂E / ∂t",
    ],
    meaning: "Together, these four equations describe how electric and magnetic fields are produced and how they change. They show that changing electric and magnetic fields sustain one another as electromagnetic waves — including visible light — travel through space.",
    symbols: [
      ["E", "Electric field."],
      ["B", "Magnetic field."],
      ["ρ", "Electric charge density."],
      ["J", "Electric current density."],
      ["ε₀, μ₀", "Permittivity and permeability of free space."],
      ["∇", "The vector differential operator; divergence and curl describe field structure."],
    ],
    thinker: "James Clerk Maxwell unified earlier discoveries by Gauss, Faraday, Ampère and others into a theory of electromagnetism in the 19th century. The compact vector notation shown here was streamlined after Maxwell, notably by Oliver Heaviside.",
    attribution: "James Clerk Maxwell · 1860s; modern vector form refined later",
    note: "These are the macroscopic vacuum-free-space forms in SI units, with charge and current sources.",
  },
  {
    number: "05",
    field: "SPECIAL RELATIVITY",
    title: "Mass–energy equivalence",
    formula: "E₀ = mc²",
    lines: [],
    conditions: "Rest energy of an object",
    meaning: "Mass is a form of energy. Even an object at rest has energy because of its mass. The speed of light is squared in the relationship, so a small amount of mass corresponds to an enormous amount of energy.",
    symbols: [
      ["E₀", "Rest energy."],
      ["m", "Invariant (rest) mass."],
      ["c", "Speed of light in vacuum."],
    ],
    thinker: "Albert Einstein established mass–energy equivalence through special relativity in 1905. The familiar compact equation is a later shorthand for the result; his original paper derived the relationship in a different form.",
    attribution: "Albert Einstein · 1905",
    note: "E₀ = mc² is specifically the rest-energy relation; total energy also depends on momentum.",
  },
  {
    number: "06",
    field: "QUANTUM MECHANICS",
    title: "The Schrödinger equation",
    formula: "iℏ ∂ψ / ∂t = Ĥψ",
    lines: [],
    conditions: "Time-dependent form",
    meaning: "This equation describes how a quantum system's state changes over time. The wavefunction ψ encodes the state; the Hamiltonian Ĥ represents the system's energy and dynamics. Solving the equation lets physicists predict how the state evolves.",
    symbols: [
      ["i", "The imaginary unit, where i² = −1."],
      ["ℏ", "Reduced Planck constant: h / 2π."],
      ["ψ", "The quantum state or wavefunction."],
      ["Ĥ", "Hamiltonian operator, representing total energy."],
      ["t", "Time."],
    ],
    thinker: "Erwin Schrödinger introduced wave mechanics in 1926, building on the emerging quantum theory and Louis de Broglie's proposal that matter has wave-like properties.",
    attribution: "Erwin Schrödinger · 1926",
    note: "The wavefunction is not simply a water-like wave. Its squared magnitude is used to calculate probability density in the usual position representation.",
  },
  {
    number: "07",
    field: "QUANTUM MECHANICS",
    title: "Heisenberg’s uncertainty principle",
    formula: "Δx · Δp ≥ ℏ / 2",
    conditions: "",
    lines: [],
    meaning: "A quantum particle cannot have an arbitrarily precise position and momentum at the same time. This is not merely a limitation of imperfect instruments; it is built into the mathematical structure of quantum mechanics.",
    symbols: [
      ["Δx", "Uncertainty (spread) in position."],
      ["Δp", "Uncertainty (spread) in momentum."],
      ["ℏ", "Reduced Planck constant."],
    ],
    thinker: "Werner Heisenberg formulated the uncertainty principle in 1927 as part of the development of quantum mechanics. Its modern mathematical treatment is closely tied to the non-commuting position and momentum operators.",
    attribution: "Werner Heisenberg · 1927",
    note: "The inequality describes standard deviations in a quantum state, not a statement that measurement necessarily disturbs a particle by a fixed amount.",
  },
  {
    number: "08",
    field: "GEOMETRY",
    title: "The Pythagorean theorem",
    formula: "a² + b² = c²",
    lines: [],
    conditions: "For a right-angled triangle",
    meaning: "The square of the longest side (the hypotenuse) equals the sum of the squares of the other two sides. It connects geometry to algebra and is used in surveying, architecture, navigation and physics.",
    symbols: [
      ["a, b", "The two sides that meet at the right angle."],
      ["c", "The hypotenuse, opposite the right angle."],
    ],
    thinker: "No single inventor can be securely identified. The relationship was known in Babylonian mathematics before Pythagoras; the theorem is named after the Greek mathematical tradition associated with him.",
    attribution: "Ancient Babylonian and Greek mathematics · no confirmed sole inventor",
    note: "The theorem is about Euclidean geometry. On curved surfaces, the corresponding relationships are different.",
  },
];

const references = [
  { label: "MacTutor — Fibonacci biography and Liber Abaci", url: "https://mathshistory.st-andrews.ac.uk/Biographies/Fibonacci/" },
  { label: "George Gheverghese Joseph — Fibonacci numbers in ancient and medieval India", url: "https://www.cs.cornell.edu/courses/cs2110/2016fa/L23-Fibonacci/Singh-so-called-Fibs.pdf" },
  { label: "Stanford Encyclopedia — The Uncertainty Principle", url: "https://plato.stanford.edu/entries/qt-uncertainty/" },
  { label: "Stanford Encyclopedia — Mass and Energy", url: "https://plato.stanford.edu/entries/equivME/" },
  { label: "OpenStax — Maxwell’s Equations", url: "https://openstax.org/books/college-physics/pages/24-1-maxwells-equations-electromagnetic-waves-predicted-and-observed" },
  { label: "University of Bristol — Quantum theory timeline", url: "https://www.bristol.ac.uk/qet-labs/outreach/quantum-timeline/theory/" },
];

export default function EquationsPage() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Fibonacci Visualized home">
          <span className="brand-mark"><FibonacciMark /></span>
          <span>Fibonacci <span className="brand-light">Visualized</span></span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/equations" aria-current="page">Equations</Link>
          <Link href="/#discoveries">Discoveries</Link>
        </nav>
      </header>

      <main className="equations-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Equations Explained — The Ideas and Thinkers Behind Them",
          description: "Explore landmark equations in mathematics and physics, understand their symbols, and learn about the people and history behind them.",
          author: { "@type": "Person", name: "Yasir Ali" },
          publisher: { "@type": "Organization", name: "Fibonacci Visualized" },
          mainEntityOfPage: "https://fibonacci-visualized.netlify.app/equations",
        }).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://fibonacci-visualized.netlify.app/" },
            { "@type": "ListItem", position: 2, name: "Equations", item: "https://fibonacci-visualized.netlify.app/equations" },
          ],
        }).replace(/</g, "\\u003c") }}
      />
        <section className="equations-hero section-shell">
          <p className="eyebrow"><span className="eyebrow-line" /> THE LANGUAGE OF NATURE</p>
          <h1>Every equation has a <em>story.</em></h1>
          <p className="equations-intro">An equation is more than symbols on a page. It is a compact idea — a way to describe a pattern, explain a force, or predict what happens next. Meet the relationships, and the thinkers who helped us see them.</p>
          <div className="equations-meta"><span>08 EQUATIONS</span><span>MATHEMATICS · PHYSICS · QUANTUM THEORY</span></div>
        </section>

        <section className="equation-list section-shell" aria-label="Explained equations">
          {equations.map((item) => (
            <article className="equation-card" id={`equation-${item.number}`} key={item.number}>
              <div className="equation-card-top">
                <span className="equation-number">{item.number}</span>
                <span className="equation-field">{item.field}</span>
              </div>
              <h2>{item.title}</h2>
              <div className="equation-display" aria-label={item.formula}>
                <span>{item.formula}</span>
                {item.lines?.map((line) => <span className="equation-secondary-line" key={line}>{line}</span>)}
              </div>
              {item.conditions && <p className="equation-condition">{item.conditions}</p>}
              <p className="equation-meaning">{item.meaning}</p>
              <div className="equation-detail-grid">
                <div>
                  <h3>Read the symbols</h3>
                  <dl className="symbol-list">
                    {item.symbols.map(([symbol, definition]) => (
                      <div key={symbol}><dt>{symbol}</dt><dd>{definition}</dd></div>
                    ))}
                  </dl>
                </div>
                <div className="thinker-note">
                  <span className="thinker-kicker">THE THINKER · THE HISTORY</span>
                  <h3>{item.attribution}</h3>
                  <p>{item.thinker}</p>
                  <p className="history-caveat">{item.note}</p>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="equation-references section-shell">
          <p className="eyebrow">GO FURTHER</p>
          <h2>Good ideas have <em>histories.</em></h2>
          <p>Attributions are kept deliberately careful: many equations grew from work across cultures and generations, rather than appearing fully formed from one person.</p>
          <ul>{references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.label} ↗</a></li>)}</ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
