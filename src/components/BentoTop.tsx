import { BADGE_TAGS, EDU_SHORT } from "../data";
import { Ic } from "./Icons";

export default function BentoTop() {
  return (
    <div className="bento top">
      <section className="glass card b-skills" aria-labelledby="t-esp">
        <h2 id="t-esp"><Ic n="cube" size={26} /> <span>Especialidades<span className="dsk"> SAP</span></span></h2>
        <ul className="chips">{BADGE_TAGS.map((t) => (<li key={t}>{t}</li>))}</ul>
      </section>
      <section className="glass card b-edu" aria-labelledby="t-edu">
        <h2 id="t-edu"><Ic n="cap" size={26} /> <span>Formação <span className="hl">Acadêmica</span></span></h2>
        <ul className="edu">{EDU_SHORT.map((e) => (
          <li key={e.school}><b>{e.title} em {e.detail}</b><span>{e.school}</span><small>{e.period}</small></li>
        ))}</ul>
      </section>
    </div>
  );
}
