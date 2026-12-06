const PATHS = {
  briefcase: "M3 8h18v11H3zM9 8V5h6v3M3 13h18",
  cube: "M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12 4 7.500",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4",
  cap: "m2 9 10-5 10 5-10 5zM6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500",
  star: "m12 3 2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 17l-5.400 2.800 1.100-6.100L3.200 9.400l6.100-.8z",
  check: "m5 12.500 4.500 4.500L19 7.500",
  chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
  left: "m14 6-6 6 6 6",
  right: "m10 6 6 6-6 6",
  quote: "M9 7H5v6h4v4H5M19 7h-4v6h4v4h-4",
  send: "M21 3 3 10.500l7 2.500 2.500 7zM10 13 21 3",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3.500 3.500 3.500 14.500 0 18M12 3c-3.500 3.500-3.500 14.500 0 18",
  mail: "M3 6h18v12H3zM3 7l9 6.500L21 7",
  net: "M12 4v.01M5 18v.01M19 18v.01M12 7v4.500l-6 5M12 11.500l6 5M6 18h12",
  download: "M12 3v12m0 0-4.500-4.500M12 15l4.500-4.500M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2",
  home: "M3 11.500 12 4l9 7.500M5.500 10v10h4.500v-6h4v6h4.500V10",
  award: "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.500 14 7 21l5-3 5 3-1.500-7M9.500 9l1.800 1.800L15 7.200",
  linkedin: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 10v6M8 7.500v.01M12 16v-6m0 3c0-1.700 1-3 2.700-3S17 11.300 17 13v3",
} as const;

export type IconName = keyof typeof PATHS;

export function Ic({ n, size = 22, w = 1.7 }: { n: IconName; size?: number; w?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[n]} />
    </svg>
  );
}

// LinkedIn preenchido (usado só no celular, como na referência)
export function LinkedinFill({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a8bff" />
      <circle cx="7.6" cy="7.7" r="1.35" fill="#fff" />
      <rect x="6.6" y="10.1" width="2.1" height="7" fill="#fff" />
      <path d="M10.6 10.1h2v1c.4-.7 1.2-1.2 2.3-1.2 2 0 2.9 1.2 2.9 3.4V17h-2.1v-3.3c0-1-.3-1.7-1.2-1.7s-1.7.6-1.7 1.8V17h-2.2z" fill="#fff" />
    </svg>
  );
}
