"use client";

import { useMemo, useState } from "react";

type Subject = "Mathematics" | "Physics" | "Biology" | "Astronomy" | "Computing";
type Level = "Foundation" | "Intermediate" | "Advanced" | "Challenge";
type Question = {
  id: string;
  subject: Subject;
  level: Level;
  topic: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  distractors: string[];
};

const questions: Question[] = [
  { id:"m1", subject:"Mathematics", level:"Foundation", topic:"Fibonacci sequence", prompt:"Starting with F₀ = 0 and F₁ = 1, what is F₆?", options:["5","8","13","21"], answer:1, explanation:"Apply the recurrence Fₙ = Fₙ₋₁ + Fₙ₋₂: 0, 1, 1, 2, 3, 5, 8, 13. Therefore F₆ = 8 if indexing begins at F₀. The sequence positions are F₀=0, F₁=1, F₂=1, F₃=2, F₄=3, F₅=5, F₆=8.", distractors:["5 is F₅, one index earlier.","13 is F₇, one index later.","21 is F₈, two indices later."] },
  { id:"m2", subject:"Mathematics", level:"Foundation", topic:"Algebra", prompt:"If 3x − 7 = 11, what is the value of x?", options:["4","5","6","7"], answer:2, explanation:"Add 7 to both sides: 3x = 18. Divide by 3 to obtain x = 6.", distractors:["4 and 5 do not satisfy the original equation.","7 gives 3(7)−7 = 14, not 11."] },
  { id:"p1", subject:"Physics", level:"Foundation", topic:"Motion", prompt:"A car travels 150 metres in 10 seconds at constant speed. What is its speed?", options:["10 m/s","15 m/s","20 m/s","1500 m/s"], answer:1, explanation:"Speed = distance ÷ time = 150 m ÷ 10 s = 15 m/s. The unit is metres per second.", distractors:["10 m/s confuses the time with the speed.","20 m/s does not follow from distance divided by time.","1500 is the product of distance and time, not their quotient."] },
  { id:"b1", subject:"Biology", level:"Foundation", topic:"Cell biology", prompt:"Which organelle is the main site of aerobic cellular respiration in eukaryotic cells?", options:["Ribosome","Nucleus","Mitochondrion","Golgi apparatus"], answer:2, explanation:"Mitochondria host the citric acid cycle and oxidative phosphorylation, producing most ATP during aerobic respiration.", distractors:["Ribosomes build proteins.","The nucleus stores most of the cell's genetic information.","The Golgi apparatus modifies and sorts cellular products."] },
  { id:"a1", subject:"Astronomy", level:"Foundation", topic:"Solar system", prompt:"Which planet has the shortest orbital period around the Sun?", options:["Venus","Earth","Mercury","Mars"], answer:2, explanation:"Mercury is closest to the Sun and completes one orbit in about 88 Earth days.", distractors:["Venus takes about 225 days.","Earth takes about 365 days.","Mars takes about 687 days."] },
  { id:"m3", subject:"Mathematics", level:"Intermediate", topic:"Golden ratio", prompt:"The ratio of consecutive Fibonacci numbers approaches which value as n grows?", options:["√2","π","(1 + √5) / 2","2"], answer:2, explanation:"The limiting ratio is the golden ratio φ = (1 + √5)/2 ≈ 1.618. This follows from the recurrence's characteristic equation and the dominance of its positive root.", distractors:["√2 ≈ 1.414 is a different irrational constant.","π is the circle constant and is not this sequence's limiting ratio.","2 is not the limiting quotient of consecutive Fibonacci terms."] },
  { id:"p2", subject:"Physics", level:"Intermediate", topic:"Energy", prompt:"An object of mass 2 kg moves at 3 m/s. What is its kinetic energy?", options:["3 J","6 J","9 J","18 J"], answer:2, explanation:"Kinetic energy is ½mv² = ½ × 2 × 3² = 9 joules.", distractors:["3 J omits the squared speed and mass factor.","6 J is mv, which is momentum, not kinetic energy.","18 J uses mv² without the one-half factor."] },
  { id:"b2", subject:"Biology", level:"Intermediate", topic:"Genetics", prompt:"A diploid organism has two different alleles (Aa) for a gene. What is this condition called?", options:["Homozygous","Heterozygous","Hemizygous","Polyploid"], answer:1, explanation:"Heterozygous means the two alleles at a gene locus differ. Homozygous means they are the same.", distractors:["Homozygous describes two matching alleles.","Hemizygous means only one copy of a gene is present.","Polyploid describes having more than two complete chromosome sets."] },
  { id:"c1", subject:"Computing", level:"Intermediate", topic:"Algorithms", prompt:"Binary search is applied to a sorted array of n elements. What is its worst-case time complexity?", options:["O(1)","O(log n)","O(n)","O(n log n)"], answer:1, explanation:"Each comparison halves the remaining search interval. Repeated halving takes logarithmically many steps, giving O(log n).", distractors:["O(1) would mean the work is independent of input size.","O(n) describes a linear scan, not binary search.","O(n log n) is common for efficient comparison sorting."] },
  { id:"m4", subject:"Mathematics", level:"Advanced", topic:"Number theory", prompt:"What is the greatest common divisor of 252 and 105?", options:["7","14","21","42"], answer:2, explanation:"Using Euclid's algorithm: 252 = 2×105 + 42; 105 = 2×42 + 21; 42 = 2×21. The final non-zero remainder is 21.", distractors:["7 is a common divisor but not the greatest.","14 does not divide 105 evenly.","42 divides 252 but not 105."] },
  { id:"p3", subject:"Physics", level:"Advanced", topic:"Waves", prompt:"A wave has frequency 50 Hz and wavelength 0.4 m. What is its propagation speed?", options:["12.5 m/s","20 m/s","50.4 m/s","125 m/s"], answer:1, explanation:"Wave speed v = fλ = 50 s⁻¹ × 0.4 m = 20 m/s.", distractors:["12.5 comes from dividing wavelength by frequency.","50.4 adds the quantities, which have incompatible units.","125 is the reciprocal-style quotient 50 ÷ 0.4."] },
  { id:"a2", subject:"Astronomy", level:"Advanced", topic:"Stellar physics", prompt:"A star's peak emission shifts toward shorter wavelengths. What happens to its surface temperature?", options:["It decreases","It increases","It stays constant","It becomes zero"], answer:1, explanation:"Wien's displacement law states λmax T = constant. A shorter peak wavelength therefore corresponds to a higher surface temperature.", distractors:["A lower temperature would shift the peak to longer wavelengths.","The peak wavelength and temperature are inversely related, not independent.","A shorter wavelength does not imply zero temperature."] },
  { id:"m5", subject:"Mathematics", level:"Challenge", topic:"Recurrence relations", prompt:"A sequence satisfies aₙ = 3aₙ₋₁ − 2aₙ₋₂, with a₀ = 2 and a₁ = 5. What is a₃?", options:["17","23","29","35"], answer:1, explanation:"First a₂ = 3(5) − 2(2) = 11. Then a₃ = 3(11) − 2(5) = 23. The correct value is 23.", distractors:["17 results from an incorrect substitution.","29 can result from adding rather than subtracting the second term.","35 does not follow from the recurrence."] },
  { id:"p4", subject:"Physics", level:"Challenge", topic:"Electricity", prompt:"Two 6 Ω resistors are connected in parallel. What is their equivalent resistance?", options:["3 Ω","6 Ω","12 Ω","36 Ω"], answer:0, explanation:"For parallel resistors, 1/R = 1/6 + 1/6 = 2/6 = 1/3, so R = 3 Ω.", distractors:["6 Ω is the resistance of either individual resistor.","12 Ω is the sum for a series connection.","36 Ω is the product, not the equivalent parallel resistance."] },
  { id:"b3", subject:"Biology", level:"Challenge", topic:"Evolution", prompt:"In a population at Hardy–Weinberg equilibrium, allele frequencies are p = 0.7 and q = 0.3. What fraction is expected to be heterozygous?", options:["0.09","0.21","0.42","0.49"], answer:2, explanation:"The heterozygote frequency is 2pq = 2 × 0.7 × 0.3 = 0.42, or 42%, under Hardy–Weinberg assumptions.", distractors:["0.09 is q², the homozygous recessive frequency.","0.21 is pq and omits the factor of two.","0.49 is p², the homozygous dominant frequency."] },
];

