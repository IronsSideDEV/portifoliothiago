import { useEffect, useState } from "react";

const LINKS = [["sobre", "Sobre"], ["especialidades", "Especialidades"], ["experiencia", "Experiência"], ["projetos", "Projetos"], ["certificacoes", "Formação"], ["contato", "Contato"]];

export default function Nav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    LINKS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav glass">
      <a href="#top" className="brand" aria-label="Início">
        <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3 57 17.500v29L32 61 7 46.500v-29z" fill="#1f6bff" /><path d="M20 22h24M32 22v22" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
        <span>Thiago Aguiar</span>
      </a>
      <nav aria-label="Principal">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
