import { CERTS, EDU } from "../data";
import { IconBadge, IconCap } from "../components/Icons";
export default function Credentials() {
  return (
    <>
      <h2>Certificações e formação</h2>
      <div className="grid2">
        <div className="glass card">
          <h3 className="ico"><IconBadge /> Certificações SAP</h3>
          <ul className="plain">{CERTS.map((c) => (<li key={c.name}><span>{c.name}</span><time>{c.date}</time></li>))}</ul>
        </div>
        <div className="glass card">
          <h3 className="ico"><IconCap /> Formação</h3>
          <ul className="plain">{EDU.map((e) => (<li key={e.name}><span><b>{e.name}</b><br />{e.detail}</span><time>{e.period}</time></li>))}</ul>
        </div>
      </div>
    </>
  );
}
