"use client";

import { useMemo, useState } from "react";

type Node =
  | { kind: "number"; value: number }
  | { kind: "variable"; name: string }
  | { kind: "unary"; op: "+" | "-"; value: Node }
  | { kind: "binary"; op: "+" | "-" | "*" | "/" | "^"; left: Node; right: Node }
  | { kind: "call"; name: string; value: Node };

const FUNCTIONS = ["sin", "cos", "tan", "exp", "ln", "log", "sqrt"];
function tokenize(source: string): string[] {
  source = source.replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/π/g, "pi");
  const tokens = source.match(/(?:\d*\.\d+|\d+\.?\d*)(?:e[+-]?\d+)?|[a-zA-Z]+|[()+\-*/^]/gi);
  if (!tokens || tokens.join("").replace(/\s/g, "") !== source.replace(/\s/g, "")) throw new Error("Use numbers, x, y, + − × ÷, powers and supported functions.");
  return tokens;
}
function parse(source: string): Node {
  const tokens = tokenize(source); let i = 0;
  const peek = () => tokens[i];
  const take = () => tokens[i++];
  function primary(): Node {
    const t = take(); if (!t) throw new Error("Expression is incomplete.");
    if (t === "+" || t === "-") return { kind: "unary", op: t, value: primary() };
    if (t === "(") { const n = expression(); if (take() !== ")") throw new Error("Missing closing parenthesis."); return n; }
    if (/^\d/.test(t)) return { kind: "number", value: Number(t) };
    if (/^[a-z]+$/i.test(t)) {
      const name = t.toLowerCase();
      if (peek() === "(" && FUNCTIONS.includes(name)) { take(); const value = expression(); if (take() !== ")") throw new Error("Missing closing parenthesis."); return { kind: "call", name, value }; }
      if (name === "x" || name === "y") return { kind: "variable", name };
      if (name === "pi") return { kind: "number", value: Math.PI };
      if (name === "e") return { kind: "number", value: Math.E };
    }
    throw new Error(`Unexpected token: ${t}`);
  }
  function power(): Node { let n = primary(); if (peek() === "^") { take(); n = { kind: "binary", op: "^", left: n, right: unary() }; } return n; }
  function unary(): Node { if (peek() === "+" || peek() === "-") { const op = take() as "+" | "-"; return { kind: "unary", op, value: unary() }; } return power(); }
  function product(): Node { let n = unary(); while (peek() === "*" || peek() === "/" || (peek() !== undefined && (peek() === "(" || /^[a-z]|^\d/i.test(peek())))) { const explicit = peek() === "*" || peek() === "/"; const op = explicit ? take() as "*" | "/" : "*"; n = { kind: "binary", op, left: n, right: unary() }; } return n; }
  function expression(): Node { let n = product(); while (peek() === "+" || peek() === "-") { const op = take() as "+" | "-"; n = { kind: "binary", op, left: n, right: product() }; } return n; }
  const result = expression(); if (i !== tokens.length) throw new Error(`Unexpected token: ${peek()}`); return result;
}
function containsVariable(n: Node, name: "x" | "y"): boolean {
  if (n.kind === "variable") return n.name === name;
  if (n.kind === "number") return false;
  if (n.kind === "unary" || n.kind === "call") return containsVariable(n.value, name);
  return containsVariable(n.left, name) || containsVariable(n.right, name);
}
const num = (value: number): Node => ({ kind: "number", value });
const bin = (op: "+" | "-" | "*" | "/" | "^", left: Node, right: Node): Node => ({ kind: "binary", op, left, right });
const call = (name: string, value: Node): Node => ({ kind: "call", name, value });
function derivative(n: Node, v: "x" | "y"): Node {
  if (n.kind === "number") return num(0);
  if (n.kind === "variable") return num(n.name === v ? 1 : 0);
  if (n.kind === "unary") return { kind: "unary", op: n.op, value: derivative(n.value, v) };
  if (n.kind === "call") {
    const d = derivative(n.value, v), u = n.value;
    const outer: Record<string, Node> = {
      sin: call("cos", u), cos: { kind: "unary", op: "-", value: call("sin", u) },
      tan: bin("/", num(1), bin("^", call("cos", u), num(2))),
      exp: call("exp", u), ln: bin("/", num(1), u), log: bin("/", num(1), bin("*", u, num(Math.LN10))),
      sqrt: bin("/", num(1), bin("*", num(2), call("sqrt", u))),
    };
    return bin("*", outer[n.name], d);
  }
  const { left: a, right: b, op } = n, da = derivative(a, v), db = derivative(b, v);
  if (op === "+") return bin("+", da, db);
  if (op === "-") return bin("-", da, db);
  if (op === "*") return bin("+", bin("*", da, b), bin("*", a, db));
  if (op === "/") return bin("/", bin("-", bin("*", da, b), bin("*", a, db)), bin("^", b, num(2)));
  if (b.kind === "number") return bin("*", bin("*", b, bin("^", a, num(b.value - 1))), da);
  return bin("*", bin("^", a, b), bin("+", bin("*", db, call("ln", a)), bin("*", b, bin("/", da, a))));
}
function simplify(n: Node): Node {
  if (n.kind === "number" || n.kind === "variable") return n;
  if (n.kind === "call") {
    const value = simplify(n.value);
    if (value.kind === "number") {
      const fn: Record<string, (v: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt };
      const result = fn[n.name](value.value);
      if (Number.isFinite(result)) return num(result);
    }
    return call(n.name, value);
  }
  if (n.kind === "unary") {
    const value = simplify(n.value);
    if (value.kind === "number") return num(n.op === "-" ? -value.value : value.value);
    if (n.op === "+") return value;
    if (value.kind === "unary") return value.op === "-" ? value.value : { kind: "unary", op: "-", value: value.value };
    return { kind: "unary", op: n.op, value };
  }
  const left = simplify(n.left), right = simplify(n.right);
  if (left.kind === "number" && right.kind === "number") {
    const a = left.value, b = right.value;
    const value = n.op === "+" ? a + b : n.op === "-" ? a - b : n.op === "*" ? a * b : n.op === "/" ? a / b : a ** b;
    if (Number.isFinite(value)) return num(value);
  }
  if (n.op === "+") {
    if (right.kind === "number" && right.value === 0) return left;
    if (left.kind === "number" && left.value === 0) return right;
  }
  if (n.op === "-") {
    if (right.kind === "number" && right.value === 0) return left;
    if (left.kind === "number" && left.value === 0) return simplify({ kind: "unary", op: "-", value: right });
  }
  if (n.op === "*") {
    if ((left.kind === "number" && left.value === 0) || (right.kind === "number" && right.value === 0)) return num(0);
    if (left.kind === "number" && left.value === 1) return right;
    if (right.kind === "number" && right.value === 1) return left;
    if (left.kind === "number" && right.kind === "binary" && right.op === "*" && right.left.kind === "number") {
      return simplify({ kind: "binary", op: "*", left: num(left.value * right.left.value), right: right.right });
    }
    if (right.kind === "number" && left.kind === "binary" && left.op === "*" && left.right.kind === "number") {
      return simplify({ kind: "binary", op: "*", left: left.left, right: num(left.right.value * right.value) });
    }
  }
  if (n.op === "/" && right.kind === "number" && right.value === 1) return left;
  if (n.op === "^") {
    if (right.kind === "number" && right.value === 1) return left;
    if (right.kind === "number" && right.value === 0) return num(1);
    if (left.kind === "number" && left.value === 1) return num(1);
  }
  return { kind: "binary", op: n.op, left, right };
}
function evaluate(n: Node, x: number, y: number): number {
  if (n.kind === "number") return n.value;
  if (n.kind === "variable") return n.name === "x" ? x : y;
  if (n.kind === "unary") return n.op === "-" ? -evaluate(n.value, x, y) : evaluate(n.value, x, y);
  if (n.kind === "call") { const a = evaluate(n.value, x, y); const f: Record<string, (v: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt }; return f[n.name](a); }
  const a = evaluate(n.left, x, y), b = evaluate(n.right, x, y);
  return n.op === "+" ? a + b : n.op === "-" ? a - b : n.op === "*" ? a * b : n.op === "/" ? a / b : a ** b;
}
function print(n: Node, parent = 0): string {
  if (n.kind === "number") return Number.isInteger(n.value) ? String(n.value) : Number(n.value.toPrecision(6)).toString();
  if (n.kind === "variable") return n.name;
  if (n.kind === "call") return `${n.name}(${print(n.value)})`;
  if (n.kind === "unary") return n.op + print(n.value, 4);
  const p = n.op === "+" || n.op === "-" ? 1 : n.op === "*" || n.op === "/" ? 2 : 3;
  const s = `${print(n.left, p)} ${n.op} ${print(n.right, p + (n.op === "-" || n.op === "/" ? 1 : 0))}`;
  return p < parent ? `(${s})` : s;
}
function integrateSimpson(f: (v: number) => number, a: number, b: number, steps: number) {
  const n = steps % 2 ? steps + 1 : steps, h = (b - a) / n; let sum = f(a) + f(b);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * f(a + i * h);
  return sum * h / 3;
}
const fmt = (n: number) => Number.isFinite(n) ? Number(n.toPrecision(12)).toLocaleString(undefined, { maximumFractionDigits: 10 }) : "undefined";
function safeEval(tree: Node, x: number, y = 0) { try { const v=evaluate(tree,x,y); return Number.isFinite(v) && Math.abs(v)<1e8 ? v : NaN; } catch { return NaN; } }
function graphPoints(tree: Node, a: number, b: number, count = 100) { const raw=Array.from({length:count+1},(_,i)=>{const x=a+(b-a)*i/count;return {x,y:safeEval(tree,x)};}); const valid=raw.filter(p=>Number.isFinite(p.y)); if(!valid.length)return {path:"",area:"",px:(x:number)=>x,py:(y:number)=>y}; const lo=Math.min(...valid.map(p=>p.y)),hi=Math.max(...valid.map(p=>p.y)),pad=(hi-lo||1)*.14,min=Math.min(0,lo-pad),max=Math.max(0,hi+pad); const px=(x:number)=>40+(x-a)/(b-a)*520,py=(y:number)=>230-(y-min)/(max-min)*190; const path=raw.map((p,i)=>Number.isFinite(p.y)?(i===0||!Number.isFinite(raw[i-1].y)?"M ":"L ")+px(p.x).toFixed(2)+" "+py(p.y).toFixed(2):"").join(" "); const base=py(Math.max(min,Math.min(max,0))); return {path,area:path+" L 560 "+base+" L 40 "+base+" Z",px,py}; }

