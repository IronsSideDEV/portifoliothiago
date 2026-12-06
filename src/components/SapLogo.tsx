// Selo SAP em SVG. O degradê fica em <SapDefs /> (renderizado uma vez no App),
// assim o logo continua colorido mesmo dentro de menus que ficam escondidos.
export function SapDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sap-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#00b8f1" />
          <stop offset="1" stopColor="#0a6ed1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SapLogo({ className, height = 24 }: { className?: string; height?: number }) {
  return (
    <svg className={className} height={height} width={height * 2} viewBox="0 0 100 50" role="img" aria-label="SAP">
      <polygon points="0,0 100,0 58,50 0,50" fill="url(#sap-grad)" />
      <text x="7" y="34" fill="#fff" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="30" textLength="56" lengthAdjust="spacingAndGlyphs">SAP</text>
    </svg>
  );
}
