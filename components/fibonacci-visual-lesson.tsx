import Link from "next/link";

export function FibonacciVisualLesson() {
  const tiles = [
    { x: 0, y: 0, size: 3, n: 4 },
    { x: 3, y: 0, size: 2, n: 3 },
    { x: 3, y: 2, size: 1, n: 2 },
    { x: 4, y: 2, size: 1, n: 1 },
    { x: 0, y: 3, size: 5, n: 5 },
  ];
  return <section>
    <h2>6. See the recurrence in a rectangle</h2>
    <p>Squares with side lengths 1, 1, 2, 3 and 5 can be arranged into a 5 by 8 rectangle. Each new square has a side equal to the sum of the previous two side lengths. The rectangle grows while its long-to-short side ratio approaches φ.</p>
    <figure className="lesson-diagram">
      <svg viewBox="0 0 360 230" role="img" aria-labelledby="fib-diagram-title fib-diagram-desc">
        <title id="fib-diagram-title">Fibonacci squares forming an 8 by 5 rectangle</title>
        <desc id="fib-diagram-desc">Five squares with side lengths 3, 2, 1, 1 and 5 tile a rectangle. Their areas sum to 40.</desc>
        {tiles.map(({x,y,size,n}, i) => <g key={i}>
          <rect x={20+x*40} y={15+y*40} width={size*40} height={size*40} fill={i%2 ? "#dce5df" : "#e8e4d9"} stroke="#477c82" strokeWidth="1.5" />
          <text x={20+(x+size/2)*40} y={15+(y+size/2)*40} textAnchor="middle" dominantBaseline="middle" fill="#202b38" fontSize="15" fontWeight="600">{n}</text>
        </g>)}
      </svg>
      <figcaption>Square side lengths, not areas, follow the Fibonacci sequence. The full rectangle is 8 × 5.</figcaption>
    </figure>
    <p>Notice that 8/5 = 1.6. Adding the next square gives a 13 × 8 rectangle, with ratio 13/8 = 1.625. Both are close to φ, on opposite sides.</p>
    <h3>Where this model is useful</h3>
    <ul>
      <li><strong>Geometry:</strong> build a rectangle from adjacent squares and compare its proportions as it grows.</li>
      <li><strong>Algorithms:</strong> count ways to climb a staircase using steps of one or two. For n steps, the last move leaves n−1 or n−2 steps, so the counts obey the same recurrence. With one way to climb zero steps and one way to climb one step, the counts are Fₙ₊₁.</li>
      <li><strong>Plant patterns:</strong> some seed heads display spiral counts near consecutive Fibonacci numbers. This is a model of growth patterns, not a rule that every plant must follow.</li>
    </ul>
    <p>Try the <Link href="/tools/sequences">sequence explorer</Link> to compare growth rules, or use the <Link href="/tools/golden-ratio">Golden Ratio explorer</Link> to inspect consecutive ratios.</p>
  </section>;
}
