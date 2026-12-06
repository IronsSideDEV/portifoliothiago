import { PROJECTS } from "../data";
export default function Projects() {
  return (
    <>
      <h2 className="plain-h">Projetos</h2>
      <div className="grid2">
        {PROJECTS.map((p) => (
          <article key={p.client} className="glass card">
            <p className="org">{p.client}</p>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul className="tags small">{p.tags.map((t) => (<li key={t}>{t}</li>))}</ul>
          </article>
        ))}
      </div>
    </>
  );
}