const levels: Level[] = ["Foundation", "Intermediate", "Advanced", "Challenge"];
const subjects: Array<Subject | "All subjects"> = ["All subjects", "Mathematics", "Physics", "Biology", "Astronomy", "Computing"];
const levelNotes: Record<Level, string> = {
  Foundation: "Core ideas, definitions and direct applications",
  Intermediate: "Multi-step reasoning and familiar formulas",
  Advanced: "Deeper concepts, interpretation and analysis",
  Challenge: "Synthesis, proof-style thinking and careful problem solving",
};

export function KnowledgeCheck() {
  const [subject, setSubject] = useState<Subject | "All subjects">("All subjects");
  const [level, setLevel] = useState<Level | "All levels">("All levels");
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const pool = useMemo(() => questions.filter((q) =>
    (subject === "All subjects" || q.subject === subject) &&
    (level === "All levels" || q.level === level)
  ), [subject, level]);

  const start = () => {
    const chosen = [...pool].sort(() => Math.random() - 0.5);
    setQuiz(chosen);
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setShowResults(false);
  };

  const current = quiz?.[index];
  const score = quiz?.reduce((total, q) => total + (answers[q.id] === q.answer ? 1 : 0), 0) ?? 0;
  const answeredCount = Object.keys(answers).length;

  const choose = (optionIndex: number) => {
    if (!current || selected !== null) return;
    setSelected(optionIndex);
    setAnswers((previous) => ({ ...previous, [current.id]: optionIndex }));
  };

  const next = () => {
    if (!quiz) return;
    if (index + 1 >= quiz.length) {
      setShowResults(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  };

  const reset = () => {
    setQuiz(null);
    setIndex(0);
    setSelected(null);
    setAnswers({});
    setShowResults(false);
  };

  return (
    <section className="knowledge-section section-shell" id="understanding">
      <div className="knowledge-heading">
        <div>
          <p className="eyebrow">THINK · EXPLORE · UNDERSTAND</p>
          <h2>Check your <em>understanding.</em></h2>
        </div>
        <p>Go beyond memorising facts. Test ideas across mathematics, science and the physical universe, then learn from every answer.</p>
      </div>

      {!quiz ? (
        <div className="knowledge-setup">
          <div className="knowledge-setup-copy">
            <span className="knowledge-kicker">BUILD YOUR SESSION</span>
            <h3>Choose what you want to explore.</h3>
            <p>Each question includes a worked explanation and feedback on the tempting alternatives.</p>
          </div>
          <div className="knowledge-filters">
            <label>Subject
              <select value={subject} onChange={(event) => setSubject(event.target.value as Subject | "All subjects")}>
                {subjects.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Difficulty
              <select value={level} onChange={(event) => setLevel(event.target.value as Level | "All levels")}>
                <option>All levels</option>
                {levels.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className="knowledge-levels">
            {levels.map((item, i) => (
              <button type="button" className={level === item ? "knowledge-level active" : "knowledge-level"} key={item} onClick={() => setLevel(level === item ? "All levels" : item)}>
                <span>0{i + 1}</span><strong>{item}</strong><small>{levelNotes[item]}</small>
              </button>
            ))}
          </div>
          <div className="knowledge-start-row">
            <span>{pool.length} {pool.length === 1 ? "question" : "questions"} available</span>
            <button type="button" className="knowledge-primary" onClick={start} disabled={!pool.length}>Start assessment <span aria-hidden="true">→</span></button>
          </div>
        </div>
      ) : showResults ? (
        <div className="knowledge-results" aria-live="polite">
          <span className="knowledge-kicker">SESSION COMPLETE</span>
          <div className="knowledge-score">{score}<span> / {quiz.length}</span></div>
          <h3>{score === quiz.length ? "Excellent work." : score >= quiz.length * 0.7 ? "A strong effort." : "Every attempt is progress."}</h3>
          <p>You answered {score} correctly out of {quiz.length}. Review the explanations below to strengthen the concepts.</p>
          <div className="knowledge-review">
            {quiz.map((q, i) => (
              <article key={q.id} className="knowledge-review-item">
                <span className={answers[q.id] === q.answer ? "review-status correct" : "review-status incorrect"}>{answers[q.id] === q.answer ? "CORRECT" : "REVISIT"}</span>
                <h4>{i + 1}. {q.prompt}</h4>
                <p><strong>Your answer:</strong> {q.options[answers[q.id]] ?? "Not answered"} · <strong>Correct:</strong> {q.options[q.answer]}</p>
                <p>{q.explanation}</p>
              </article>
            ))}
          </div>
          <div className="knowledge-start-row">
            <button type="button" className="knowledge-secondary" onClick={reset}>Change session</button>
            <button type="button" className="knowledge-primary" onClick={start}>Try another round <span aria-hidden="true">↻</span></button>
          </div>
        </div>
      ) : current ? (
        <div className="knowledge-quiz">
          <div className="knowledge-quiz-top">
            <div><span className="knowledge-kicker">{current.subject.toUpperCase()} · {current.topic.toUpperCase()}</span><span className="knowledge-difficulty">{current.level}</span></div>
            <button type="button" className="knowledge-exit" onClick={reset}>Exit session</button>
          </div>
          <div className="knowledge-progress-label"><span>QUESTION {index + 1} OF {quiz.length}</span><span>{Math.round((answeredCount / quiz.length) * 100)}% COMPLETE</span></div>
          <div className="knowledge-progress"><span style={{ width: `${(answeredCount / quiz.length) * 100}%` }} /></div>
          <h3 className="knowledge-prompt">{current.prompt}</h3>
          <div className="knowledge-options">
            {current.options.map((option, i) => {
              const isCorrect = i === current.answer;
              const isChosen = selected === i;
              const stateClass = selected === null ? "" : isCorrect ? " is-correct" : isChosen ? " is-incorrect" : "";
              return <button type="button" key={option} className={`knowledge-option${stateClass}`} onClick={() => choose(i)} disabled={selected !== null}>
                <span className="knowledge-option-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>
                {selected !== null && isCorrect && <span className="knowledge-option-mark">✓</span>}
                {selected !== null && isChosen && !isCorrect && <span className="knowledge-option-mark">×</span>}
              </button>;
            })}
          </div>
          {selected !== null && (
            <div className={selected === current.answer ? "knowledge-feedback good" : "knowledge-feedback"}>
              <strong>{selected === current.answer ? "That's right." : "Not quite — let&apos;s unpack it."}</strong>
              <p>{current.explanation}</p>
              <details><summary>Why the other options don't fit</summary>
                <ul>{current.options.map((option, i) => i !== current.answer && <li key={option}><strong>{option}:</strong> {current.distractors[i < current.answer ? i : i - 1] ?? "This does not satisfy the stated conditions."}</li>)}</ul>
              </details>
            </div>
          )}
          <div className="knowledge-start-row">
            <span>{answeredCount} answered · {score} correct</span>
            <button type="button" className="knowledge-primary" onClick={next} disabled={selected === null}>{index + 1 === quiz.length ? "See results" : "Next question"} <span aria-hidden="true">→</span></button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
