import { Suspense, useEffect, useRef, useState, type ComponentType } from "react";

// Lazy loading: o chunk da seção só baixa quando ela chega perto da tela.
// Ao montar, a classe "reveal" dispara as animações de slide-in dos cards.
export default function OnView({ id, minHeight, Comp }: { id?: string; minHeight: number; Comp: ComponentType }) {
  const ref = useRef<HTMLElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setShow(true);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShow(true), io.disconnect()), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const all = () => setShow(true);
    window.addEventListener("load-sections", all);
    return () => window.removeEventListener("load-sections", all);
  }, []);

  return (
    <section id={id} ref={ref} className={`section${show ? " reveal" : ""}`} style={{ minHeight: show ? undefined : minHeight }}>
      {show && (
        <Suspense fallback={<div className="skeleton glass" style={{ minHeight }} aria-busy="true" />}>
          <Comp />
        </Suspense>
      )}
    </section>
  );
}
