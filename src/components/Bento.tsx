import { BADGE_TAGS, BADGES, DIFFS, EDU_SHORT, HOME_JOBS, SITE } from "../data";
import { Ic } from "./Icons";
import CertBadge from "./CertBadge";

export default function Bento() {
  return (
    <div className="bento">
      <section className="glass card b-skills" aria-labelledby="t-esp">
        <h2 id="t-esp"><Ic n="cube" size={26} /> Especialidades SAP</h2>
        <ul className="chips">{BADGE_TAGS.map((t) => (<li key={t}>{t}</li>))}</ul>
      </section>

      <section id="certificacoes" className="glass card b-certs" aria-labelledby="t-cert">
        <h2 id="t-cert"><Ic n="trophy" size={26} /> Certificações</h2>
        <div className="certs">{BADGES.map((b) => (<CertBadge key={b.code} b={b} />))}</div>
      </section>

      <section className="glass card b-edu" aria-labelledby="t-edu">
        <h2 id="t-edu"><Ic n="cap" size={26} /> Formação Acadêmica</h2>
        <ul className="edu">{EDU_SHORT.map((e) => (
          <li key={e.school}><b>{e.title} em {e.detail}</b><span>{e.school}</span><small>{e.period}</small></li>
        ))}</ul>
      </section>

      <section id="experiencia" className="glass card b-exp" aria-labelledby="t-exp">
        <h2 id="t-exp"><Ic n="briefcase" size={26} /> Experiência Profissional</h2>
        <ol className="tl">{HOME_JOBS.map((j) => (
          <li key={j.role + j.org}><b>{j.role} <em>| {j.org}</em></b><small>{j.period}</small></li>
        ))}</ol>
      </section>

      <section className="glass card b-diff" aria-labelledby="t-dif">
        <h2 id="t-dif"><Ic n="star" size={26} /> Diferenciais</h2>
        <ul className="checks">{DIFFS.map((t) => (<li key={t}><Ic n="check" size={20} w={2.2} />{t}</li>))}</ul>
      </section>

      <section id="contato" className="glass card b-cta" aria-labelledby="t-cta">
        <div className="cta-top"><Ic n="rocket" size={52} w={1.4} /><h2 id="t-cta">Vamos construir juntos o próximo desafio?</h2></div>
        <a className="btn primary wide" href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><Ic n="send" /> Entre em Contato</a>
      </section>
    </div>
  );
}
