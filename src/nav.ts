// Devolve o elemento da seção. Se ele estiver escondido (ex.: faixa de certificações no mobile),
// usa o gêmeo "<id>-cards".
export function sectionEl(id: string): HTMLElement | null {
  const el = document.getElementById(id);
  if (el && el.getClientRects().length) return el;
  return document.getElementById(`${id}-cards`);
}

// Rolagem até uma seção. Como algumas seções carregam sob demanda (lazy),
// pedimos para carregar tudo, esperamos o elemento existir e corrigimos a posição no fim.
export function goTo(id: string) {
  window.dispatchEvent(new Event("load-sections"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tries = 0;
  const step = () => {
    const el = sectionEl(id);
    if (!el) { if (++tries < 40) window.setTimeout(step, 50); return; }
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (id !== "top") window.setTimeout(() => el.scrollIntoView({ behavior: "auto", block: "start" }), 900);
  };
  step();
}
