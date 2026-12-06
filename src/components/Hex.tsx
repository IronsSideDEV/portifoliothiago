// Selo hexagonal próprio para os módulos SAP (não usa o logotipo da SAP).
export default function Hex({ code, size = 56 }: { code: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="hex">
      <defs>
        <linearGradient id={`hx-${code}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5fb0ff" />
          <stop offset="1" stopColor="#1f4fff" />
        </linearGradient>
      </defs>
      <path d="M32 3 57 17.500v29L32 61 7 46.500v-29z" fill={`url(#hx-${code})`} opacity=".92" />
      <path d="M32 3 57 17.500v29L32 61 7 46.500v-29z" fill="none" stroke="#fff" strokeOpacity=".5" />
      <path d="M12 21 32 9l20 12" fill="none" stroke="#fff" strokeOpacity=".55" strokeLinecap="round" />
      <text x="32" y="38" textAnchor="middle" fontFamily="Sora, sans-serif" fontWeight="700" fontSize={code.length > 2 ? 17 : 21} fill="#fff">{code}</text>
    </svg>
  );
}
