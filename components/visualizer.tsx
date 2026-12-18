"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ExportFormat = "csv" | "json";

const DEFAULT_SEQUENCE = [0n, 1n];
const MAX_TERMS = 100;
const FACTS = [
  { title: "A sum with a shortcut", body: "The sum of the first n Fibonacci numbers is one less than the next Fibonacci number: F₀ + … + Fₙ = Fₙ₊₂ − 1." },
  { title: "A ratio that settles", body: "The ratio of consecutive Fibonacci numbers approaches the Golden Ratio, approximately 1.6180339887, as the sequence grows." },
  { title: "A pattern in phyllotaxis", body: "Leaf, seed and scale arrangements can form spiral families whose counts are often neighboring Fibonacci numbers." },
];
const QUIZ = [
  { question: "Which two terms are added to produce the next Fibonacci term?", options: ["The first and last", "The two previous terms", "Any two terms"], answer: 1, explanation: "Each term is the sum of the two immediately preceding terms." },
  { question: "What value does the ratio of consecutive terms approach?", options: ["1.414…", "2", "1.618…"], answer: 2, explanation: "The ratio approaches φ, the Golden Ratio." },
  { question: "What is the sum of the first five terms of 0, 1, 1, 2, 3…?", options: ["7", "8", "9"], answer: 0, explanation: "0 + 1 + 1 + 2 + 3 = 7." },
];

function format(value: bigint) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function logBigInt(value: bigint) {
  if (value <= 0n) return 0;
  const digits = value.toString();
  return Math.log(Number(digits.slice(0, 12))) + Math.max(0, digits.length - 12) * Math.LN10;
}

function bigintRatio(numerator: bigint, denominator: bigint) {
  if (denominator === 0n) return null;
  const a = numerator.toString();
  const b = denominator.toString();
  const ratio = (Number(a.slice(0, 16)) / Number(b.slice(0, 16))) * Math.pow(10, a.length - b.length);
  return Number.isFinite(ratio) ? ratio : null;
}

