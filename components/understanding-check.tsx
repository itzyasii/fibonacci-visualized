"use client";

import { useMemo, useState } from "react";

const lessons = [
  {
    number: "01", tag: "IDENTITY · TELESCOPING SUM", title: "A sum with a shortcut",
    formula: "F₀ + F₁ + … + Fₙ = Fₙ₊₂ − 1",
    concept: "A whole run of Fibonacci numbers can be added without adding them one by one. The total is the term two positions beyond the last one, minus one.",
    worked: "For n = 4: 0 + 1 + 1 + 2 + 3 = 7, and F₆ − 1 = 8 − 1 = 7.",
    prompt: "Using the identity, what is F₀ + F₁ + … + F₆?",
    options: ["20", "21", "33"], answer: 0,
    feedback: "F₈ − 1 = 21 − 1 = 20. The identity turns seven additions into one lookup and a subtraction.",
    why: ["Correct: F₈ is 21, so the sum through F₆ is 20.", "21 is F₈ itself; the identity says to subtract one.", "33 is not F₈ − 1. Check the index: n = 6 means n + 2 = 8."],
    deeper: "Why does it work? Write each term as a difference: Fₖ = Fₖ₊₂ − Fₖ₊₁. When these differences are added, the middle terms cancel (a telescoping sum), leaving Fₙ₊₂ − F₁. Since F₁ = 1, the result is Fₙ₊₂ − 1."
  },
  {
    number: "02", tag: "LIMIT · GOLDEN RATIO", title: "A ratio that settles",
    formula: "Fₙ₊₁ / Fₙ → φ = (1 + √5) / 2",
    concept: "Divide each Fibonacci term by the one before it. The ratios oscillate around a value, then get closer and closer to the Golden Ratio.",
    worked: "Examples: 5/3 ≈ 1.6667, 8/5 = 1.6, 13/8 = 1.625, 21/13 ≈ 1.6154.",
    prompt: "Which statement best describes the ratio as n becomes large?",
    options: ["It becomes exactly 2", "It approaches 1.618…, the Golden Ratio", "It keeps increasing without a limit"], answer: 1,
    feedback: "The ratio approaches φ ≈ 1.6180339887. The sequence of ratios alternates around the limit while the differences shrink.",
    why: ["The ratios approach a value below 2, not 2 itself.", "Correct: the limiting ratio is the Golden Ratio, φ.", "The ratios do not grow without bound; they converge."],
    deeper: "If the ratio settles at a limit r, the recurrence suggests r = 1 + 1/r. Rearranging gives r² − r − 1 = 0. The positive solution is (1 + √5)/2. This is why the Golden Ratio emerges from the Fibonacci recurrence."
  },
  {
    number: "03", tag: "NATURE · PHYLLOTAXIS", title: "A pattern in phyllotaxis",
    formula: "… 8, 13, 21, 34 …",
    concept: "In many plants, leaves, seeds and scales form spiral families. Their counts often appear as neighboring Fibonacci numbers, a pattern studied in phyllotaxis.",
    worked: "A sunflower head may show two families of visible spirals winding in opposite directions—for example, 34 one way and 55 the other. Counts vary across specimens.",
    prompt: "Why can neighboring Fibonacci counts be useful in plant growth patterns?",
    options: ["They guarantee every plant has the same spiral count", "They can describe efficient, closely packed arrangements", "They prove every natural spiral is a Golden Spiral"], answer: 1,
    feedback: "Fibonacci counts often arise in tightly packed growth arrangements. They are a frequent pattern, not a universal rule for every plant.",
    why: ["Plant forms vary; there is no single count shared by every specimen.", "Correct: such arrangements can distribute new growth around a stem or seed head with limited overlap.", "Natural spirals are diverse. A visible spiral pattern is not automatically an exact Golden Spiral."],
    deeper: "A common model places successive leaves at a near-golden angle (about 137.5°). Because this angle is poorly approximated by simple fractions of a full turn, successive leaves tend not to line up directly, helping distribute them around the stem. Real plants are shaped by biology and environment, so Fibonacci patterns are common—not compulsory."
  }
];

