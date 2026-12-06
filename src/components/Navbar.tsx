import { useEffect, useState, type MouseEvent } from "react";
import { SITE } from "../data";
import { goTo, sectionEl } from "../nav";
import { Ic, LinkedinFill } from "./Icons";
import { SapLogo } from "./SapLogo";

const LINKS = [
  { id: "top", label: "Início" },
  { id: "certificacoes", label: "Certificações" },
  { id: "sobre", label: "Sobre" },
  { id: "experiencia", label: "Experiência" },
  { id: "recomendacoes", label: "Recomendações" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];

export default function Navbar() {
  const [active, setActive] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // destaca o link da seção que está na tela
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      setScrolled(window.scrollY > 12);
      const line = window.innerHeight * 0.35;
      let cur = LINKS[0].id, best = -Infinity;
      for (const l of LINKS) {
        const el = sectionEl(l.id);
        if (!el) continue;
        const t = el.getBoundingClientRect().top;
        if (t <= line && t > best) { best = t; cur = l.id; }
      }
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); setOpen(false); goTo(id); };

  const links = LINKS.map((l) => (
    <a key={l.id} href={`#${l.id}`} className={`nl${active === l.id ? " on" : ""}`} aria-current={active === l.id ? "location" : undefined} onClick={go(l.id)}>
      {l.id === "top" && <Ic n="home" size={18} />}{l.label}
    </a>
  ));

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="nav-bar">
        <a className="brand" href="#top" onClick={go("top")} aria-label={`${SITE.name}, voltar ao início`}>
          <SapLogo className="brand-logo" height={34} />
          <i className="brand-sep" aria-hidden="true" />
          <span className="brand-name">{SITE.name}</span>
        </a>

        <nav className="nav-pill glass" aria-label="Principal">{links}</nav>

        <div className="nav-right">
          <a className="nav-cta" href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Conecte-se no LinkedIn">
            <Ic n="linkedin" size={20} /><LinkedinFill className="li-f" size={22} /><span className="t">Conecte-se</span><Ic n="right" size={16} />
          </a>
          <button className={`burger${open ? " open" : ""}`} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
        </div>
      </div>

      {open && <nav id="menu-mobile" className="menu-m glass" aria-label="Menu móvel">{links}</nav>}
    </header>
  );
}