function makeSpiralPath() {
  const points: string[] = [];
  const growth = Math.log((1 + Math.sqrt(5)) / 2) / (Math.PI / 2);
  for (let i = 0; i <= 480; i += 1) {
    const theta = i / 480 * Math.PI * 3;
    const radius = 5.5 * Math.exp(growth * theta);
    const x = 160 + radius * Math.cos(theta);
    const y = 120 + radius * Math.sin(theta);
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(" ");
}

const SPIRAL_PATH = makeSpiralPath();

export function FibonacciVisualizer() {
  const [sequence, setSequence] = useState<bigint[]>(DEFAULT_SEQUENCE);
  const [speed, setSpeed] = useState(800);
  const [limit, setLimit] = useState(20);
  const [playing, setPlaying] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [seedA, setSeedA] = useState("0");
  const [seedB, setSeedB] = useState("1");
  const [notice, setNotice] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [animationPhase, setAnimationPhase] = useState<"idle" | "summing" | "forming">("idle");
  const previousSequenceLength = useRef(sequence.length);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setPlaying(false);
  }, []);

  const next = useCallback(() => {
    setSequence((current) => {
      if (current.length >= MAX_TERMS) return current;
      const length = current.length;
      return [...current, current[length - 1] + current[length - 2]];
    });
  }, []);

  const reset = useCallback(() => {
    stop();
    setSequence(DEFAULT_SEQUENCE);
    setSeedA("0");
    setSeedB("1");
    setNotice("Sequence reset");
  }, [stop]);

  const start = useCallback(() => {
    if (sequence.length >= Math.min(limit, MAX_TERMS)) {
      setNotice("Increase the term limit to continue");
      return;
    }
    setPlaying(true);
  }, [limit, sequence.length]);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setSequence((current) => {
        if (current.length >= Math.min(limit, MAX_TERMS)) return current;
        const length = current.length;
        return [...current, current[length - 1] + current[length - 2]];
      });
    }, speed);
    return () => {
      if (timer.current) clearInterval(timer.current);
      timer.current = null;
    };
  }, [playing, speed, limit]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("fv-theme");
      if (saved === "dark" || saved === "light") setTheme(saved);
    } catch { /* Storage may be unavailable in private contexts. */ }
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem("fv-theme", theme); } catch { /* Ignore storage failures. */ }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(target.tagName))) return;
      if (event.code === "Space") { event.preventDefault(); next(); }
      else if (event.key.toLowerCase() === "a") { event.preventDefault(); setPlaying((value) => !value); }
      else if (event.key.toLowerCase() === "r") reset();
      else if (event.key.toLowerCase() === "s" || event.key === "Escape") stop();
      else if (event.key.toLowerCase() === "t") setTheme((value) => value === "light" ? "dark" : "light");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, reset, stop]);

  useEffect(() => {
    if (playing && sequence.length >= Math.min(limit, MAX_TERMS)) stop();
  }, [playing, sequence.length, limit, stop]);

  useEffect(() => {
    if (previousSequenceLength.current === sequence.length) return;
    previousSequenceLength.current = sequence.length;
    setAnimationPhase("summing");
    const formTimer = window.setTimeout(() => setAnimationPhase("forming"), 420);
    const settleTimer = window.setTimeout(() => setAnimationPhase("idle"), 1120);
    return () => {
      window.clearTimeout(formTimer);
      window.clearTimeout(settleTimer);
    };
  }, [sequence.length]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    chart.scrollTo({
      left: chart.scrollWidth,
      behavior: reduceMotion || playing ? "auto" : "smooth",
    });
  }, [sequence.length, playing]);

  const current = sequence[sequence.length - 1] ?? 0n;
  const previous = sequence[sequence.length - 2] ?? 0n;
  const sum = useMemo(() => sequence.reduce((total, value) => total + value, 0n), [sequence]);
  const ratio = bigintRatio(current, previous);
  const maxLog = Math.max(1, ...sequence.map((value) => logBigInt(value + 1n)));

  const applyCustom = () => {
    try {
      const first = BigInt(seedA.trim());
      const second = BigInt(seedB.trim());
      if (first < 0n || second < 0n || first.toString().length > 100 || second.toString().length > 100) throw new Error();
      stop();
      setSequence([first, second]);
      setNotice("Custom starting values applied");
    } catch {
      setNotice("Enter two non-negative whole numbers (up to 100 digits)");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sequence.map(String).join(", "));
      setNotice("Sequence copied to clipboard");
    } catch { setNotice("Clipboard access is unavailable in this browser"); }
  };

  const exportSequence = (kind: ExportFormat) => {
    const content = kind === "csv"
      ? "Index,Value\n" + sequence.map((value, index) => `${index},${value}`).join("\n")
      : JSON.stringify({ sequence: sequence.map(String), length: sequence.length, sum: String(sum), current: String(current), ratio, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([content], { type: kind === "csv" ? "text/csv;charset=utf-8" : "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `fibonacci-sequence.${kind}`;
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice(`Sequence exported as ${kind.toUpperCase()}`);
  };

  const answerQuiz = (question: number, option: number) => {
    setQuizAnswers((answers) => ({ ...answers, [question]: option }));
    setQuizSubmitted(false);
  };

  return (
    <section className="visualizer-section section-shell" id="playground" data-theme={theme}>
      <div className="visualizer-heading">
        <div><p className="eyebrow">THE INTERACTIVE LAB · 02</p><h2>Follow the sequence <em>as it grows.</em></h2></div>
        <button className="theme-button" type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? "◐ Dark mode" : "☼ Light mode"}</button>
      </div>
      <div className="visualizer-layout">
        <div className="visualizer-main">
          <section className="lab-card sequence-lab" aria-label="Sequence visualization">
            <div className="lab-card-heading"><div><span className="lab-kicker">LIVE SEQUENCE</span><h3>Every term builds on two.</h3></div><span className="term-count">{sequence.length} / {MAX_TERMS} TERMS</span></div>
            <div ref={chartRef} className="bar-chart" role="region" tabIndex={0} aria-label="Generated Fibonacci bars. Scroll horizontally to explore earlier terms; the latest term is kept in view."><div className="bar-chart-list" role="list" aria-label="Generated Fibonacci terms">
              {sequence.map((value, index) => {
                const height = 16 + logBigInt(value + 1n) / maxLog * 170;
                const isSource = sequence.length > 2 && (index === sequence.length - 3 || index === sequence.length - 2);
                const isGenerated = sequence.length > 2 && index === sequence.length - 1;
                const animationClass = isSource && animationPhase === "summing" ? "bar-source" : isGenerated ? `bar-generated bar-phase-${animationPhase}` : "";
                return <div className={`bar-column ${index === sequence.length - 1 ? "bar-current" : ""} ${animationClass}`} role="listitem" key={index} title={`F${index}: ${value}`}>
                  <span className="bar-value">{format(value)}</span><div className="sequence-bar" style={{ height: `${height}px` }} /><span className="bar-index">F{index}</span>
                </div>;
              })}
            </div></div>
            <p className="bar-chart-hint">Swipe or scroll horizontally to explore · latest term stays in view</p>
            <div className={`sequence-equation ${animationPhase !== "idle" ? `equation-${animationPhase}` : ""}`} aria-live="polite"><span>{animationPhase === "summing" ? "ADDING PREVIOUS TWO" : animationPhase === "forming" ? "NEW TERM FORMED" : sequence.length >= 3 ? "LAST STEP" : "NEXT STEP"}</span><strong>{format(sequence[sequence.length >= 3 ? sequence.length - 3 : 0] ?? 0n)} + {format(sequence[sequence.length >= 3 ? sequence.length - 2 : 1] ?? 0n)}</strong><span className="equation-arrow">→</span><strong className="equation-result">{format(sequence.length >= 3 ? current : (sequence[0] ?? 0n) + (sequence[1] ?? 0n))}</strong></div>
            <div className="lab-controls">
              <div className="primary-controls"><button type="button" className="lab-primary-button" onClick={next} disabled={sequence.length >= MAX_TERMS}>＋ Next term</button><button type="button" className="lab-secondary-button" onClick={playing ? stop : start}>{playing ? "Ⅱ Pause" : "▶ Auto play"}</button><button type="button" className="lab-quiet-button" onClick={stop} disabled={!playing}>Stop</button><button type="button" className="lab-quiet-button" onClick={reset}>Reset</button></div>
              <div className="range-control"><label htmlFor="term-limit">Auto-play limit <strong>{limit} terms</strong></label><input id="term-limit" type="range" min="3" max={MAX_TERMS} value={limit} onChange={(event) => setLimit(Number(event.target.value))}/></div>
              <div className="range-control"><label htmlFor="sequence-speed">Animation interval <strong>{speed} ms</strong></label><input id="sequence-speed" type="range" min="200" max="2000" step="100" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}/></div>
            </div>
          </section>
          <section className="lab-card spiral-lab">
            <div className="lab-card-heading">
              <div><span className="lab-kicker">GEOMETRIC INTERPRETATION</span><h3>Growth takes a shape.</h3></div>
              <span className="figure-label">FIG. 02</span>
            </div>
            <div className="spiral-stage">
              <svg viewBox="0 0 320 240" role="img" aria-labelledby="golden-spiral-title golden-spiral-desc">
                <title id="golden-spiral-title">A logarithmic spiral with golden-ratio growth</title>
                <desc id="golden-spiral-desc">The radius expands by a factor of the golden ratio for each quarter turn. The line reveals more of its path as the Fibonacci sequence grows.</desc>
                <defs>
                  <pattern id="spiral-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth=".7"/></pattern>
                  <radialGradient id="spiral-glow"><stop offset="0" stopColor="var(--lab-accent)" stopOpacity=".16"/><stop offset="1" stopColor="var(--lab-accent)" stopOpacity="0"/></radialGradient>
                </defs>
                <rect width="320" height="240" fill="url(#spiral-grid)"/>
                <circle cx="160" cy="120" r="108" fill="url(#spiral-glow)"/>
                <g className="spiral-construction">
                  <circle cx="160" cy="120" r="30"/><circle cx="160" cy="120" r="58"/><circle cx="160" cy="120" r="88"/>
                  <path d="M30 120H290M160 12V228" />
                  <path d="M160 120L260 54M160 120L260 186" strokeDasharray="3 5"/>
                </g>
                <path className="spiral-track" d={SPIRAL_PATH}/>
                <path className="spiral-progress" d={SPIRAL_PATH} pathLength="1" strokeDasharray="1" strokeDashoffset={1 - Math.max(.08, Math.min(1, (sequence.length - 1) / 12))}/>
                <circle className="spiral-origin" cx="160" cy="120" r="4"/>
                <circle className="spiral-tip-halo" cx="61" cy="120" r="8"/>
                <circle className="spiral-tip" cx="61" cy="120" r="3"/>
                <text className="spiral-svg-label" x="174" y="109">φ</text>
                <text className="spiral-svg-caption" x="18" y="20">RADIUS × φ / 90°</text>
              </svg>
              <div className="spiral-annotation"><span>GOLDEN RATIO</span><strong>φ ≈ 1.618</strong></div>
            </div>
            <div className="spiral-reading">
              <div><span className="lab-kicker">THE RECURSIVE STEP</span><strong>{format(sequence.length >= 3 ? sequence[sequence.length - 3] : sequence[0])} + {format(sequence.length >= 3 ? sequence[sequence.length - 2] : sequence[1])} = {format(sequence.length >= 3 ? current : (sequence[0] + sequence[1]))}</strong></div>
              <span className="spiral-reading-index">F{sequence.length - 1}</span>
            </div>
            <p className="lab-caption">The Fibonacci ratios approach φ. This logarithmic spiral expresses the same growth factor geometrically: its radius multiplies by φ with every quarter-turn. It is a mathematical companion to—not the same construction as—the quarter-circle arcs in a Fibonacci square tiling.</p>
          </section>
        </div>
        <aside className="visualizer-sidebar">
          <section className="lab-card stats-lab"><span className="lab-kicker">AT A GLANCE</span><h3>Sequence statistics</h3><div className="stat-grid"><div className="stat-tile"><span>Current term</span><strong>{format(current)}</strong><small>F{sequence.length - 1}</small></div><div className="stat-tile"><span>Terms generated</span><strong>{sequence.length}</strong><small>Including starting values</small></div><div className="stat-tile"><span>Sequence sum</span><strong>{format(sum)}</strong><small>All visible terms</small></div><div className="stat-tile"><span>Latest ratio</span><strong>{ratio === null || !Number.isFinite(ratio) ? "—" : ratio.toFixed(6)}</strong><small>Consecutive terms</small></div></div></section>
          <section className="lab-card custom-lab"><span className="lab-kicker">MAKE IT YOURS</span><h3>Choose the first two.</h3><div className="seed-fields"><label>First value<input inputMode="numeric" value={seedA} onChange={(event) => setSeedA(event.target.value)} aria-label="First starting value"/></label><label>Second value<input inputMode="numeric" value={seedB} onChange={(event) => setSeedB(event.target.value)} aria-label="Second starting value"/></label></div><button className="lab-secondary-button full-button" type="button" onClick={applyCustom}>Apply starting values</button><p className="lab-caption">Use any two non-negative whole numbers to explore a related recurrence.</p></section>
          <section className="lab-card export-lab"><span className="lab-kicker">TAKE IT WITH YOU</span><h3>Save your sequence.</h3><div className="export-actions"><button type="button" onClick={copy}>Copy values</button><button type="button" onClick={() => exportSequence("csv")}>Export CSV</button><button type="button" onClick={() => exportSequence("json")}>Export JSON</button></div>{notice && <p className="lab-notice" role="status">{notice}</p>}<p className="shortcut-note">Shortcuts: <kbd>Space</kbd> next · <kbd>A</kbd> autoplay · <kbd>R</kbd> reset · <kbd>T</kbd> theme · <kbd>Esc</kbd> stop</p></section>
        </aside>
      </div>
      <section className="learning-grid">
        <div className="learning-panel"><p className="lab-kicker">A MOMENT OF INSIGHT</p><h3>Small rules, surprising patterns.</h3>{FACTS.map((fact, index) => <article className="fact-row" key={fact.title}><span>0{index + 1}</span><div><h4>{fact.title}</h4><p>{fact.body}</p></div></article>)}</div>
        <div className="learning-panel quiz-panel"><p className="lab-kicker">CHECK YOUR UNDERSTANDING</p><h3>Three quick questions.</h3>{QUIZ.map((item, index) => <fieldset className="quiz-question" key={item.question}><legend>{index + 1}. {item.question}</legend>{item.options.map((option, optionIndex) => <label key={option}><input type="radio" name={`quiz-${index}`} checked={quizAnswers[index] === optionIndex} onChange={() => answerQuiz(index, optionIndex)}/>{option}</label>)}{quizSubmitted && <p className={quizAnswers[index] === item.answer ? "quiz-correct" : "quiz-explanation"}>{quizAnswers[index] === item.answer ? "Correct. " : "Not quite. "}{item.explanation}</p>}</fieldset>)}<button className="lab-primary-button" type="button" onClick={() => setQuizSubmitted(true)} disabled={Object.keys(quizAnswers).length !== QUIZ.length}>Check answers</button>{quizSubmitted && <p className="quiz-score" role="status">You got {QUIZ.filter((item, index) => quizAnswers[index] === item.answer).length} of {QUIZ.length} correct.</p>}</div>
      </section>
    </section>
  );
}
