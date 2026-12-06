import { DIFFS, HOME_JOBS, PAST, SITE } from "../data";
import { Ic } from "./Icons";

export default function BentoBottom() {
  return (
    <div className="bento bottom">
      <section id="experiencia" className="glass card b-exp" aria-labelledby="t-exp">
        <i className="edge" aria-hidden="true" style={{ animationDuration: "10s", animationDelay: "-3s" }} />
        <h2 id="t-exp"><Ic n="briefcase" size={26} /> <span>Experiência <span className="hl">Profissional</span></span></h2>
        <ol className="tl">{HOME_JOBS.map((j) => (
          <li key={j.role + j.org}><b>{j.role} <em>| {j.org}</em></b><small>{j.period}</small></li>
        ))}</ol>
        <p className="note">{PAST}</p>
      </section>
      <section className="glass card b-diff" aria-labelledby="t-dif">
        <h2 id="t-dif"><Ic n="star" size={26} /> Diferenciais</h2>
        <ul className="checks">{DIFFS.map((t) => (<li key={t}><Ic n="check" size={20} w={2.2} />{t}</li>))}</ul>
      </section>
      <section id="contato" className="glass card b-cta" aria-labelledby="t-cta">
        <i className="edge" aria-hidden="true" style={{ animationDuration: "8s" }} />
        <div className="cta-top"><Ic n="chat" size={46} w={1.4} /><h2 id="t-cta">Vamos construir juntos o próximo desafio?</h2></div>
        <a className="btn primary wide" href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><Ic n="mail" /> Entre em Contato</a>
      </section>
    </div>
  );
}
