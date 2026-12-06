import type { CSSProperties } from "react";
import { BADGES, type Badge } from "../data";
import { Ic } from "./Icons";
import { SapLogo } from "./SapLogo";

// Faixa "Certificações em Destaque": única lista de certificações do site.
// Certificações SAP mostram o selo SAP; as demais (Certiprof) mostram um ícone de prêmio.
function Item({ b }: { b: Badge }) {
  const isSap = b.full.startsWith("SAP");
  const inner = (
    <>
      {isSap ? <SapLogo height={22} /> : <Ic n="award" size={22} />}
      <b>{b.code}</b>
      <span>{b.expired ? "Expired" : "Certified"}</span>
      <small>{b.sub}</small>
    </>
  );
  const cls = `si${b.expired ? " expired" : ""}`;
  const title = `${b.full}. ${b.date}`;
  return (
    <li>
      {b.href
        ? <a className={cls} href={b.href} target="_blank" rel="noopener noreferrer" title={title} aria-label={`${title}. Abrir credencial`}>{inner}</a>
        : <div className={cls} title={title}>{inner}</div>}
    </li>
  );
}

export default function CertStrip() {
  return (
    <section id="certificacoes" className="glass strip rise" aria-label="Certificações" style={{ "--d": "1.4s" } as CSSProperties}>
      <div className="strip-h">
        <span className="orb"><Ic n="award" size={26} /></span>
        <strong>Certificações<br />em Destaque</strong>
      </div>
      <ul>{BADGES.map((b) => (<Item key={b.full} b={b} />))}</ul>
    </section>
  );
}
