import { JOBS } from "../data";
export default function Experience() {
  return (
    <>
      <h2>Experiência</h2>
      <ol className="timeline">
        {JOBS.map((j) => (
          <li key={j.role + j.org + j.period} className="glass card">
            <time>{j.period}</time>
            <h3>{j.role}</h3>
            <p className="org">{j.org} · {j.kind}</p>
            <p>{j.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
