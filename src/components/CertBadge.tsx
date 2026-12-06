import { useRef, type PointerEvent } from "react";
import type { Badge } from "../data";
import { Ic } from "./Icons";
import { SapLogo } from "./SapLogo";

// "Folhinha" da certificação: selo SAP, tilt 3D, brilho que segue o mouse e zoom no hover/toque.
// Abre a credencial no Credly.
export default function CertBadge({ b }: { b: Badge }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 22}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 26}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const reset = () => { const el = ref.current; if (el) ["--rx", "--ry"].forEach((k) => el.style.setProperty(k, "0deg")); };

  return (
    <a className={`cert${b.expired ? " expired" : ""}`} href={b.href} target="_blank" rel="noopener noreferrer" tabIndex={0}
       aria-label={`${b.full}. ${b.date}${b.href ? ". Abrir credencial" : ""}`} onPointerMove={move} onPointerLeave={reset} onBlur={reset}>
      <div className="cert-3d" ref={ref}>
        <div className="cert-card">
          {b.full.startsWith("SAP")
            ? <SapLogo className="cert-logo" height={18} />
            : <span className="cert-logo cert-ic"><Ic n="award" size={20} /></span>}
          <b><span className="dsk">{b.code}</span><span className="mob">{b.mcode ?? b.code}</span></b>
          <span className="st">{b.expired ? "Expired" : "Certified"}</span>
          <small><span className="dsk">{b.sub}</span><span className="mob">{b.msub ?? b.sub}</span></small>
          <i className="glare" />
        </div>
      </div>
      <div className="cert-tip" role="tooltip"><strong>{b.full}</strong><span>{b.date}</span>{b.href && <em>Clique para ver a credencial</em>}</div>
    </a>
  );
}