export function CalculusTools({ initialMode = "derivative", standalone = false }: { initialMode?: "derivative" | "integral" | "multi"; standalone?: boolean }) {
  const [mode, setMode] = useState<"derivative" | "integral" | "multi">(initialMode);
  const [expression, setExpression] = useState(initialMode === "multi" ? "x^2 + x*y + y^2" : initialMode === "integral" ? "sin(x)" : "x^3 + 2x^2 - 5x + 1");
  const [point, setPoint] = useState("2");
  const [lower, setLower] = useState("0");
  const [upper, setUpper] = useState(initialMode === "integral" ? String(Math.PI) : "3");
  const [xPoint, setXPoint] = useState("2");
  const [yPoint, setYPoint] = useState("1");
  const [xLower, setXLower] = useState("0");
  const [xUpper, setXUpper] = useState("2");
  const [yLower, setYLower] = useState("0");
  const [yUpper, setYUpper] = useState("1");
  const parsed = useMemo(() => { try { const tree = parse(expression); if (mode !== "multi" && containsVariable(tree, "y")) throw new Error("This calculator uses one variable, x. Open the multivariable explorer to use y."); return { tree, error: "" }; } catch (e) { return { tree: null, error: e instanceof Error ? e.message : "Invalid expression." }; } }, [expression, mode]);
  const derivativeTree = useMemo(() => parsed.tree ? simplify(derivative(parsed.tree, "x")) : null, [parsed.tree]);
  const partialXTree = useMemo(() => parsed.tree ? simplify(derivative(parsed.tree, "x")) : null, [parsed.tree]);
  const partialYTree = useMemo(() => parsed.tree ? simplify(derivative(parsed.tree, "y")) : null, [parsed.tree]);
  const derivativeValue = useMemo(() => { if (!derivativeTree || !point.trim()) return NaN; return safeEval(derivativeTree, Number(point)); }, [derivativeTree, point]);
  const integral = useMemo(() => { if (!parsed.tree || !lower.trim() || !upper.trim()) return NaN; const a = Number(lower), b = Number(upper); if (![a,b].every(Number.isFinite)) return NaN; if (a === b) return 0; try { return integrateSimpson(x => safeEval(parsed.tree!, x), a, b, 1000); } catch { return NaN; } }, [parsed.tree, lower, upper]);
  const partialX = useMemo(() => partialXTree && xPoint.trim() && yPoint.trim() ? safeEval(partialXTree, Number(xPoint), Number(yPoint)) : NaN, [partialXTree, xPoint, yPoint]);
  const partialY = useMemo(() => partialYTree && xPoint.trim() && yPoint.trim() ? safeEval(partialYTree, Number(xPoint), Number(yPoint)) : NaN, [partialYTree, xPoint, yPoint]);
  const doubleIntegral = useMemo(() => { if (!parsed.tree) return NaN; const xa = Number(xLower), xb = Number(xUpper), ya = Number(yLower), yb = Number(yUpper), nx = 100, ny = 100; if (![xa, xb, ya, yb].every(Number.isFinite) || ![xLower,xUpper,yLower,yUpper].every(v => v.trim())) return NaN; if (xa === xb || ya === yb) return 0; let sum = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = xa + (i + .5) * (xb - xa) / nx, y = ya + (j + .5) * (yb - ya) / ny; const value = safeEval(parsed.tree!, x, y); if (!Number.isFinite(value)) return NaN; sum += value; } return sum * (xb - xa) * (yb - ya) / (nx * ny); }, [parsed.tree, xLower, xUpper, yLower, yUpper]);
  const validPoint = point.trim() !== "" && Number.isFinite(Number(point));
  const validIntegralBounds = lower.trim() !== "" && upper.trim() !== "" && Number.isFinite(Number(lower)) && Number.isFinite(Number(upper));
  const graph = useMemo(()=>parsed.tree && validPoint ? graphPoints(parsed.tree,Number(point)-4,Number(point)+4) : null,[parsed.tree,point,validPoint]);
  const integralGraph = useMemo(()=>parsed.tree && validIntegralBounds && Number(lower) !== Number(upper) ? graphPoints(parsed.tree,Number(lower),Number(upper)) : null,[parsed.tree,lower,upper,validIntegralBounds]);
  const tangent = useMemo(()=>{if(!parsed.tree||!Number.isFinite(Number(point)))return null;const x=Number(point),y=safeEval(parsed.tree,x),m=safeEval(derivative(parsed.tree,"x"),x);return Number.isFinite(y)&&Number.isFinite(m)?{x,y,m}:null;},[parsed.tree,point]);
  const surface = useMemo(()=>{if(!parsed.tree)return [];const cx=Number(xPoint),cy=Number(yPoint);if(!Number.isFinite(cx)||!Number.isFinite(cy))return [];const project=(i:number,j:number)=>{const x=cx-2+i*.4,y=cy-2+j*.4,z=safeEval(parsed.tree!,x,y),X=270+(i-j)*17.2,Y=185+(i+j-10)*8.8-(Number.isFinite(z)?Math.max(-12,Math.min(12,z)):0)*7;return X.toFixed(1)+","+Y.toFixed(1);};const rows:string[]=[];for(let j=0;j<=10;j++){const pts:string[]=[];for(let i=0;i<=10;i++)pts.push(project(i,j));rows.push(pts.join(" "));}for(let i=0;i<=10;i++){const pts:string[]=[];for(let j=0;j<=10;j++)pts.push(project(i,j));rows.push(pts.join(" "));}return rows;},[parsed.tree,xPoint,yPoint]);
  const vectorField = useMemo(()=>{if(!parsed.tree)return [];const cx=Number(xPoint),cy=Number(yPoint);if(!Number.isFinite(cx)||!Number.isFinite(cy))return [];const arrows:{x1:number;y1:number;x2:number;y2:number}[]=[];for(let ix=-2;ix<=2;ix++)for(let iy=-2;iy<=2;iy++){const x=cx+ix,y=cy+iy,h=1e-4,dx=(safeEval(parsed.tree,x+h,y)-safeEval(parsed.tree,x-h,y))/(2*h),dy=(safeEval(parsed.tree,x,y+h)-safeEval(parsed.tree,x,y-h))/(2*h);if(!Number.isFinite(dx)||!Number.isFinite(dy))continue;const mag=Math.hypot(dx,dy)||1,scale=13/Math.max(1,mag),X=220+ix*37,Y=120-iy*30;arrows.push({x1:X,y1:Y,x2:X+dx*scale,y2:Y-dy*scale});}return arrows;},[parsed.tree,xPoint,yPoint]);
  return <section className="calculus-section section-shell" id="calculus-tools">
    {!standalone && <div className="math-tools-heading"><div><p className="eyebrow">PHASE 04 · CALCULUS LABORATORY</p><h2>Study how things <em>change.</em></h2><p>Move from algebraic expressions to rates of change, accumulated area and functions of several variables.</p></div><span className="math-tools-mark">∂</span></div>}
    {!standalone && <div className="calculus-tabs" role="tablist" aria-label="Calculus calculators">
      <button className={mode === "derivative" ? "active" : ""} aria-selected={mode === "derivative"} role="tab" onClick={() => setMode("derivative")}>Derivative</button>
      <button className={mode === "integral" ? "active" : ""} aria-selected={mode === "integral"} role="tab" onClick={() => setMode("integral")}>Definite integral</button>
      <button className={mode === "multi" ? "active" : ""} aria-selected={mode === "multi"} role="tab" onClick={() => setMode("multi")}>Multivariable</button>
    </div>}
    <div className="calculus-panel">
      <label className="calculus-expression">{mode === "multi" ? "FUNCTION · f(x, y)" : "FUNCTION · f(x)"}<input value={expression} onChange={e => { setExpression(e.target.value); }} spellCheck={false} aria-label="Mathematical expression" /><small>{mode === "multi" ? "Use x and y" : "Use x"} with parentheses, + − × ÷, powers, sin(), cos(), tan(), exp(), ln(), log(), sqrt(). Implicit multiplication is supported: 2x. You can also type π.</small></label>
      {parsed.error && <p className="tool-error" role="alert">{parsed.error}</p>}
      {mode === "derivative" && <div className="calculus-result-grid">
        <div><span>SYMBOLIC DERIVATIVE · df / dx</span><strong>{derivativeTree ? print(derivativeTree) : "—"}</strong></div>
        <label className="calculus-field">Evaluate at x<input value={point} onChange={e => setPoint(e.target.value)} inputMode="decimal" /></label>
        <div className="calculus-highlight"><span>INSTANTANEOUS RATE OF CHANGE</span><strong>{validPoint ? fmt(derivativeValue) : "Enter a valid point"}</strong></div>
        <div className="calculus-visual"><div className="calculus-visual-heading"><span>THE CURVE & ITS TANGENT</span><small>f(x) and tangent at x = {point}</small></div>{graph && tangent && <svg viewBox="0 0 600 270" role="img" aria-label="Function curve and tangent"><path d="M40 230H560 M40 30V230" className="calc-axis"/><path d={graph.path} className="calc-curve"/><path d={"M40 "+graph.py(tangent.y+tangent.m*((Number(point)-4)-tangent.x))+" L560 "+graph.py(tangent.y+tangent.m*((Number(point)+4)-tangent.x))} className="calc-tangent"/><circle cx={graph.px(tangent.x)} cy={graph.py(tangent.y)} r="5" className="calc-point"/><text x="560" y="258" textAnchor="end">x</text><text x="28" y="24">f(x)</text></svg>}</div>
        <div className="calculus-steps"><span>HOW THE DERIVATIVE IS FOUND</span><ol><li><b>Identify the rule.</b> Differentiate each term using the sum, power, product, quotient or chain rule.</li><li><b>Differentiate the expression.</b> {derivativeTree ? <code>f′(x) = {print(derivativeTree)}</code> : "Enter a valid expression."}</li><li><b>Substitute the chosen point.</b> Evaluate f′({point}) using the differentiated expression.</li><li><b>Interpret the result.</b> The value is the tangent slope and instantaneous rate of change at that point.</li></ol><p>For a power term, d(xⁿ)/dx = n·xⁿ⁻¹. The tangent shown above uses the calculated slope.</p></div>
      </div>}
      {mode === "integral" && <div className="calculus-result-grid">
        <div><span>DEFINITE INTEGRAL</span><strong>∫ f(x) dx</strong><small>Numerically approximated using composite Simpson&apos;s rule (1,000 subintervals).</small></div>
        <label className="calculus-field">Lower bound · a<input value={lower} onChange={e => setLower(e.target.value)} inputMode="decimal" /></label>
        <label className="calculus-field">Upper bound · b<input value={upper} onChange={e => setUpper(e.target.value)} inputMode="decimal" /></label>
        <div className="calculus-highlight"><span>ACCUMULATED SIGNED AREA · a → b</span><strong>{fmt(integral)}</strong>{!Number.isFinite(integral) && <small>Check the expression and both bounds. The function must be defined throughout the interval.</small>}</div>
        <div className="calculus-visual"><div className="calculus-visual-heading"><span>AREA UNDER THE CURVE</span><small>Shaded region from {lower} to {upper}</small></div>{integralGraph && <svg viewBox="0 0 600 270" role="img" aria-label="Curve and shaded integral region"><path d="M40 230H560 M40 30V230" className="calc-axis"/><path d={integralGraph.area} className="calc-area"/><path d={integralGraph.path} className="calc-curve"/><text x="560" y="258" textAnchor="end">x</text><text x="28" y="24">f(x)</text></svg>}</div>
        <div className="calculus-steps"><span>HOW THE INTEGRAL IS APPROXIMATED</span><ol><li><b>Set the interval.</b> The limits are a = {lower} and b = {upper}.</li><li><b>Partition the interval.</b> Simpson’s rule uses 1,000 equal, even-width subintervals, with h = (b − a)/1,000 = {fmt((Number(upper)-Number(lower))/1000)}.</li><li><b>Sample the function.</b> Evaluate f(x) at the endpoints and intermediate points.</li><li><b>Apply the weights.</b> Alternate weights 4 and 2 to interior samples, then multiply the weighted sum by h/3.</li><li><b>Read the result.</b> The approximation is {fmt(integral)}. Regions below the x-axis count negatively.</li></ol><p>This is a numerical definite integral, not a symbolic antiderivative.</p></div>
      </div>}
      {mode === "multi" && <div className="calculus-multi">
        <div className="calculus-subhead"><span>01 / PARTIAL DERIVATIVES</span><p>Differentiate with respect to one variable while holding the other constant; evaluate the exact symbolic partials at the selected point.</p></div>
        <div className="calculus-fields"><label className="calculus-field">x<input value={xPoint} onChange={e => setXPoint(e.target.value)} /></label><label className="calculus-field">y<input value={yPoint} onChange={e => setYPoint(e.target.value)} /></label></div>
        <div className="calculus-result-grid two"><div className="calculus-highlight"><span>∂f / ∂x</span><small>{partialXTree ? print(partialXTree) : "—"}</small><strong>{fmt(partialX)}</strong>{!Number.isFinite(partialX) && <small>Enter valid coordinates where the partial derivative exists.</small>}</div><div className="calculus-highlight"><span>∂f / ∂y</span><small>{partialYTree ? print(partialYTree) : "—"}</small><strong>{fmt(partialY)}</strong>{!Number.isFinite(partialY) && <small>Enter valid coordinates where the partial derivative exists.</small>}</div></div>
        <div className="calculus-subhead"><span>02 / DOUBLE INTEGRAL</span><p>Approximate the signed volume over your rectangular region with a 100 × 100 midpoint Riemann sum.</p></div>
        <div className="calculus-fields four">{[[xLower,setXLower,"x minimum"],[xUpper,setXUpper,"x maximum"],[yLower,setYLower,"y minimum"],[yUpper,setYUpper,"y maximum"]].map(([value,setter,label]) => <label className="calculus-field" key={label as string}>{label as string}<input value={value as string} onChange={e => (setter as (v:string)=>void)(e.target.value)} /></label>)}</div>
        <div className="calculus-highlight"><span>∬ f(x, y) dA · RECTANGULAR REGION</span><strong>{fmt(doubleIntegral)}</strong>{!Number.isFinite(doubleIntegral) && <small>Check the expression and rectangular bounds.</small>}</div>
        <div className="calculus-visual"><div className="calculus-visual-heading"><span>3D FUNCTION SURFACE</span><small>z = f(x, y), sampled around ({xPoint}, {yPoint})</small></div><svg viewBox="0 0 540 350" role="img" aria-label="Wireframe 3D function surface">{surface.map((pts,i)=><polyline key={i} points={pts} className="calc-surface-line"/>)}<path d="M50 300 L470 300 L520 260" className="calc-axis"/><text x="478" y="319">x</text><text x="518" y="253">y</text><text x="45" y="34">z</text></svg></div>
        <div className="calculus-visual"><div className="calculus-visual-heading"><span>GRADIENT VECTOR FIELD</span><small>Direction of steepest increase at sampled points</small></div><svg viewBox="0 0 440 250" role="img" aria-label="Gradient vector field"><path d="M35 120H405 M220 20V225" className="calc-axis"/>{vectorField.map((a,i)=><g key={i}><line x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} className="calc-vector"/><circle cx={a.x1} cy={a.y1} r="2" className="calc-point"/></g>)}<text x="410" y="115">x</text><text x="230" y="18">y</text></svg></div>
        <div className="calculus-steps"><span>HOW MULTIVARIABLE CALCULUS IS WORKED OUT</span><ol><li><b>Choose a point.</b> Evaluate around (x, y) = ({xPoint}, {yPoint}).</li><li><b>Find partial derivatives.</b> ∂f/∂x = {parsed.tree ? print(derivative(parsed.tree,"x")) : "—"} and ∂f/∂y = {parsed.tree ? print(derivative(parsed.tree,"y")) : "—"}.</li><li><b>Build the gradient.</b> At the selected point, ∇f = ({fmt(partialX)}, {fmt(partialY)}). Its direction points toward steepest local increase.</li><li><b>Set a rectangular region.</b> x: [{xLower}, {xUpper}], y: [{yLower}, {yUpper}].</li><li><b>Approximate the double integral.</b> Split the region into 10,000 rectangles, sample each midpoint and sum f(x,y)·ΔA. Result: {fmt(doubleIntegral)}.</li></ol><p>The surface is sampled around the selected point. The vector field uses local numerical slopes; the double integral uses a midpoint Riemann sum. These visualizations are explanatory samples, not exact renderings.</p></div>
      </div>}
      <p className="calculus-footnote">Calculations run in your browser. Numerical results are approximations; expressions outside the supported syntax are rejected rather than evaluated as code.</p>
    </div>
  </section>;
}
