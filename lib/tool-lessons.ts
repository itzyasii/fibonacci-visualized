export const toolLessons: Record<string, { experiment: string; steps: string[]; result: string; caution: string }> = {
  fibonacci: {
    experiment: "Calculate F₁₀ without listing every term",
    steps: ["Set the index to 10 in the calculator.", "Start with F₀ = 0 and F₁ = 1. Repeatedly add the previous two values.", "At index 8 the value is 21, at 9 it is 34, and at 10 it is 55."],
    result: "F₁₀ = 55. The neighboring values 34 and 89 satisfy 34 + 55 = 89.",
    caution: "Index 10 means the eleventh entry when counting from F₀."
  },
  sequences: {
    experiment: "Compare Fibonacci and Lucas numbers",
    steps: ["Choose the Fibonacci sequence and generate six terms.", "Switch to Lucas numbers with the same term count.", "Compare 0, 1, 1, 2, 3, 5 with 2, 1, 3, 4, 7, 11."],
    result: "Both use the same addition rule, but different starting values produce different sequences.",
    caution: "A recurrence alone does not determine a sequence; initial values matter."
  },
  "golden-ratio": {
    experiment: "Observe convergence to φ",
    steps: ["Inspect the ratio F₅/F₄ = 5/3.", "Compare it with F₆/F₅ = 8/5 and F₇/F₆ = 13/8.", "Compare each value with φ ≈ 1.618034."],
    result: "The ratios 1.6667, 1.6 and 1.625 alternate around φ, getting closer as the index grows.",
    caution: "The ratio F₁/F₀ is undefined because F₀ = 0."
  },
  recurrence: {
    experiment: "Build a different sequence",
    steps: ["Use initial values 2 and 1.", "Set both recurrence coefficients to 1.", "Generate terms and compare the result with the Fibonacci sequence."],
    result: "The sequence begins 2, 1, 3, 4, 7, 11: these are Lucas numbers.",
    caution: "Changing coefficients changes the recurrence; changing only initial values does not."
  },
  "number-theory": {
    experiment: "Find a common divisor",
    steps: ["Choose the greatest common divisor operation.", "Enter 48 and 18.", "Use 48 = 2 × 18 + 12, then 18 = 1 × 12 + 6, then 12 = 2 × 6."],
    result: "The greatest common divisor is 6. The least common multiple is 48 × 18 / 6 = 144.",
    caution: "The product formula for the least common multiple needs a nonzero greatest common divisor."
  },
  derivative: {
    experiment: "Measure the slope of a parabola",
    steps: ["Choose f(x) = x².", "Set the point to x = 2.", "Compare the tangent slope with the derivative f′(x) = 2x."],
    result: "At x = 2 the slope is 4, and the tangent line is y = 4x − 4.",
    caution: "A derivative gives the instantaneous slope, not the average slope over an interval."
  },
  integral: {
    experiment: "Accumulate area under a parabola",
    steps: ["Choose f(x) = x².", "Set the lower bound to 0 and upper bound to 1.", "Increase the approximation resolution and compare with the antiderivative x³/3."],
    result: "The exact integral is 1/3. Numerical estimates should approach this value.",
    caution: "A definite integral is signed: regions below the axis contribute negatively."
  },
  multivariable: {
    experiment: "Explore a surface gradient",
    steps: ["Choose the surface f(x,y) = x² + y² if available.", "Inspect the point (1, 2).", "Compute the partial derivatives 2x and 2y at that point."],
    result: "The gradient is (2, 4), pointing in the direction of steepest increase; its magnitude is √20.",
    caution: "A gradient is a vector in the input plane, not the height of the surface."
  },
  "unit-converter": {
    experiment: "Convert kilometres to miles",
    steps: ["Choose the length category.", "Enter 5 kilometres and select miles as the output.", "Compare with the conversion 1 mile = 1.609344 kilometres."],
    result: "5 km is approximately 3.10686 miles.",
    caution: "Keep extra precision during calculations and round only the final displayed value."
  }
};
