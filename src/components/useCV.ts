import { useState } from "react";
export function useCV() {
  const [busy, setBusy] = useState(false);
  const run = async () => { setBusy(true); try { (await import("../cv")).downloadCV(); } finally { setTimeout(() => setBusy(false), 800); } };
  return { busy, run };
}
