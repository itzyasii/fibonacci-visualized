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

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand" href="/" aria-label="Fibonacci Visualized home">
        <span className="brand-mark"><FibonacciMark /></span>
        <span>Fibonacci <span className="brand-light">Visualized</span></span>
      </Link>
      <div className="yap-credit">
        <span className="yap-credit-caption">AN EDUCATIONAL EXPERIENCE BY</span>
        <a className="yap-credit-lockup" href="https://yap-studios.vercel.app/" target="_blank" rel="noreferrer" aria-label="YAP Studios — visit studio website">
          <YapMark />
          <span className="yap-credit-wordmark"><strong>YAP<span>.</span></strong><small>STUDIOS</small></span>
        </a>
      </div>
    </footer>
  );
}
