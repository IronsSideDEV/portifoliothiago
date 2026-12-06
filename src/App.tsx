import { lazy, useEffect } from "react";
import Hero from "./components/Hero";
import OnView from "./components/OnView";
import Navbar from "./components/Navbar";
import Background from "./components/Background";
import CertStrip from "./components/CertStrip";
import { SapDefs } from "./components/SapLogo";

const BentoTop = lazy(() => import("./components/BentoTop"));
const BentoBottom = lazy(() => import("./components/BentoBottom"));
const Recs = lazy(() => import("./sections/Recs"));
const Projects = lazy(() => import("./sections/Projects"));

export default function App() {
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>(".card, .rec");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--px", `${e.clientX - r.left}px`);
      c.style.setProperty("--py", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", on, { passive: true });
    return () => document.removeEventListener("pointermove", on);
  }, []);

  return (
    <>
    <SapDefs />
    <Background />
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <CertStrip />
        <OnView id="sobre" minHeight={260} Comp={BentoTop} />
        <OnView minHeight={300} Comp={BentoBottom} />
        <OnView id="recomendacoes" minHeight={420} Comp={Recs} />
        <OnView id="projetos" minHeight={500} Comp={Projects} />
      </main>
      <footer className="foot">
        <p><span>Think.</span> <b>Plan.</b> <b>Transform.</b></p>
        <i aria-hidden="true" />
        <p className="tags3">SAP <u>•</u> INOVAÇÃO <u>•</u> RESULTADOS</p>
      </footer>
    </div>
    </>
  );
}
