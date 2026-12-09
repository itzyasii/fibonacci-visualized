"use client";

import { useMemo, useState } from "react";

type Unit = { id: string; label: string; symbol: string; toBase: (n: number) => number; fromBase: (n: number) => number };
type Category = { id: string; label: string; units: Unit[] };
const linear = (id: string, label: string, symbol: string, factor: number): Unit => ({ id, label, symbol, toBase: n => n * factor, fromBase: n => n / factor });
const identity = (id: string, label: string, symbol: string) => linear(id, label, symbol, 1);
const categories: Category[] = [
  { id: "length", label: "Length & distance", units: [identity("m","Metre","m"),linear("km","Kilometre","km",1000),linear("cm","Centimetre","cm",.01),linear("mm","Millimetre","mm",.001),linear("um","Micrometre","µm",1e-6),linear("mi","Mile","mi",1609.344),linear("yd","Yard","yd",.9144),linear("ft","Foot","ft",.3048),linear("in","Inch","in",.0254),linear("nmi","Nautical mile","nmi",1852)] },
  { id: "mass", label: "Mass & weight", units: [identity("kg","Kilogram","kg"),linear("g","Gram","g",.001),linear("mg","Milligram","mg",1e-6),linear("t","Metric tonne","t",1000),linear("lb","Pound","lb",.45359237),linear("oz","Ounce","oz",.028349523125),linear("st","Stone","st",6.35029318)] },
  { id: "temperature", label: "Temperature", units: [
    {id:"c",label:"Celsius",symbol:"°C",toBase:n=>n,fromBase:n=>n},
    {id:"f",label:"Fahrenheit",symbol:"°F",toBase:n=>(n-32)*5/9,fromBase:n=>n*9/5+32},
    {id:"k",label:"Kelvin",symbol:"K",toBase:n=>n-273.15,fromBase:n=>n+273.15}
  ]},
  { id: "volume", label: "Volume", units: [identity("l","Litre","L"),linear("ml","Millilitre","mL",.001),linear("m3","Cubic metre","m³",1000),linear("cm3","Cubic centimetre","cm³",.001),linear("usgal","US gallon","US gal",3.785411784),linear("ukgal","Imperial gallon","Imp gal",4.54609),linear("qt","US quart","US qt",.946352946),linear("cup","US cup","cup",.2365882365),linear("floz","US fluid ounce","US fl oz",.0295735295625),linear("pt","US pint","US pt",.473176473)] },
  { id: "area", label: "Area", units: [identity("m2","Square metre","m²"),linear("km2","Square kilometre","km²",1e6),linear("ha","Hectare","ha",10000),linear("acre","Acre","ac",4046.8564224),linear("ft2","Square foot","ft²",.09290304),linear("in2","Square inch","in²",.00064516),linear("yd2","Square yard","yd²",.83612736)] },
  { id: "speed", label: "Speed", units: [identity("ms","Metres per second","m/s"),linear("kmh","Kilometres per hour","km/h",1/3.6),linear("mph","Miles per hour","mph",.44704),linear("knot","Knot","kn",.5144444444),linear("fts","Feet per second","ft/s",.3048)] },
  { id: "pressure", label: "Pressure", units: [identity("pa","Pascal","Pa"),linear("kpa","Kilopascal","kPa",1000),linear("bar","Bar","bar",100000),linear("atm","Standard atmosphere","atm",101325),linear("psi","Pounds per square inch","psi",6894.757293),linear("mmhg","Millimetres of mercury","mmHg",133.322387)] },
  { id: "energy", label: "Energy", units: [identity("j","Joule","J"),linear("kj","Kilojoule","kJ",1000),linear("cal","Calorie","cal",4.184),linear("kcal","Kilocalorie","kcal",4184),linear("wh","Watt-hour","Wh",3600),linear("kwh","Kilowatt-hour","kWh",3.6e6),linear("btu","British thermal unit","BTU",1055.05585262)] },
  { id: "power", label: "Power", units: [identity("w","Watt","W"),linear("kw","Kilowatt","kW",1000),linear("mw","Megawatt","MW",1e6),linear("hp","Mechanical horsepower","hp",745.6998716)] },
  { id: "time", label: "Time", units: [identity("s","Second","s"),linear("ms","Millisecond","ms",.001),linear("min","Minute","min",60),linear("h","Hour","h",3600),linear("day","Day","d",86400),linear("week","Week","wk",604800)] },
  { id: "data", label: "Digital storage", units: [identity("b","Byte","B"),linear("kb","Kilobyte (decimal)","kB",1000),linear("mb","Megabyte (decimal)","MB",1e6),linear("gb","Gigabyte (decimal)","GB",1e9),linear("tb","Terabyte (decimal)","TB",1e12),linear("kib","Kibibyte (binary)","KiB",1024),linear("mib","Mebibyte (binary)","MiB",1048576),linear("gib","Gibibyte (binary)","GiB",1073741824)] },
];
const fmt = (n: number) => {
  if (!Number.isFinite(n)) return "—";
  if (n !== 0 && (Math.abs(n) >= 1e12 || Math.abs(n) < 1e-7)) return n.toExponential(7);
  return new Intl.NumberFormat(undefined,{maximumFractionDigits:10}).format(Number(n.toPrecision(12)));
};
export function UnitConverter({ standalone = false }: { standalone?: boolean }) {
  const [categoryId,setCategoryId] = useState("length");
  const category = categories.find(c=>c.id===categoryId) ?? categories[0];
  const [fromId,setFromId] = useState("m");
  const [toId,setToId] = useState("ft");
  const [amount,setAmount] = useState("1");
  const from = category.units.find(u=>u.id===fromId) ?? category.units[0];
  const to = category.units.find(u=>u.id===toId) ?? category.units[1];
  const numeric = Number(amount);
  const result = useMemo(()=> amount.trim() === "" || !Number.isFinite(numeric) ? NaN : to.fromBase(from.toBase(numeric)),[amount,numeric,from,to]);
  function changeCategory(id:string) { const next=categories.find(c=>c.id===id) ?? categories[0]; setCategoryId(id); setFromId(next.units[0].id); setToId(next.units[1].id); }
  function swap() { setFromId(to.id); setToId(from.id); }
  return <section className="converter-section section-shell" id="unit-converter">
    {!standalone && <div className="math-tools-heading"><div><p className="eyebrow">PHASE 05 · EVERYDAY MEASUREMENTS</p><h2>One measure. <em>Another language.</em></h2><p>Convert everyday quantities between metric, imperial and other widely used measurement systems — instantly, in either direction.</p></div><span className="math-tools-mark">↔</span></div>}
    <div className="converter-panel">
      <div className="converter-topline"><label className="converter-category">MEASUREMENT TYPE<select value={categoryId} onChange={e=>changeCategory(e.target.value)}>{categories.map(c=><option value={c.id} key={c.id}>{c.label}</option>)}</select></label><span>LIVE CONVERSION</span></div>
      <div className="converter-flow">
        <div className="converter-side"><label>FROM</label><select aria-label="Convert from unit" value={from.id} onChange={e=>setFromId(e.target.value)}>{category.units.map(u=><option value={u.id} key={u.id}>{u.label} ({u.symbol})</option>)}</select><div className="converter-value"><input aria-label="Value to convert" inputMode="decimal" value={amount} onChange={e=>setAmount(e.target.value)} /><span>{from.symbol}</span></div></div>
        <button type="button" className="converter-swap" onClick={swap} aria-label="Swap conversion direction" title="Swap units">⇄</button>
        <div className="converter-side converter-output"><label>TO</label><select aria-label="Convert to unit" value={to.id} onChange={e=>setToId(e.target.value)}>{category.units.map(u=><option value={u.id} key={u.id}>{u.label} ({u.symbol})</option>)}</select><div className="converter-value converter-answer" aria-live="polite"><output>{fmt(result)}</output><span>{to.symbol}</span></div></div>
      </div>
      <div className="converter-bottom"><span>{fmt(Number.isFinite(numeric) ? numeric : NaN)} {from.symbol} = {fmt(result)} {to.symbol}</span><button type="button" onClick={()=>setAmount("1")}>Reset value</button></div>
    </div>
    <p className="converter-note">Includes metric and imperial length, mass, volume and area units, plus temperature, speed, pressure, energy, power, time and digital storage. Digital storage distinguishes decimal (kB) from binary (KiB) units.</p>
  </section>;
}
