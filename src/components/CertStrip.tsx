import type { CSSProperties } from "react";
import { BADGES } from "../data";
import { Ic } from "./Icons";
import { SapLogo } from "./SapLogo";

// Faixa "Certificações em Destaque": só as certificações SAP ativas, cada uma com o selo SAP.
const FEATURED = BADGES.filter((b) => b.full.startsWith("SAP") && !b.expired);

export default function CertStrip() {
  return (
    <section id="certificacoes" className="glass strip rise" aria-label="Certificações em destaque" style={{ "--d": "1.4s" } as CSSProperties}>
      <div className="strip-h">
        <span className="orb"><Ic n="award" size={26} /></span>
        <strong>Certificações<br />em Destaque</strong>
      </div>
      <ul>
        {FEATURED.map((b) => (
          <li key={b.full}>
            <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={`${b.full}. Abrir credencial`}>
              <SapLogo height={22} />
              <b>{b.code}</b>
              <span>Certified</span>
              <small>{b.sub}</small>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
