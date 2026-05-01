// Animated Fox Character SVG Component
export default function FoxCharacter({ expression = "normal", size = 120 }: { expression?: string; size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative select-none"
    >
      <svg
        viewBox="0 0 200 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-lg"
        style={{ animation: "foxBob 2.5s ease-in-out infinite" }}
      >
        {/* Body */}
        <ellipse cx="100" cy="170" rx="45" ry="35" fill="#E8650A" />
        {/* White chest */}
        <ellipse cx="100" cy="175" rx="25" ry="22" fill="#FFF5E6" />

        {/* Suit jacket */}
        <path d="M62 155 L80 145 L100 150 L120 145 L138 155 L130 200 L70 200 Z" fill="#1A1A2E" />
        {/* White shirt */}
        <path d="M87 148 L100 152 L113 148 L110 200 L90 200 Z" fill="#F5F5F5" />
        {/* Tie */}
        <path d="M97 150 L103 150 L105 175 L100 185 L95 175 Z" fill="#FF6B00" />
        {/* Jacket lapels */}
        <path d="M80 145 L95 155 L88 200 L70 200 Z" fill="#1A1A2E" />
        <path d="M120 145 L105 155 L112 200 L130 200 Z" fill="#1A1A2E" />

        {/* Tail */}
        <path d="M138 155 Q175 170 170 200 Q155 215 140 195 Q145 180 130 170 Z" fill="#E8650A" />
        <path d="M165 195 Q158 205 148 200 Q155 192 152 185 Z" fill="#FFF5E6" />

        {/* Head */}
        <ellipse cx="100" cy="95" rx="48" ry="44" fill="#E8650A" />

        {/* Ears */}
        <polygon points="60,60 48,20 80,50" fill="#E8650A" />
        <polygon points="65,58 55,28 78,52" fill="#E8650A" opacity="0.8" />
        <polygon points="62,56 54,32 74,50" fill="#FFB347" />

        <polygon points="140,60 152,20 120,50" fill="#E8650A" />
        <polygon points="135,58 145,28 122,52" fill="#E8650A" opacity="0.8" />
        <polygon points="138,56 146,32 126,50" fill="#FFB347" />

        {/* Inner ear */}
        <polygon points="65,54 59,35 76,48" fill="#FF8C69" />
        <polygon points="135,54 141,35 124,48" fill="#FF8C69" />

        {/* White face area */}
        <ellipse cx="100" cy="105" rx="30" ry="28" fill="#FFF5E6" />

        {/* Eyes based on expression */}
        {expression === "shocked" ? (
          <>
            <circle cx="86" cy="90" r="10" fill="white" />
            <circle cx="114" cy="90" r="10" fill="white" />
            <circle cx="87" cy="91" r="6" fill="#1A1A2E" />
            <circle cx="115" cy="91" r="6" fill="#1A1A2E" />
            <circle cx="89" cy="89" r="2" fill="white" />
            <circle cx="117" cy="89" r="2" fill="white" />
          </>
        ) : expression === "wink" ? (
          <>
            <ellipse cx="86" cy="91" rx="8" ry="7" fill="white" />
            <ellipse cx="86" cy="92" rx="5" ry="4.5" fill="#1A1A2E" />
            <circle cx="88" cy="90" r="1.5" fill="white" />
            {/* Wink right eye */}
            <path d="M107 88 Q114 84 121 88" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : expression === "confident" ? (
          <>
            <ellipse cx="86" cy="91" rx="8" ry="7.5" fill="white" />
            <ellipse cx="86" cy="92" rx="5" ry="5" fill="#1A1A2E" />
            <circle cx="88" cy="90" r="1.5" fill="white" />
            <ellipse cx="114" cy="91" rx="8" ry="7.5" fill="white" />
            <ellipse cx="114" cy="92" rx="5" ry="5" fill="#1A1A2E" />
            <circle cx="116" cy="90" r="1.5" fill="white" />
            {/* Eyebrows cocked up */}
            <path d="M80 82 Q86 78 92 82" stroke="#CC4400" strokeWidth="2" strokeLinecap="round" />
            <path d="M108 82 Q114 78 120 82" stroke="#CC4400" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="86" cy="91" rx="8" ry="7.5" fill="white" />
            <ellipse cx="86" cy="92" rx="5" ry="5" fill="#1A1A2E" />
            <circle cx="88" cy="90" r="1.5" fill="white" />
            <ellipse cx="114" cy="91" rx="8" ry="7.5" fill="white" />
            <ellipse cx="114" cy="92" rx="5" ry="5" fill="#1A1A2E" />
            <circle cx="116" cy="90" r="1.5" fill="white" />
          </>
        )}

        {/* Nose */}
        <ellipse cx="100" cy="108" rx="6" ry="4.5" fill="#CC4400" />
        {/* Nostrils */}
        <circle cx="97" cy="109" r="1.5" fill="#993300" />
        <circle cx="103" cy="109" r="1.5" fill="#993300" />

        {/* Mouth */}
        {expression === "shocked" ? (
          <ellipse cx="100" cy="118" rx="9" ry="8" fill="#1A1A2E" />
        ) : (
          <path d="M92 116 Q100 123 108 116" stroke="#1A1A2E" strokeWidth="2" strokeLinecap="round" fill="none" />
        )}

        {/* Cheek fluff */}
        <ellipse cx="72" cy="105" rx="12" ry="8" fill="#FFB347" opacity="0.6" />
        <ellipse cx="128" cy="105" rx="12" ry="8" fill="#FFB347" opacity="0.6" />

        {/* Hands/Paws with chart */}
        <ellipse cx="62" cy="168" rx="14" ry="10" fill="#E8650A" />
        <ellipse cx="138" cy="168" rx="14" ry="10" fill="#E8650A" />

        {/* Holding a small chart */}
        <rect x="75" y="155" width="50" height="35" rx="4" fill="#F0F4FF" stroke="#3B82F6" strokeWidth="1.5" />
        <polyline points="82,178 90,168 98,172 106,162 114,165" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="82" y1="181" x2="118" y2="181" stroke="#94A3B8" strokeWidth="1" />
        <line x1="82" y1="160" x2="82" y2="181" stroke="#94A3B8" strokeWidth="1" />

        {/* $ badge on chest */}
        <circle cx="100" cy="160" r="10" fill="#FF6B00" stroke="white" strokeWidth="1.5" />
        <text x="100" y="164" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Arial">$</text>
      </svg>

      <style>{`
        @keyframes foxBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
