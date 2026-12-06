import { BADGE_TAGS, BADGES, EDU_SHORT } from "../data";
import { Ic } from "./Icons";
import CertBadge from "./CertBadge";

export default function BentoTop() {
  return (
    <div className="bento top">
      <section className="glass card b-skills" aria-labelledby="t-esp">
        <h2 id="t-esp"><Ic n="cube" size={26} /> Especialidades SAP</h2>
        <ul className="chips">{BADGE_TAGS.map((t) => (<li key={t}>{t}</li>))}</ul>
      </section>
      <section id="certificacoes-cards" className="glass card b-certs" aria-labelledby="t-cert">
        <i className="edge" aria-hidden="true" />
        <h2 id="t-cert"><Ic n="trophy" size={26} /> Certificações</h2>
        <div className="certs">{BADGES.map((b) => (<CertBadge key={b.full} b={b} />))}</div>
      </section>
      <section className="glass card b-edu" aria-labelledby="t-edu">
        <h2 id="t-edu"><Ic n="cap" size={26} /> Formação Acadêmica</h2>
        <ul className="edu">{EDU_SHORT.map((e) => (
          <li key={e.school}><b>{e.title} em {e.detail}</b><span>{e.school}</span><small>{e.period}</small></li>
        ))}</ul>
      </section>
    </div>
  );
}
