import type { CSSProperties } from "react";
import { SITE, HERO_STATS } from "../data";
import { Ic } from "./Icons";
import { useCV } from "./useCV";
import { goTo } from "../nav";

const d = (s: string) => ({ "--d": s }) as CSSProperties;

export default function Hero() {
  const cv = useCV();
  const words = SITE.name.split(" ");
  return (
    <section id="top" className="hero">
      <svg className="neon" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="nl" x1="0" x2="1"><stop offset="0" stopColor="#1f6bff" stopOpacity="0" /><stop offset=".5" stopColor="#4da3ff" /><stop offset="1" stopColor="#1f6bff" stopOpacity="0" /></linearGradient></defs>
        <path d="M-20 420C200 380 280 500 520 470S900 330 1220 250" />
        <path d="M-20 470C220 440 300 560 540 530S920 400 1220 330" />
        <path d="M700 -20C760 120 980 140 1220 90" />
      </svg>

      <div className="ring slide-l" style={d("0.1s")}>
        <i className="ring-glow" />
        <i className="ring-arc" />
        <i className="ring-core" />
        <img src="/photo.png" alt="Retrato de Thiago Aguiar" width={471} height={357} fetchPriority="high" />
      </div>

      <div className="hero-copy">
        <span className="pill rise" style={d("0.1s")}>SAP CONSULTANT</span>
        <h1 aria-label={SITE.name}>
          {words.map((w, wi) => (
            <span key={w} className={wi ? "blue" : ""} aria-hidden="true">
              {w.split("").map((c, i) => (<span key={i} className="ch" style={{ "--i": i + wi * 7 } as CSSProperties}>{c}</span>))}
              {wi < words.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </h1>
        <p className="role rise" style={d("0.9s")}>Consultor SAP | Especialista em MM, DRC NF-e e Compras</p>
        <p className="lead rise" style={d("1s")}>Transformando processos fiscais e de suprimentos em operações mais seguras e eficientes através do SAP.</p>
        <div className="cta rise" style={d("1.1s")}>
          <button className="btn primary" onClick={cv.run} disabled={cv.busy}><Ic n="download" /> {cv.busy ? "Gerando CV…" : "Baixar CV"}</button>
          <a className="btn outline" href="#contato" onClick={(e) => { e.preventDefault(); goTo("contato"); }}><Ic n="mail" /> <span className="dsk">Entrar em Contato</span><span className="mob">Entrar em contato</span></a>
        </div>
        <ul className="mini rise" style={d("1.25s")}>
          {HERO_STATS.map((s) => (
            <li key={s.value}>
              <span className="orb"><Ic n={s.icon} /></span>
              <span><strong>{s.value}</strong><small>{s.label}</small></span>
            </li>
          ))}
        </ul>
      </div>

      <div className="facade slide-r" style={d("0.4s")} aria-hidden="true">
        <div className="panel"><span>MM</span><span>DRC</span><span>S/4</span></div>
        <div className="glassgrid">{Array.from({ length: 48 }, (_, i) => (<i key={i} style={{ "--k": (i * 37) % 11 } as CSSProperties} />))}</div>
      </div>
    </section>
  );
}
