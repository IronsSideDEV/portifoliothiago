import { useState } from "react";
import { SITE } from "../data";
import { IconDownload, IconLinkedIn } from "../components/Icons";
export default function Contact() {
  const [busy, setBusy] = useState(false);
  const getCV = async () => { setBusy(true); try { (await import("../cv")).downloadCV(); } finally { setTimeout(() => setBusy(false), 800); } };
  return (
    <div className="glass card contact">
      <h2 id="contato-t">Vamos conversar sobre o seu projeto SAP?</h2>
      <p>Compras, DRC NF-e ou Reforma Tributária: o contato mais rápido é pelo LinkedIn.</p>
      <div className="cta">
        <a className="btn primary" href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><IconLinkedIn /> Chamar no LinkedIn</a>
        <button className="btn glass" onClick={getCV} disabled={busy}><IconDownload /> Baixar CV</button>
      </div>
    </div>
  );
}
