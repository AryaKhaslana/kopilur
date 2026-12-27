interface CoffeePackGraphicProps {
  name: string;
  regionShort: string;
  roastLevel: string;
  accentColor: string;
  className?: string;
}

export function CoffeePackGraphic({
  name,
  regionShort,
  roastLevel,
  accentColor,
  className = "w-40 h-52",
}: CoffeePackGraphicProps) {
  return (
    <svg
      viewBox="0 0 200 260"
      role="img"
      aria-label={`Kemasan kopi ${name}`}
      className={className}
    >
      <defs>
        <linearGradient id={`shade-${name.replace(/\s+/g, "-")}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      {/* Top crimped seal */}
      <rect x="28" y="10" width="144" height="22" rx="4" fill={accentColor} />
      <line x1="36" y1="21" x2="164" y2="21" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
      {/* Pouch body */}
      <path
        d="M28 30 H172 L182 232 Q182 248 164 248 H36 Q18 248 18 232 Z"
        fill={accentColor}
      />
      <path
        d="M28 30 H172 L182 232 Q182 248 164 248 H36 Q18 248 18 232 Z"
        fill={`url(#shade-${name.replace(/\s+/g, "-")})`}
      />
      {/* Degassing valve */}
      <circle cx="100" cy="56" r="6" fill="#1C1917" fillOpacity="0.65" />
      <circle cx="100" cy="56" r="2.2" fill="#F7F3EC" fillOpacity="0.85" />
      {/* Cream label */}
      <rect x="34" y="76" width="132" height="126" rx="10" fill="#F7F3EC" />
      <text
        x="100"
        y="98"
        textAnchor="middle"
        fill="#57534E"
        fontSize="9"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="2"
      >
        KOPILUR // {regionShort.toUpperCase()}
      </text>
      <line x1="50" y1="108" x2="150" y2="108" stroke="#E7E0D6" strokeWidth="1.5" />
      <text
        x="100"
        y="136"
        textAnchor="middle"
        fill="#1C1917"
        fontSize="16"
        fontWeight="700"
        fontFamily="Fraunces, Georgia, serif"
      >
        {name.split(" ")[0]}
      </text>
      <text
        x="100"
        y="156"
        textAnchor="middle"
        fill="#1C1917"
        fontSize="14"
        fontWeight="500"
        fontFamily="Fraunces, Georgia, serif"
      >
        {name.split(" ").slice(1).join(" ") || "Single Origin"}
      </text>
      <rect x="64" y="170" width="72" height="20" rx="10" fill={accentColor} />
      <text
        x="100"
        y="183.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1"
      >
        {roastLevel.toUpperCase()} ROAST
      </text>
      {/* Bottom seal line */}
      <text
        x="100"
        y="228"
        textAnchor="middle"
        fill="#F7F3EC"
        fillOpacity="0.8"
        fontSize="8.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="2"
      >
        KOPI NUSANTARA
      </text>
    </svg>
  );
}