export function UnderstandingCheck() {
  const [answers, setAnswers] = useState<number[]>([-1, -1, -1]);
  const [expanded, setExpanded] = useState<number[]>([]);
  const answered = answers.filter((answer) => answer !== -1).length;
  const score = useMemo(() => answers.reduce((total, answer, index) => total + (answer === lessons[index].answer ? 1 : 0), 0), [answers]);
  const complete = answered === lessons.length;

  function reset() { setAnswers([-1, -1, -1]); setExpanded([]); }

  return (
    <section className="fibonacci-lab section-shell" id="understanding">
      <header className="fibonacci-lab-heading">
        <div><p className="eyebrow">CHECK YOUR UNDERSTANDING</p><h2>Follow the idea. <em>Find the pattern.</em></h2></div>
        <p>Three connected discoveries, one guided challenge. Explore each idea, try a question, and open the deeper reasoning behind the answer.</p>
      </header>
      <div className="lab-progress" aria-label={`${answered} of 3 questions answered`}>
        <div className="lab-progress-copy"><span>YOUR EXPLORATION</span><strong>{answered} / 3 explored</strong></div>
        <div className="lab-progress-track"><span style={{ width: `${(answered / lessons.length) * 100}%` }} /></div>
      </div>
      <div className="lab-steps">
        {lessons.map((lesson, index) => {
          const selected = answers[index];
          const hasAnswered = selected !== -1;
          const correct = selected === lesson.answer;
          const isExpanded = expanded.includes(index);
          return (
            <article className={`lab-step ${hasAnswered ? (correct ? "answered-correct" : "answered-incorrect") : ""}`} key={lesson.number}>
              <div className="lab-step-aside"><span className="lab-step-number">{lesson.number}</span><span className="lab-step-line" /></div>
              <div className="lab-step-content">
                <div className="lab-step-concept">
                  <span className="lab-step-tag">{lesson.tag}</span><h3>{lesson.title}</h3>
                  <p className="lab-formula">{lesson.formula}</p><p className="lab-concept-copy">{lesson.concept}</p>
                  <div className="lab-worked"><span>SEE IT IN ACTION</span><p>{lesson.worked}</p></div>
                </div>
                <fieldset className="lab-question">
                  <legend>{lesson.prompt}</legend>
                  <div className="lab-options">
                    {lesson.options.map((option, optionIndex) => {
                      const isSelected = selected === optionIndex;
                      const isCorrect = lesson.answer === optionIndex;
                      const state = hasAnswered && isCorrect ? "option-correct" : hasAnswered && isSelected ? "option-incorrect" : isSelected ? "option-selected" : "";
                      return <button type="button" className={`lab-option ${state}`} key={option} onClick={() => setAnswers((current) => current.map((value, i) => i === index ? optionIndex : value))} aria-pressed={isSelected}>
                        <span className="lab-option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>
                        {hasAnswered && isCorrect && <span className="lab-option-mark" aria-label="Correct answer">✓</span>}
                        {hasAnswered && isSelected && !isCorrect && <span className="lab-option-mark" aria-label="Your answer">×</span>}
                      </button>;
                    })}
                  </div>
                  {hasAnswered && <div className={`lab-feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`} aria-live="polite">
                    <strong>{correct ? "Exactly." : "Good attempt—here’s the reasoning."}</strong><p>{lesson.feedback}</p>
                    <ul>{lesson.why.map((reason, reasonIndex) => <li key={reasonIndex}><b>{String.fromCharCode(65 + reasonIndex)}.</b> {reason}</li>)}</ul>
                  </div>}
                  <button className="lab-deeper-toggle" type="button" onClick={() => setExpanded((current) => isExpanded ? current.filter((item) => item !== index) : [...current, index])} aria-expanded={isExpanded}>
                    <span>{isExpanded ? "Close deeper explanation" : "Go deeper: understand why"}</span><span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                  </button>
                  {isExpanded && <div className="lab-deeper-content"><p>{lesson.deeper}</p></div>}
                </fieldset>
              </div>
            </article>
          );
        })}
      </div>
      {complete && <div className="lab-completion" role="status">
        <div><span className="lab-step-tag">EXPLORATION COMPLETE</span><p>You understood <strong>{score} of 3</strong> concepts.</p><span className="lab-completion-note">Your answers and explanations remain available above.</span></div>
        <button className="lab-reset" type="button" onClick={reset}>Explore again <span aria-hidden="true">↻</span></button>
      </div>}
    </section>
  );
}
