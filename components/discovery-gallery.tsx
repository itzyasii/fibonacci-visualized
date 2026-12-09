"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Exhibit = "orbit" | "density" | "blackhole" | "uncertainty" | "superposition" | "tunnel" | "light" | "relativity" | "sound";

const topics: { id: Exhibit; category: string; title: string; intro: string; detail: string; source: string; sourceLabel: string }[] = [
  { id: "orbit", category: "THE COSMOS · 01", title: "Sixteen sunrises a day", intro: "The International Space Station circles Earth roughly every 90 minutes.", detail: "At orbital speed, the station repeatedly crosses from daylight into Earth's shadow and back. The crew can experience around sixteen sunrises and sunsets in one Earth day.", source: "https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions/", sourceLabel: "NASA · ISS facts" },
  { id: "density", category: "THE COSMOS · 02", title: "A teaspoon of a star", intro: "Neutron stars compress more mass than the Sun into a sphere about the size of a city.", detail: "The comparison is a way to communicate extraordinary density. A teaspoon-sized amount of neutron-star matter would have a mass comparable to a mountain on Earth.", source: "https://science.nasa.gov/universe/stories/quick-reads/whats-inside-a-dead-star/", sourceLabel: "NASA · Neutron stars" },
  { id: "blackhole", category: "THE COSMOS · 03", title: "A one-way boundary", intro: "An event horizon marks the boundary beyond which escape is impossible—not even for light.", detail: "The glowing ring in this artwork represents hot matter around a black hole, not the event horizon itself. The dark centre and distorted light are a simplified visual interpretation of strong gravity.", source: "https://science.nasa.gov/universe/black-holes/anatomy/", sourceLabel: "NASA · Black holes" },
  { id: "uncertainty", category: "THE QUANTUM WORLD · 01", title: "Nature has a built-in uncertainty", intro: "A quantum state cannot have arbitrarily narrow spreads in both position and momentum.", detail: "Narrowing the wave packet in position spreads its momentum distribution. This is not simply a limitation of measuring equipment; it is a property of quantum states.", source: "https://plato.stanford.edu/entries/qt-uncertainty/", sourceLabel: "Stanford Encyclopedia" },
  { id: "superposition", category: "THE QUANTUM WORLD · 02", title: "States can be superposed", intro: "Quantum possibilities can combine, and their wave amplitudes can interfere.", detail: "The two wave patterns combine to make alternating regions of reinforcement and cancellation. The drawing is an analogy for amplitude interference, not a literal particle trajectory.", source: "https://www.bristol.ac.uk/qet-labs/outreach/quantum-timeline/theory/", sourceLabel: "University of Bristol" },
  { id: "tunnel", category: "THE QUANTUM WORLD · 03", title: "Particles can tunnel", intro: "A quantum particle can have a non-zero chance of crossing a barrier that classical physics forbids.", detail: "The wave amplitude becomes smaller inside the barrier, but it does not abruptly become zero. A remaining amplitude beyond it means a transmission probability.", source: "https://www.nobelprize.org/uploads/2018/06/esaki-lecture.pdf", sourceLabel: "Nobel Prize · Tunnelling" },
  { id: "light", category: "THE RULES OF REALITY · 01", title: "Light has a defined speed", intro: "In vacuum, light travels at exactly 299,792,458 metres every second.", detail: "Move the time control to see how far a light pulse travels. The metre is defined using this exact value of the speed of light.", source: "https://www.nist.gov/si-redefinition/meter", sourceLabel: "NIST · The metre" },
  { id: "relativity", category: "THE RULES OF REALITY · 02", title: "Your GPS uses relativity", intro: "Satellite and ground clocks do not tick at exactly the same rate.", detail: "Special relativity makes satellite clocks run slower because of their speed; general relativity makes them run faster because they are higher in Earth's gravitational field. GPS must account for both effects.", source: "https://www.nist.gov/blogs/taking-measure/putting-einstein-test-worlds-most-accurate-clocks", sourceLabel: "NIST · Relativity and clocks" },
  { id: "sound", category: "THE RULES OF REALITY · 03", title: "Sound needs something to travel through", intro: "Sound is a mechanical disturbance: without matter to carry it, ordinary sound cannot propagate.", detail: "Switch between air and vacuum. In a vacuum there is no material medium for the pressure wave, even though light from a distant explosion could still reach an observer.", source: "https://science.nasa.gov/ems/02_anatomy/", sourceLabel: "NASA · Electromagnetic spectrum" },
];

