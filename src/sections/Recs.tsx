import { useEffect, useRef, useState } from "react";
import { RECS } from "../data";
import { Ic } from "../components/Icons";

const AUTO_MS = 4500; // tempo entre uma recomendação e a próxima

const initials = (n: string) => n.split(" ").filter((w) => /^[A-ZÀ-Ú]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

function Rec({ r, onToggle }: { r: (typeof RECS)[number]; onToggle: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const toggle = () => { setOpen(!open); onToggle(!open); };
  return (
    <article className="glass rec">
      <Ic n="quote" size={26} w={1.5} />
      <p className={open ? "open" : ""}>{r.t}</p>
      <button className="more" onClick={toggle} aria-expanded={open}>{open ? "Mostrar menos" : "Ler mais"}</button>
      <footer>
        <span className="av" aria-hidden="true">{initials(r.n)}</span>
        <span><strong>{r.n}</strong><small>{r.r}</small><small className="rel">{r.rel}</small></span>
      </footer>
    </article>
  );
}

// Carrossel automático: avança sozinho e volta ao início no fim.
// Pausa com mouse em cima, foco do teclado, card aberto ("Ler mais"), aba escondida,
// seção fora da tela e logo após o usuário mexer. Há botão de pausa e respeita "reduzir movimento".
export default function Recs() {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(true);
  const f = useRef({ hover: false, focus: false, open: 0, seen: true, until: 0 });

  const stepOf = () => {
    const a = track.current?.children[0] as HTMLElement | undefined;
    const b = track.current?.children[1] as HTMLElement | undefined;
    return a && b ? b.offsetLeft - a.offsetLeft : 400;
  };

  const move = (dir: number) => {
    const t = track.current; if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    if (dir > 0 && t.scrollLeft >= max - 4) t.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && t.scrollLeft <= 4) t.scrollTo({ left: max, behavior: "smooth" });
    else t.scrollBy({ left: dir * stepOf(), behavior: "smooth" });
  };
  const hold = () => { f.current.until = Date.now() + 8000; }; // dá um tempo depois que o usuário mexe
  const manual = (dir: number) => { hold(); move(dir); };

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const s = f.current;
      if (s.hover || s.focus || s.open > 0 || !s.seen || document.hidden || Date.now() < s.until) return;
      move(1);
    }, AUTO_MS);
    return () => window.clearInterval(id);
  }, [playing]);

  // só anda quando a seção está na tela + barra de progresso
  useEffect(() => {
    const t = track.current; if (!t) return;
    const io = new IntersectionObserver(([e]) => { f.current.seen = e.isIntersecting; }, { threshold: 0.2 });
    io.observe(t);
    let raf = 0;
    const upd = () => { raf = 0; if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, (t.scrollLeft + t.clientWidth) / t.scrollWidth)})`; };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); t.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div className="recs-head">
        <h2 className="plain-h">Recomendações</h2>
        <p>{RECS.length} recomendações recebidas no LinkedIn, de gestores, clientes e colegas de projeto.</p>
        <div className="arrows">
          <button className="btn outline round" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pausar carrossel" : "Retomar carrossel"} aria-pressed={!playing}><Ic n={playing ? "pause" : "play"} /></button>
          <button className="btn outline round" onClick={() => manual(-1)} aria-label="Anterior"><Ic n="left" /></button>
          <button className="btn outline round" onClick={() => manual(1)} aria-label="Próxima"><Ic n="right" /></button>
        </div>
      </div>
      <div className="track" ref={track} tabIndex={0} aria-label="Carrossel de recomendações" aria-roledescription="carrossel"
        onPointerEnter={() => { f.current.hover = true; }} onPointerLeave={() => { f.current.hover = false; }}
        onPointerDown={hold} onWheel={hold} onKeyDown={hold}
        onFocus={(e) => { f.current.focus = e.target.matches(":focus-visible"); }} onBlur={() => { f.current.focus = false; }}>
        {RECS.map((r) => (<Rec key={r.n} r={r} onToggle={(o) => { f.current.open += o ? 1 : -1; }} />))}
      </div>
      <div className="recs-bar" aria-hidden="true"><i ref={bar} /></div>
    </>
  );
}
