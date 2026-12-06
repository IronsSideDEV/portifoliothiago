import type { CSSProperties } from "react";
import { BADGES } from "../data";
import { Ic } from "./Icons";
import CertBadge from "./CertBadge";

// Faixa "Certificações em Destaque": lista única de certificações, com as "folhinhas" e o selo SAP.
export default function CertStrip() {
  return (
    <section id="certificacoes" className="glass strip rise" aria-label="Certificações" style={{ "--d": "1.4s" } as CSSProperties}>
      <div className="strip-h">
        <span className="orb"><Ic n="award" size={26} /></span>
        <strong><span className="dsk">Certificações<br />em Destaque</span><span className="mob">Certificações em <em>destaque</em></span></strong>
      </div>
      <div className="certs">{BADGES.map((b) => (<CertBadge key={b.full} b={b} />))}</div>
    </section>
  );
}
