import { useRef, useState } from "react";
import { RECS } from "../data";
import { Ic } from "../components/Icons";

const initials = (n: string) => n.split(" ").filter((w) => /^[A-ZÀ-Ú]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

function Rec({ r }: { r: (typeof RECS)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="glass rec">
      <Ic n="quote" size={26} w={1.5} />
      <p className={open ? "open" : ""}>{r.t}</p>
      <button className="more" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Mostrar menos" : "Ler mais"}</button>
      <footer>
        <span className="av" aria-hidden="true">{initials(r.n)}</span>
        <span><strong>{r.n}</strong><small>{r.r}</small><small className="rel">{r.rel}</small></span>
      </footer>
    </article>
  );
}

export default function Recs() {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => track.current?.scrollBy({ left: dir * 400, behavior: "smooth" });
  return (
    <>
      <div className="recs-head">
        <h2 className="plain-h">Recomendações</h2>
        <p>{RECS.length} recomendações recebidas no LinkedIn, de gestores, clientes e colegas de projeto.</p>
        <div className="arrows">
          <button className="btn outline round" onClick={() => go(-1)} aria-label="Anterior"><Ic n="left" /></button>
          <button className="btn outline round" onClick={() => go(1)} aria-label="Próxima"><Ic n="right" /></button>
        </div>
      </div>
      <div className="track" ref={track} tabIndex={0} aria-label="Carrossel de recomendações">
        {RECS.map((r) => (<Rec key={r.n} r={r} />))}
      </div>
    </>
  );
}
