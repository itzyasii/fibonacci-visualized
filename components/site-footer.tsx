import Link from "next/link";
import { FibonacciMark } from "@/components/fibonacci-mark";

function YapMark() {
  return (
    <svg viewBox="0 0 300 290" role="img" aria-label="YAP Studios mark" className="yap-credit-mark">
      <path d="M266 74 L156 79 L112 136 L80 97 L33 97 L93 166 L63 223 L103 199 L171 104 L236 88 Z" fill="#181C1D" />
      <path d="M263 99 L222 105 L178 115 L85 247 L129 236 L164 181 L196 136 L215 131 L218 132 L204 154 L180 183 L181 187 L218 176 Z" fill="#B6FF38" />
    </svg>
  );
}

const toolLinks = [
  { href: "/tools/fibonacci", label: "Fibonacci calculator" },
  { href: "/tools/sequences", label: "Sequence explorer" },
  { href: "/tools/golden-ratio", label: "Golden Ratio" },
  { href: "/tools/derivative", label: "Derivative calculator" },
  { href: "/tools/integral", label: "Integral calculator" },
  { href: "/tools/unit-converter", label: "Unit converter" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <Link className="footer-brand brand" href="/" aria-label="Fibonacci Visualized home">
            <span className="brand-mark"><FibonacciMark /></span>
            <span>Fibonacci <span className="brand-light">Visualized</span></span>
          </Link>
          <p className="footer-description">
            A thoughtful space to explore mathematical patterns, test ideas,
            and discover the structures connecting numbers to the world.
          </p>
          <span className="footer-edition">MATHEMATICS · PATTERNS · DISCOVERY</span>
        </div>

        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <Link href="/learn/fibonacci">Fibonacci learning guide</Link>
          <Link href="/equations">The equation library</Link>
          <Link href="/#sequence">The Fibonacci sequence</Link>
          <Link href="/#nature">Patterns in nature</Link>
          <Link href="/#discoveries">A universe of questions</Link>
        </nav>

        <nav className="footer-column" aria-label="Math tools">
          <h2>Math tools</h2>
          {toolLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          <Link className="footer-all-tools" href="/tools">Browse all tools <span aria-hidden="true">↗</span></Link>
        </nav>

        <div className="footer-credit">
          <span className="yap-credit-caption">AN EDUCATIONAL EXPERIENCE BY</span>
          <a className="yap-credit-lockup" href="https://yap-studios.vercel.app/" target="_blank" rel="noreferrer" aria-label="YAP Studios — visit studio website">
            <YapMark />
            <span className="yap-credit-wordmark"><strong>YAP<span>.</span></strong><small>STUDIO</small></span>
          </a>
          <p>Made with curiosity and care.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Fibonacci Visualized</span>
        <nav className="footer-legal-links" aria-label="About and legal">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <Link href="/tools">Keep exploring <span aria-hidden="true">→</span></Link>
      </div>
    </footer>
  );
}
