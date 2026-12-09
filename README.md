# Fibonacci Visualized

An interactive mathematics publication built with **Next.js, React and TypeScript**. Explore the Fibonacci sequence, the Golden Ratio, mathematical equations, scientific exhibits and a collection of browser-based math tools.

**Live site:** [fibonacci-visualized.netlify.app](https://fibonacci-visualized.netlify.app/)

## Explore

- **Fibonacci visualizer** — generate terms, adjust starting values, follow the sequence, explore the logarithmic spiral, and export data.
- **Equations library** — read accessible explanations of landmark equations, their symbols and mathematical history.
- **Scientific discoveries** — interactive exhibits covering space, quantum physics and physical phenomena.
- **Math workspace** — nine dedicated tools:
  - Fibonacci calculator (exact BigInt terms, F₀–F₅₀₀₀)
  - Sequence explorer (Fibonacci, Lucas, Tribonacci, triangular, square and powers of two)
  - Golden Ratio explorer
  - Custom second-order recurrence builder
  - Number theory (prime factorization, GCD and LCM)
  - Derivative and tangent explorer
  - Definite integral approximation
  - Multivariable calculus (partial derivatives, gradient field, surface and double integral)
  - Metric, imperial and scientific unit converter

## Technology

- Next.js App Router, React 19 and TypeScript
- Server-rendered/static route content with isolated client-side interactive components
- BigInt for exact integer sequence calculations
- CSS and SVG for responsive mathematical/scientific visualizations
- Vitest, ESLint and TypeScript checks in GitHub Actions

## Local development

Use Node.js 22 (see `.nvmrc`).

```bash
git clone https://github.com/itzyasii/fibonacci-visualized.git
cd fibonacci-visualized
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs these checks for pushes and pull requests.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Fibonacci visualizer and discovery |
| `/equations` | Equations explained |
| `/tools` | Math tools directory |
| `/tools/fibonacci` | Fibonacci calculator |
| `/tools/sequences` | Sequence explorer |
| `/tools/golden-ratio` | Golden Ratio explorer |
| `/tools/recurrence` | Recurrence builder |
| `/tools/number-theory` | Number theory |
| `/tools/derivative` | Derivatives and tangents |
| `/tools/integral` | Definite integrals |
| `/tools/multivariable` | Multivariable calculus |
| `/tools/unit-converter` | Unit conversion |

## Project notes

- The Fibonacci convention is **F₀ = 0, F₁ = 1**.
- Calculus expressions are parsed by a restricted mathematical parser; arbitrary JavaScript is not evaluated.
- Numerical integration and visual sampling are approximations, and the relevant pages explain their methods.
- The root-level `index.html`, `script.js`, `style.css` and `style_nature.css` are retained as legacy implementation references during the migration. The current Next.js application is started with `npm run dev` and built with `npm run build`; do not open the legacy HTML file as the current application.

## License

MIT — see [LICENSE](LICENSE).

## Author

**Yasir Ali** · [GitHub](https://github.com/itzyasii)
