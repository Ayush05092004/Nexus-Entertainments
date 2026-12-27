interface StageBlueprintGraphicProps {
  title?: string;
  compact?: boolean;
}

export default function StageBlueprintGraphic({
  title = 'Acoustic Truss Plan',
  compact = false,
}: StageBlueprintGraphicProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#101014] ${
        compact ? 'min-h-[220px]' : 'min-h-[280px]'
      }`}
    >
      {/* Subtle architectural dot matrix */}
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full object-cover"
        role="img"
        aria-label={`${title} technical rigging and lighting diagram`}
      >
        <defs>
          <pattern id="nexusGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="amberWash" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stopColor="rgba(212,168,83,0.22)" />
            <stop offset="55%" stopColor="rgba(212,168,83,0.05)" />
            <stop offset="100%" stopColor="rgba(16,16,20,0)" />
          </radialGradient>
        </defs>

        <rect width="640" height="480" fill="#101014" />
        <rect width="640" height="480" fill="url(#nexusGrid)" />
        <rect width="640" height="480" fill="url(#amberWash)" />

        {/* Acoustic fan contours */}
        <path
          d="M 110 385 A 210 210 0 0 1 530 385"
          fill="none"
          stroke="rgba(212,168,83,0.28)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <path
          d="M 155 385 A 165 165 0 0 1 485 385"
          fill="none"
          stroke="rgba(244,242,237,0.16)"
          strokeWidth="1"
        />
        <path
          d="M 205 385 A 115 115 0 0 1 435 385"
          fill="none"
          stroke="rgba(244,242,237,0.12)"
          strokeWidth="1"
        />

        {/* Light cone beams */}
        <polygon points="180,108 110,360 250,360" fill="rgba(212,168,83,0.05)" />
        <polygon points="320,96 220,360 420,360" fill="rgba(212,168,83,0.09)" />
        <polygon points="460,108 390,360 530,360" fill="rgba(212,168,83,0.05)" />

        {/* Overhead curved truss geometry */}
        <path
          d="M 132 132 Q 320 72 508 132"
          fill="none"
          stroke="#D4A853"
          strokeWidth="2"
        />
        <path
          d="M 142 150 Q 320 92 498 150"
          fill="none"
          stroke="rgba(244,242,237,0.45)"
          strokeWidth="1"
        />

        {/* Truss cross-bracing */}
        {[170, 220, 270, 320, 370, 420, 470].map((x) => {
          const offset = Math.abs(x - 320) * 0.14;
          const yTop = 102 + offset;
          return (
            <g key={x}>
              <line
                x1={x}
                y1={yTop}
                x2={x}
                y2={yTop + 18}
                stroke="rgba(244,242,237,0.35)"
                strokeWidth="1"
              />
              <circle cx={x} cy={yTop + 24} r="3" fill="#D4A853" />
            </g>
          );
        })}

        {/* Ground support towers */}
        <rect
          x="124"
          y="132"
          width="16"
          height="248"
          fill="none"
          stroke="rgba(244,242,237,0.35)"
          strokeWidth="1.2"
        />
        <rect
          x="500"
          y="132"
          width="16"
          height="248"
          fill="none"
          stroke="rgba(244,242,237,0.35)"
          strokeWidth="1.2"
        />

        {/* Circular performance deck */}
        <ellipse
          cx="320"
          cy="355"
          rx="128"
          ry="34"
          fill="rgba(255,255,255,0.025)"
          stroke="#F4F2ED"
          strokeWidth="1.2"
        />
        <ellipse
          cx="320"
          cy="355"
          rx="90"
          ry="22"
          fill="none"
          stroke="rgba(212,168,83,0.45)"
          strokeWidth="1"
        />

        {/* Stage line & dimension ticks */}
        <line
          x1="88"
          y1="408"
          x2="552"
          y2="408"
          stroke="rgba(244,242,237,0.22)"
          strokeWidth="1"
        />
        <line x1="132" y1="402" x2="132" y2="414" stroke="#D4A853" strokeWidth="1.2" />
        <line x1="508" y1="402" x2="508" y2="414" stroke="#D4A853" strokeWidth="1.2" />

        {/* Technical plot annotations */}
        <text
          x="320"
          y="432"
          textAnchor="middle"
          fill="rgba(244,242,237,0.68)"
          fontSize="11"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="1.8"
        >
          24.0M CLEAR SPAN · GROUND SUPPORT
        </text>
        <text
          x="320"
          y="56"
          textAnchor="middle"
          fill="rgba(212,168,83,0.85)"
          fontSize="10"
          fontFamily="DM Sans, sans-serif"
          letterSpacing="2.2"
        >
          ELEVATION SECTION A — A
        </text>
      </svg>
    </div>
  );
}
