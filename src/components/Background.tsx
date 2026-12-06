import { useEffect, useRef, type CSSProperties } from "react";

// Fundo animado: feixes de luz em leque (canto superior direito e inferior esquerdo),
// rastros de luz cruzando a tela, grade em perspectiva e um holofote que segue o mouse.
// Tudo usa só transform/opacity, então é leve. Respeita "reduzir movimento".
const RAYS_R = [
  { a: 20, w: 130, o: .16, t: 14, dl: -3 }, { a: 28, w: 10, o: .55, t: 9, dl: -6 }, { a: 36, w: 64, o: .28, t: 12, dl: -1 },
  { a: 44, w: 4, o: .75, t: 8, dl: -4 }, { a: 50, w: 150, o: .14, t: 16, dl: -9 }, { a: 57, w: 14, o: .5, t: 10, dl: -2 },
  { a: 65, w: 84, o: .22, t: 13, dl: -7 }, { a: 73, w: 6, o: .45, t: 11, dl: -5 },
];
const RAYS_L = [
  { a: 24, w: 110, o: .13, t: 15, dl: -4 }, { a: 38, w: 8, o: .5, t: 10, dl: -8 },
  { a: 52, w: 56, o: .2, t: 13, dl: -2 }, { a: 66, w: 5, o: .55, t: 9, dl: -6 },
];
const TRAILS = Array.from({ length: 12 }, (_, i) => ({
  x: (i * 83 + 11) % 100, h: 90 + ((i * 47) % 130), t: 6 + ((i * 5) % 7), dl: -((i * 3) % 11),
}));

const rs = (r: { a: number; w: number; o: number; t: number; dl: number }) =>
  ({ "--a": `${r.a}deg`, "--w": `${r.w}px`, "--o": r.o, "--t": `${r.t}s`, "--dl": `${r.dl}s` }) as CSSProperties;

export default function Background() {
  const ref = useRef<HTMLDivElement>(null);

  // holofote que acompanha o mouse com suavização
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty("--mx", `${x}px`); el.style.setProperty("--my", `${y}px`);
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="fx" ref={ref} aria-hidden="true">
      <i className="fx-orb o1" /><i className="fx-orb o2" /><i className="fx-orb o3" />
      <div className="fx-grid" />
      <div className="fx-rays r">{RAYS_R.map((r, i) => (<i key={i} style={rs(r)} />))}</div>
      <div className="fx-rays l">{RAYS_L.map((r, i) => (<i key={i} style={rs(r)} />))}</div>
      <div className="fx-trails">{TRAILS.map((t, i) => (
        <b key={i} style={{ "--x": `${t.x}%`, "--h": `${t.h}px`, "--t": `${t.t}s`, "--dl": `${t.dl}s` } as CSSProperties} />
      ))}</div>
      <i className="fx-spot" />
      <i className="fx-vig" />
    </div>
  );
}
