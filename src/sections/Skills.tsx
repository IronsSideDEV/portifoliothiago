import { MODULES, TOOLS } from "../data";
import Hex from "../components/Hex";
export default function Skills() {
  return (
    <>
      <h2>Especialidades</h2>
      <div className="grid3">
        {MODULES.map((m) => (
          <article key={m.code} className="glass card">
            <Hex code={m.code} />
            <h3>{m.name}</h3>
            <p>{m.text}</p>
          </article>
        ))}
      </div>
      <ul className="tags" aria-label="Ferramentas">{TOOLS.map((t) => (<li key={t} className="glass">{t}</li>))}</ul>
    </>
  );
}
