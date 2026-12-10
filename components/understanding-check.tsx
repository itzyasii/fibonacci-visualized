"use client";

import { useState } from "react";

const questions = [
  {
    prompt: "Which two terms are added to produce the next Fibonacci term?",
    options: ["The first and last terms", "The two immediately previous terms", "Any two terms in the sequence"],
    answer: 1,
    explanation: "The recurrence rule is Fₙ = Fₙ₋₁ + Fₙ₋₂. To calculate a term, use the two terms immediately before it—not an arbitrary pair.",
    details: [
      "The sequence is built step by step; the first and last terms are not a special pair.",
      "Correct. Each new term is the sum of its two immediate predecessors.",
      "Choosing any two terms would produce a different sequence and break the Fibonacci recurrence."
    ],
  },
  {
    prompt: "What value does the ratio of consecutive Fibonacci terms approach?",
    options: ["1.414… (the square root of 2)", "1.618… (the Golden Ratio)", "2"],
    answer: 1,
    explanation: "As n grows, Fₙ₊₁ / Fₙ approaches φ = (1 + √5) / 2 ≈ 1.6180339887. Early ratios fluctuate, then settle closer to this limit.",
    details: [
      "√2 is an important mathematical constant, but it is not the limit of consecutive Fibonacci ratios.",
      "Correct. The ratio converges to the Golden Ratio, φ.",
      "The ratios get close to 1.618…, not 2."
    ],
  },
  {
    prompt: "What is the sum of the first five terms of 0, 1, 1, 2, 3…?",
    options: ["7", "8", "9"],
    answer: 0,
    explanation: "Add the five terms shown: 0 + 1 + 1 + 2 + 3 = 7. A useful identity for the sequence is F₀ + … + Fₙ = Fₙ₊₂ − 1.",
    details: [
      "Correct. The total is 7; the zero is part of the first five terms.",
      "This would be the sum if the terms were 1, 1, 2, 3, 1, not the sequence shown.",
      "Recheck the addition: 0 + 1 + 1 + 2 + 3 equals 7."
    ],
  },
];

const insights = [
  {
    number: "01",
    title: "A sum with a shortcut",
    formula: "F₀ + F₁ + … + Fₙ = Fₙ₊₂ − 1",
    description: "Add the terms from the beginning, and the total is always two places ahead in the sequence, minus one.",
  },
  {
    number: "02",
    title: "A ratio that settles",
    formula: "Fₙ₊₁ / Fₙ → φ ≈ 1.6180339887",
    description: "The ratio of neighboring terms gets closer and closer to the Golden Ratio as the sequence grows.",
  },
  {
    number: "03",
    title: "A pattern in phyllotaxis",
    formula: "8, 13, 21, 34 …",
    description: "Leaf, seed and scale arrangements often form spiral families whose counts are neighboring Fibonacci numbers.",
  },
];

export function UnderstandingCheck() {
  const [answers, setAnswers] = useState<number[]>([-1, -1, -1]);
  const [checked, setChecked] = useState(false);
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);

  return (
    <section className="insight-section section-shell" id="understanding">
      <div className="section-heading insight-heading">
        <div>
          <p className="eyebrow">A MOMENT OF INSIGHT</p>
          <h2>Small rules, <em>surprising patterns.</em></h2>
        </div>
        <p>Look beyond the numbers: a simple recurrence connects to elegant identities, a famous constant and patterns in the natural world.</p>
      </div>

      <div className="insight-grid">
        {insights.map((item) => (
          <article className="insight-card" key={item.number}>
            <span className="insight-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p className="insight-formula">{item.formula}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="understanding-block">
        <div className="understanding-heading">
          <div>
            <p className="eyebrow">CHECK YOUR UNDERSTANDING</p>
            <h2>Three quick questions.</h2>
          </div>
          <p>Choose an answer for each question, then check your work. You’ll get an explanation for every option—not just the correct one.</p>
        </div>

        <div className="understanding-questions">
          {questions.map((question, questionIndex) => (
            <fieldset className="understanding-question" key={question.prompt} disabled={checked}>
              <legend><span>0{questionIndex + 1}</span>{question.prompt}</legend>
              <div className="understanding-options">
                {question.options.map((option, optionIndex) => {
                  const selected = answers[questionIndex] === optionIndex;
                  const correct = question.answer === optionIndex;
                  const stateClass = checked ? (correct ? "is-correct" : selected ? "is-incorrect" : "") : selected ? "is-selected" : "";
                  return (
                    <button
                      className={`understanding-option ${stateClass}`}
                      type="button"
                      key={option}
                      onClick={() => setAnswers((current) => current.map((value, index) => index === questionIndex ? optionIndex : value))}
                      aria-pressed={selected}
                    >
                      <span className="understanding-option-marker">{String.fromCharCode(65 + optionIndex)}</span>
                      <span>{option}</span>
                      {checked && correct && <span className="understanding-option-status" aria-label="Correct">✓</span>}
                      {checked && selected && !correct && <span className="understanding-option-status" aria-label="Your selection">×</span>}
                    </button>
                  );
                })}
              </div>
              {checked && (
                <div className={`understanding-explanation ${answers[questionIndex] === question.answer ? "good" : "needs-work"}`}>
                  <strong>{answers[questionIndex] === question.answer ? "That’s right." : "Not quite."}</strong>
                  <p>{question.explanation}</p>
                  <details>
                    <summary>Why each option?</summary>
                    <ul>{question.details.map((detail, index) => <li key={index}><strong>{String.fromCharCode(65 + index)}.</strong> {detail}</li>)}</ul>
                  </details>
                </div>
              )}
            </fieldset>
          ))}
        </div>

        {!checked ? (
          <div className="understanding-actions">
            <span>{answers.filter((answer) => answer !== -1).length} of 3 answered</span>
            <button className="understanding-submit" type="button" disabled={answers.some((answer) => answer === -1)} onClick={() => setChecked(true)}>Check answers <span aria-hidden="true">→</span></button>
          </div>
        ) : (
          <div className="understanding-result" role="status">
            <div><span className="eyebrow">YOUR RESULT</span><p>You got <strong>{score} of 3</strong> correct.</p></div>
            <button className="understanding-submit" type="button" onClick={() => { setAnswers([-1, -1, -1]); setChecked(false); }}>Try again <span aria-hidden="true">↻</span></button>
          </div>
        )}
      </div>
    </section>
  );
}