function Artwork({ id, value, setValue }: { id: Exhibit; value: number; setValue: (n: number) => void }) {
  const [orbitPlaying, setOrbitPlaying] = useState(true);
  const [earthPlaying, setEarthPlaying] = useState(true);
  const [orbitSpeed, setOrbitSpeed] = useState(1);
  const [orbitPosition, setOrbitPosition] = useState(0);
  const [earthPosition, setEarthPosition] = useState(0);
  const orbitStyle = {
    "--orbit-duration": `${10 / orbitSpeed}s`,
    "--orbit-delay": `${-(orbitPosition / 100) * (10 / orbitSpeed)}s`,
    "--orbit-play-state": orbitPlaying ? "running" : "paused",
    "--earth-delay": `${-(earthPosition / 100) * 160}s`,
    "--earth-play-state": earthPlaying ? "running" : "paused",
  } as CSSProperties;
  const common = { viewBox: "0 0 520 280", role: "img" as const, "aria-label": "Interactive scientific illustration" };
  if (id === "orbit") return <div className="exhibit-art orbit-art" style={orbitStyle}><div className="orbit-3d-stage"><svg {...common} className="orbit-3d-svg"><defs>
    <radialGradient id="earthOcean3d" cx="31%" cy="24%" r="76%"><stop stopColor="#c2d9c8"/><stop offset=".28" stopColor="#6faaa4"/><stop offset=".68" stopColor="#356a78"/><stop offset="1" stopColor="#142e46"/></radialGradient>
    <radialGradient id="earthAtmosphere3d" cx="50%" cy="50%" r="50%"><stop offset=".78" stopColor="#82b9b8" stopOpacity="0"/><stop offset=".91" stopColor="#9bcac5" stopOpacity=".32"/><stop offset="1" stopColor="#d5a34a" stopOpacity=".55"/></radialGradient>
    <radialGradient id="earthSpecular3d" cx="27%" cy="20%" r="70%"><stop stopColor="#fff" stopOpacity=".48"/><stop offset=".35" stopColor="#d9eee0" stopOpacity=".12"/><stop offset="1" stopColor="#071c32" stopOpacity=".42"/></radialGradient>
    <linearGradient id="earthTerminator3d" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#071629" stopOpacity="0"/><stop offset=".42" stopColor="#071629" stopOpacity=".22"/><stop offset=".72" stopColor="#071629" stopOpacity=".78"/><stop offset="1" stopColor="#071629" stopOpacity=".96"/></linearGradient>
    <linearGradient id="solarPanel3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b9d7d8"/><stop offset=".48" stopColor="#477c91"/><stop offset="1" stopColor="#203e5c"/></linearGradient>
    <linearGradient id="satelliteBody3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0c7"/><stop offset=".48" stopColor="#c9a968"/><stop offset="1" stopColor="#735c42"/></linearGradient>
    <clipPath id="earthClip3d"><circle cx="260" cy="140" r="73"/></clipPath>
    <filter id="earthShadow3d" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
  </defs>
  <ellipse cx="260" cy="224" rx="82" ry="12" fill="#253d4c" opacity=".15" filter="url(#earthShadow3d)"/>
  <path className="sunlight-beam" d="M18 35L110 72M8 140H158M18 245L110 208" stroke="#d5a34a" strokeWidth="2" strokeOpacity=".2"/>
  <circle cx="260" cy="140" r="87" fill="url(#earthAtmosphere3d)"/>
  <ellipse cx="260" cy="140" rx="160" ry="55" transform="rotate(-17 260 140)" fill="none" stroke="#6b8586" strokeOpacity=".16" strokeWidth="1.3"/>
  <ellipse cx="260" cy="140" rx="160" ry="55" transform="rotate(-17 260 140)" fill="none" stroke="#d5a34a" strokeOpacity=".26" strokeWidth="1" strokeDasharray="3 7"/>
  <circle cx="260" cy="140" r="73" fill="url(#earthOcean3d)"/>
  <g clipPath="url(#earthClip3d)">
    <g className="earth-rotation">
      <path d="M194 104l18-15 17-3 9 11 18 4 9 16-12 12-4 19-16 10-10-8-16 5-12-14-16-3-5-19z" fill="#c4d1a6" stroke="#e1e4c8" strokeOpacity=".48" strokeWidth="1.2"/>
      <path d="M260 161l14-8 13 7 7 14 18 5 11 18-9 19-17-3-12-13-15-5-7-16z" fill="#9eaf91" stroke="#d6dec0" strokeOpacity=".45" strokeWidth="1.2"/>
      <path d="M278 82l12-8 9 7-4 12-13 4-8-7zM217 170l9 3 5 11-8 7-9-9z" fill="#d0d7b4" opacity=".8"/>
      <path d="M185 132q35-20 65-5t57 0q23-11 45 7M188 157q35-12 57 2t53 3q26-7 48 7" fill="none" stroke="#e1ead0" strokeWidth="3" opacity=".2"/>
      <g fill="none" stroke="#d7e9d8" strokeWidth="1" opacity=".2"><ellipse cx="260" cy="140" rx="29" ry="73"/><ellipse cx="260" cy="140" rx="57" ry="73"/><path d="M187 140H333M195 112q65 28 130 0M195 168q65-28 130 0"/></g>
    </g>
    <path d="M257 61C286 75 300 108 298 141s-16 62-42 78c38-4 77-32 90-67 14-38-4-77-35-91-18-8-37-7-54 0z" fill="#08182b" opacity=".72"/>
    <path d="M268 68C291 91 301 113 299 142s-12 52-31 70" fill="none" stroke="#e2c18a" strokeWidth="2" opacity=".25"/>
    <circle cx="260" cy="140" r="73" fill="url(#earthTerminator3d)"/>
    <circle cx="260" cy="140" r="73" fill="url(#earthSpecular3d)"/>
  </g>
  <circle cx="260" cy="140" r="73.5" fill="none" stroke="#d2e5d8" strokeOpacity=".72" strokeWidth="1.2"/>
  <path d="M205 79a73 73 0 0 1 78-8" fill="none" stroke="#fff" strokeOpacity=".32" strokeWidth="2" strokeLinecap="round"/>
  <g className="orbit-satellite">
    <g transform="translate(410 140) rotate(-18)" className="satellite-3d">
      <path d="M-30-15L-10-18 1-12-20-8z" fill="#d8e7e2" opacity=".9"/>
      <path d="M-30-15L-20-8-20 9-30 3z" fill="#315a70"/>
      <path d="M-20-8L1-12 1 5-20 9z" fill="url(#solarPanel3d)" stroke="#d5e5e0" strokeWidth="1"/>
      <path d="M-16-7L-16 8M-9-9L-9 7M-3-10L-3 6M-20 0L1-3" stroke="#d5e5e0" strokeWidth=".8" opacity=".8"/>
      <path d="M4-12L27-17 34-11 11-5z" fill="#d8e7e2"/>
      <path d="M11-5L34-11 34 7 11 13z" fill="url(#solarPanel3d)" stroke="#d5e5e0" strokeWidth="1"/>
      <path d="M17-7L17 11M25-9L25 9M11 3L34-3" stroke="#d5e5e0" strokeWidth=".8" opacity=".8"/>
      <path d="M-4-7L-1-13 12-13 16-7 13 7 0 8z" fill="url(#satelliteBody3d)" stroke="#fff0c7" strokeWidth="1"/>
      <path d="M-1-13L4-18 17-16 12-13z" fill="#fff0c7"/>
      <path d="M13-7L19-4 17 7 13 7z" fill="#806b4d"/>
      <rect x="3" y="-4" width="6" height="6" rx="1" fill="#477c82" stroke="#e9f0dd" strokeWidth=".8"/>
      <path d="M5-18L7-25 10-25 11-17" fill="none" stroke="#d5c18d" strokeWidth="1.5"/>
      <circle cx="9" cy="-26" r="2" fill="#fff0c7"/>
    </g>
  </g>
  <circle cx="260" cy="140" r="82" fill="none" stroke="#d5a34a" strokeOpacity=".32" strokeDasharray="2 7"/>
  <path d="M112 96Q260 18 408 96" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1"/>
  </svg></div><div className="art-overlay-label">INTERNATIONAL SPACE STATION <strong>≈ 90 MIN / ORBIT · ≈ 16 SUNRISES / DAY</strong></div><div className="orbit-caption" aria-hidden="true"><span>DAYLIGHT</span><span>EARTH&apos;S SHADOW</span></div><div className="orbit-console" aria-label="Orbital simulation controls">
    <div className="orbit-console-top"><span>MISSION CONTROLS</span><span>SIMULATED ORBIT · {orbitSpeed.toFixed(1)}×</span></div>
    <div className="orbit-control-row">
      <button type="button" className="orbit-play" onClick={() => setOrbitPlaying(current => !current)} aria-pressed={!orbitPlaying}>{orbitPlaying ? "Ⅱ Pause orbit" : "▶ Resume orbit"}</button>
      <label className="orbit-speed-control">ORBIT SPEED<select value={orbitSpeed} onChange={event => setOrbitSpeed(Number(event.target.value))}><option value="0.5">0.5×</option><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select></label>
    </div>
    <label className="orbit-range-control"><span>STATION POSITION <output>{Math.round(orbitPosition)}%</output></span><input type="range" min="0" max="100" value={orbitPosition} onChange={event => { setOrbitPosition(Number(event.target.value)); setOrbitPlaying(false); }} /></label>
    <label className="orbit-range-control"><span>EARTH ROTATION <output>{Math.round(earthPosition)}%</output></span><input type="range" min="0" max="100" value={earthPosition} onChange={event => { setEarthPosition(Number(event.target.value)); setEarthPlaying(false); }} /></label>
    <div className="orbit-control-foot"><button type="button" onClick={() => setEarthPlaying(current => !current)} aria-pressed={!earthPlaying}>{earthPlaying ? "Pause Earth" : "Rotate Earth"}</button><button type="button" onClick={() => { setOrbitPosition(0); setEarthPosition(0); setOrbitSpeed(1); setOrbitPlaying(false); setEarthPlaying(false); }}>Reset view</button></div>
  </div></div>;
  if (id === "density") return <div className="exhibit-art density-art"><svg {...common}><circle cx="260" cy="140" r="93" fill="none" stroke="currentColor" strokeOpacity=".15" strokeDasharray="3 7"/><circle cx="260" cy="140" r="65" fill="#d5a34a" opacity=".13"/><circle cx="260" cy="140" r="48" fill="#d5a34a" opacity=".25"/><circle cx="260" cy="140" r="27" fill="#f0d69b"/><g fill="none" stroke="#d5a34a" strokeOpacity=".55">{[0,45,90,135].map(a=><ellipse key={a} cx="260" cy="140" rx="104" ry="35" transform={`rotate(${a} 260 140)`}/>)}</g><path d="M260 34v-16m-7 8h14M260 246v16m-7-8h14" stroke="currentColor" opacity=".5"/></svg><div className="art-overlay-label">NEUTRON STAR <strong>CITY-SIZED · EXTREMELY DENSE</strong></div></div>;
  if (id === "blackhole") return <div className="exhibit-art blackhole-art"><svg {...common}><defs><radialGradient id="disk"><stop stopColor="#f3d9a0"/><stop offset=".45" stopColor="#d58a53"/><stop offset="1" stopColor="#8b5a72" stopOpacity="0"/></radialGradient></defs><ellipse cx="260" cy="140" rx="170" ry="48" fill="url(#disk)" transform="rotate(-12 260 140)"/><ellipse cx="260" cy="140" rx="158" ry="37" fill="none" stroke="#e4b36f" strokeWidth="7" opacity=".75" transform="rotate(-12 260 140)"/><circle cx="260" cy="140" r="55" fill="#090d17"/><circle cx="260" cy="140" r="62" fill="none" stroke="#d5a34a" strokeWidth="1.5" strokeDasharray="2 5"/><path d="M72 76q55-34 100 0m176 128q55 34 100 0" fill="none" stroke="#9eb6c1" strokeWidth="2" opacity=".45"/></svg><div className="art-overlay-label">ARTIST&apos;S IMPRESSION <strong>EVENT HORIZON · NOT TO SCALE</strong></div></div>;
  if (id === "uncertainty") return <div className="exhibit-art wave-art"><svg {...common}><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const sigma=18+value*1.05;const y=140-68*Math.exp(-((x-260)**2)/(2*sigma*sigma))*Math.cos((x-260)*.22);return `${i?"L":"M"}${x.toFixed(1)} ${y.toFixed(1)}`}).join(" ")} fill="none" stroke="#477c82" strokeWidth="3"/><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const sigma=18+value*1.05;const y=140+68*Math.exp(-((x-260)**2)/(2*sigma*sigma));return `${i?"L":"M"}${x.toFixed(1)} ${y.toFixed(1)}`}).join(" ")} fill="none" stroke="#d5a34a" strokeDasharray="3 5" strokeWidth="1.5"/><path d="M24 140H496" stroke="currentColor" opacity=".2"/></svg><div className="art-overlay-label">POSITION SPREAD <strong>{value < 35 ? "NARROWER" : "WIDER"} · MOMENTUM SPREAD {value < 35 ? "WIDER" : "NARROWER"}</strong></div><label className="art-control">POSITION SPREAD <input type="range" min="10" max="90" value={value} onChange={e=>setValue(Number(e.target.value))}/></label></div>;
  if (id === "superposition") return <div className="exhibit-art wave-art"><svg {...common}><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const y=140-40*Math.sin((x-24)*.09);return `${i?"L":"M"}${x} ${y}`}).join(" ")} fill="none" stroke="#477c82" strokeWidth="2.5"/><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const y=140-40*Math.sin((x-24)*.09+(value?Math.PI:0));return `${i?"L":"M"}${x} ${y}`}).join(" ")} fill="none" stroke="#d5a34a" strokeWidth="2.5"/><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const y=140-40*(Math.sin((x-24)*.09)+Math.sin((x-24)*.09+(value?Math.PI:0)))/2;return `${i?"L":"M"}${x} ${y}`}).join(" ")} fill="none" stroke="#b47d8b" strokeWidth="4" opacity=".8"/></svg><div className="art-overlay-label">TWO AMPLITUDES <strong>{value ? "OUT OF PHASE · CANCELLATION" : "IN PHASE · REINFORCEMENT"}</strong></div><button className="art-toggle" onClick={()=>setValue(value?0:1)}>{value?"Bring waves into phase":"Shift one wave by half a cycle"}</button></div>;
  if (id === "tunnel") return <div className="exhibit-art tunnel-art"><svg {...common}><rect x="215" y="48" width="90" height="184" fill="#d5a34a" opacity=".16"/><path d="M24 140H215 M305 140H496" stroke="currentColor" opacity=".25" strokeDasharray="4 5"/><path d={Array.from({length:150},(_,i)=>{const x=24+i*3.2;const amp=x<215?1:x<305?Math.exp(-(x-215)/30):Math.exp(-90/30);const y=140-48*amp*Math.sin((x-24)*.08);return `${i?"L":"M"}${x} ${y}`}).join(" ")} fill="none" stroke="#477c82" strokeWidth="3"/><path d="M215 42V238M305 42V238" stroke="#d5a34a" strokeWidth="1.5"/></svg><div className="art-overlay-label">ENERGY BARRIER <strong>AMPLITUDE DECAYS · DOES NOT VANISH</strong></div></div>;
  if (id === "light") return <div className="exhibit-art light-art"><svg {...common}><path d="M24 140H496" stroke="currentColor" opacity=".2"/><circle cx="58" cy="140" r="15" fill="#e5c47a"/><path d="M58 140H460" stroke="#d5a34a" strokeWidth="3" strokeDasharray="8 7" className="light-ray"/><circle cx={58+value*4.02} cy="140" r="8" fill="#fff1bc" stroke="#d5a34a" strokeWidth="3"/><g fill="currentColor" opacity=".5" fontSize="11"><text x="35" y="185">SOURCE</text><text x="420" y="185">DISTANCE</text></g></svg><div className="art-overlay-label">LIGHT TRAVEL TIME <strong>{(value/10).toFixed(1)} SECONDS</strong></div><label className="art-control">TIME ELAPSED <input type="range" min="1" max="100" value={value} onChange={e=>setValue(Number(e.target.value))}/></label></div>;
  if (id === "relativity") return <div className="exhibit-art clocks-art"><svg {...common}><circle cx="150" cy="130" r="62" fill="none" stroke="#477c82" strokeWidth="2"/><circle cx="370" cy="130" r="62" fill="none" stroke="#d5a34a" strokeWidth="2"/><path d="M150 130V82M150 130l34 18M370 130V82M370 130l22 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><g fill="currentColor" fontSize="11" textAnchor="middle"><text x="150" y="220">GROUND CLOCK</text><text x="370" y="220">SATELLITE CLOCK</text></g><path d="M218 130H302" stroke="currentColor" strokeDasharray="3 5" opacity=".35"/><path d="M260 120l10 10-10 10" fill="none" stroke="#d5a34a" strokeWidth="2"/></svg><div className="art-overlay-label">CLOCK RATE DIFFERENCE <strong>RELATIVITY MUST BE ACCOUNTED FOR</strong></div></div>;
  return <div className="exhibit-art sound-art"><svg {...common}><path d="M24 140H496" stroke="currentColor" opacity=".2"/>{value===0?<g fill="none" stroke="#477c82" strokeWidth="2">{Array.from({length:7},(_,i)=><circle key={i} cx="105" cy="140" r={24+i*21} opacity={1-i*.12}/>)}</g>:<g fill="none" stroke="#d5a34a" strokeWidth="2" strokeDasharray="4 8"><path d="M80 100H440M80 140H440M80 180H440"/></g>}<path d="M72 110v60l26-14v-32z" fill="#477c82" opacity=".7"/><text x="260" y="252" fill="currentColor" opacity=".6" textAnchor="middle" fontSize="12">{value===0?"MEDIUM PRESENT · PRESSURE WAVE":"VACUUM · NO MEDIUM TO CARRY SOUND"}</text></svg><div className="art-overlay-label">PROPAGATION MEDIUM <strong>{value===0?"AIR / MATTER":"VACUUM"}</strong></div><button className="art-toggle" onClick={()=>setValue(value?0:1)}>{value?"Add a medium":"Remove the medium"}</button></div>;
}

