import { ABOUT, CERTS, EDU, JOBS, MODULES, PROJECTS, SITE, TOOLS } from "./data";

type RGB = [number, number, number];
const NAVY: RGB = [8, 16, 40], BLUE: RGB = [31, 107, 255], INK: RGB = [24, 32, 56], MUTE: RGB = [96, 108, 135];

async function roundPhoto(src: string): Promise<string | null> {
  try {
    const img = new Image(); img.src = src; await img.decode();
    const s = Math.min(img.width, img.height), c = document.createElement("canvas");
    c.width = c.height = 400;
    const g = c.getContext("2d")!;
    g.beginPath(); g.arc(200, 200, 200, 0, Math.PI * 2); g.clip();
    g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 400, 400);
    return c.toDataURL("image/png");
  } catch { return null; }
}

export async function downloadCV() {
  const { jsPDF } = await import("jspdf");
  const d = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, H = 297, SB = 66, MX = SB + 12, MW = W - MX - 12;
  let y = 0;

  const side = () => { d.setFillColor(...NAVY); d.rect(0, 0, SB, H, "F"); d.setFillColor(...BLUE); d.rect(SB, 0, 1.6, H, "F"); };
  const page = () => { d.addPage(); side(); y = 18; };
  const txt = (t: string, x: number, size: number, bold: boolean, color: RGB, w: number, lh = 1.35) => {
    d.setFont("helvetica", bold ? "bold" : "normal"); d.setFontSize(size); d.setTextColor(...color);
    const lines = d.splitTextToSize(t, w) as string[];
    const step = size * 0.3528 * lh;
    for (const l of lines) { if (x >= MX && y > H - 16) page(); d.text(l, x, y); y += step; }
  };
  const head = (t: string) => {
    if (y > H - 30) page();
    y += 3; d.setFillColor(...BLUE); d.rect(MX, y - 4, 1.6, 5.500, "F");
    txt(t, MX + 4, 12, true, NAVY, MW); y += 1.5;
  };

  side();
  const photo = await roundPhoto("/photo.png");
  if (photo) d.addImage(photo, "PNG", 17, 16, 32, 32);

  // Barra lateral
  y = 58;
  txt(SITE.name, 8, 17, true, [255, 255, 255], SB - 14, 1.15); y += 1;
  txt(SITE.role, 8, 10, false, [120, 180, 255], SB - 14); y += 1;
  txt(SITE.location, 8, 8.500, false, [200, 212, 240], SB - 14); y += 5;

  const sideBlock = (title: string, items: string[]) => {
    d.setFillColor(...BLUE); d.rect(8, y - 3.500, 8, 0.8, "F");
    txt(title, 8, 9.500, true, [255, 255, 255], SB - 14); y += 1;
    items.forEach((i) => txt(i, 8, 8, false, [200, 212, 240], SB - 14, 1.3));
    y += 4;
  };
  sideBlock("Especialidades", MODULES.map((m) => m.name));
  sideBlock("Ferramentas", [TOOLS.join(", ")]);
  sideBlock("Certificações", CERTS.map((c) => c.short + " (" + c.date + ")"));
  sideBlock("Idiomas", ["Português (nativo)", "Inglês (básico)"]);
  sideBlock("Contato", [SITE.linkedin.replace("https://www.", "")]);

  // Coluna principal
  y = 20;
  head("Resumo");
  ABOUT.forEach((p) => { txt(p, MX, 9, false, INK, MW, 1.45); y += 1.500; });

  head("Experiência");
  JOBS.forEach((j) => {
    if (y > H - 34) page();
    txt(j.role, MX, 10, true, INK, MW);
    txt(`${j.org} · ${j.kind} · ${j.period}`, MX, 8.500, false, BLUE, MW);
    txt(j.text, MX, 8.800, false, MUTE, MW, 1.4); y += 3;
  });

  head("Projetos");
  PROJECTS.forEach((p) => {
    if (y > H - 34) page();
    txt(`${p.client} - ${p.title}`, MX, 10, true, INK, MW);
    txt(p.text, MX, 8.800, false, MUTE, MW, 1.4); y += 3;
  });

  head("Formação");
  EDU.forEach((e) => { txt(e.name, MX, 10, true, INK, MW); txt(`${e.detail} · ${e.period}`, MX, 8.800, false, MUTE, MW); y += 2.500; });

  d.setProperties({ title: "CV - Thiago Aguiar", author: SITE.name });
  d.save("CV-Thiago-Aguiar.pdf");
}
