"use client";

const insights = [
  {
    number: "01",
    title: "A sum with a shortcut",
    formula: "F₀ + … + Fₙ = Fₙ₊₂ − 1",
    description: "The sum of the first n Fibonacci numbers is one less than the next Fibonacci number two places beyond the last term.",
    detail: "For example, 0 + 1 + 1 + 2 + 3 = 7, while F₆ − 1 = 8 − 1 = 7.",
  },
  {
    number: "02",
    title: "A ratio that settles",
    formula: "Fₙ₊₁ / Fₙ → φ ≈ 1.6180339887",
    description: "As the sequence grows, the ratio of each Fibonacci number to its predecessor approaches the Golden Ratio.",
    detail: "The ratios oscillate around φ: 8/5 = 1.6, 13/8 = 1.625, and 21/13 ≈ 1.6154.",
  },
  {
    number: "03",
    title: "A pattern in phyllotaxis",
    formula: "… 8, 13, 21, 34 …",
    description: "Leaf, seed and scale arrangements can form spiral families whose counts are often neighboring Fibonacci numbers.",
    detail: "Sunflower heads and pinecones often show these paired spiral counts, although the exact numbers vary between specimens.",
  },
];

export function UnderstandingCheck() {
  return (
    <section className="insight-section section-shell" id="understanding">
      <header className="insight-heading">
        <div>
          <p className="eyebrow">A MOMENT OF INSIGHT</p>
          <h2>Small rules, <em>surprising patterns.</em></h2>
        </div>
        <p>Three connections that reveal how the Fibonacci sequence reaches beyond a simple list of numbers.</p>
      </header>
      <div className="insight-grid">
        {insights.map((insight) => (
          <article className="insight-card" key={insight.number}>
            <div className="insight-card-top">
              <span>{insight.number}</span>
              <i aria-hidden="true" />
            </div>
            <h3>{insight.title}</h3>
            <p className="insight-formula">{insight.formula}</p>
            <p className="insight-description">{insight.description}</p>
            <div className="insight-detail">
              <span>IN CONTEXT</span>
              <p>{insight.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