export function DiscoveryGallery() {
  const [active, setActive] = useState<Exhibit>("orbit");
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const [values, setValues] = useState<Record<string, number>>({ uncertainty: 38, superposition: 0, light: 35, sound: 0 });
  const topic = topics.find(item => item.id === active)!;
  const value = values[active] ?? 0;
  const setValue = (next: number) => setValues(current => ({ ...current, [active]: next }));
  const groups = [{ title: "The cosmos", ids: ["orbit","density","blackhole"] as Exhibit[] }, { title: "The quantum world", ids: ["uncertainty","superposition","tunnel"] as Exhibit[] }, { title: "The rules of reality", ids: ["light","relativity","sound"] as Exhibit[] }];
  return <section ref={sectionRef} className="discoveries-section section-shell" id="discoveries">\n    <div className="universe-atmosphere" aria-hidden="true"><span className="universe-orbit universe-orbit-one"/><span className="universe-orbit universe-orbit-two"/><span className="universe-orbit universe-orbit-three"/><span className="universe-core"/><span className="universe-star universe-star-one"/><span className="universe-star universe-star-two"/><span className="universe-star universe-star-three"/></div>
    <div className="section-heading"><div><p className="eyebrow">A UNIVERSE OF QUESTIONS</p><h2>Curiosity goes <em>beyond numbers.</em></h2></div><p>Journey through space, quantum physics, and the laws that shape our world. Explore interactive models, change what happens, and discover the science behind each idea.</p></div>
    <div className="discovery-gallery">
      <aside className="discovery-index" aria-label="Choose a science exhibit">{groups.map(group=><div className="discovery-index-group" key={group.title}><span>{group.title}</span>{group.ids.map(id=>{const item=topics.find(topic=>topic.id===id)!;return <button key={id} className={active===id?"active":""} onClick={()=>setActive(id)}><span>{String(topics.indexOf(item)+1).padStart(2,"0")}</span>{item.title}</button>})}</div>)}</aside>
      <article className="discovery-feature" key={active}>
        <div className="discovery-feature-heading"><span>{topic.category}</span><span>INTERACTIVE FIELD NOTE / {String(topics.indexOf(topic)+1).padStart(2,"0")}</span></div>
        <h3>{topic.title}</h3><p className="discovery-lead">{topic.intro}</p>
        <Artwork id={active} value={value} setValue={setValue}/>
        <div className="discovery-explanation"><span>WHAT YOU ARE SEEING</span><p>{topic.detail}</p><a href={topic.source} target="_blank" rel="noreferrer">{topic.sourceLabel} ↗</a></div>
        <div className="discovery-pagination"><span>{String(topics.indexOf(topic)+1).padStart(2,"0")} / 09</span><div><button disabled={topics[0].id===active} onClick={()=>setActive(topics[Math.max(0,topics.indexOf(topic)-1)].id)}>← Previous</button><button disabled={topics[topics.length-1].id===active} onClick={()=>setActive(topics[Math.min(topics.length-1,topics.indexOf(topic)+1)].id)}>Next exhibit →</button></div></div>
      </article>
    </div>
    <div className="discoveries-cta"><p>Want to see the mathematics behind these ideas?</p><a className="button button-primary" href="/equations">Explore equations <span aria-hidden="true">↗</span></a></div>
  </section>;
}
