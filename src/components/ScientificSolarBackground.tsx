interface ScientificSolarBackgroundProps {
  variant?: 'dashboard' | 'subtle';
}

/**
 * Fondo visual científico minimalista inspirado en radiación UVB solar,
 * estructura secosteroide de la vitamina D y geometría endocrina en la
 * paleta SCIENTIFIC SOLAR. No interfiere con la legibilidad ni el contraste.
 */
export function ScientificSolarBackground({
  variant = 'dashboard',
}: ScientificSolarBackgroundProps) {
  const isDashboard = variant === 'dashboard';
  const strokeOpacity = isDashboard ? 0.1 : 0.055;
  const accentOpacity = isDashboard ? 0.22 : 0.12;
  const arcOpacity = isDashboard ? 0.16 : 0.08;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Lavados atmosféricos suaves (UVB solar arriba a la derecha + turquesa/celeste científico abajo a la izquierda) */}
      <div
        className="absolute -top-32 -right-24 w-[34rem] h-[34rem] rounded-full"
        style={{
          background: isDashboard
            ? 'radial-gradient(circle, rgba(244, 185, 66, 0.14) 0%, rgba(54, 197, 216, 0.05) 48%, rgba(241, 246, 248, 0) 74%)'
            : 'radial-gradient(circle, rgba(244, 185, 66, 0.07) 0%, rgba(241, 246, 248, 0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-40 -left-24 w-[32rem] h-[32rem] rounded-full"
        style={{
          background: isDashboard
            ? 'radial-gradient(circle, rgba(0, 175, 160, 0.09) 0%, rgba(54, 197, 216, 0.05) 45%, rgba(241, 246, 248, 0) 72%)'
            : 'radial-gradient(circle, rgba(54, 197, 216, 0.05) 0%, rgba(241, 246, 248, 0) 68%)',
        }}
      />

      {/* Composición vectorial científica: radiación UVB, curva endocrina y anillo secosteroide */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="solarRayGradient" x1="1440" y1="0" x2="860" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4B942" stopOpacity={arcOpacity} />
            <stop offset="55%" stopColor="#36C5D8" stopOpacity={arcOpacity * 0.65} />
            <stop offset="100%" stopColor="#00AFA0" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="endocrineAxisGradient" x1="120" y1="780" x2="1320" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00AFA0" stopOpacity="0" />
            <stop offset="35%" stopColor="#36C5D8" stopOpacity={arcOpacity} />
            <stop offset="75%" stopColor="#00AFA0" stopOpacity={arcOpacity * 0.85} />
            <stop offset="100%" stopColor="#F4B942" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Arcos de radiación UVB solar (cuadrante superior derecho) */}
        <g>
          <circle
            cx="1320"
            cy="90"
            r="170"
            stroke="#F4B942"
            strokeOpacity={arcOpacity}
            strokeWidth="1.2"
          />
          <circle
            cx="1320"
            cy="90"
            r="260"
            stroke="url(#solarRayGradient)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle
            cx="1320"
            cy="90"
            r="360"
            stroke="#36C5D8"
            strokeOpacity={strokeOpacity * 0.9}
            strokeWidth="1"
          />
          <circle
            cx="1320"
            cy="90"
            r="470"
            stroke="#102A43"
            strokeOpacity={strokeOpacity * 0.55}
            strokeWidth="1"
            strokeDasharray="3 10"
          />
        </g>

        {/* Curvas sutiles de eje endocrino / fisiológico */}
        <path
          d="M -60 760 C 260 640, 480 420, 820 430 C 1090 438, 1260 280, 1500 120"
          stroke="url(#endocrineAxisGradient)"
          strokeWidth="1.4"
        />
        <path
          d="M -40 815 C 310 705, 540 485, 875 492 C 1130 498, 1295 345, 1500 185"
          stroke="#102A43"
          strokeOpacity={strokeOpacity * 0.55}
          strokeWidth="1"
          strokeDasharray="4 8"
        />

        {/* Estructura esquemática secosteroide de la vitamina D (anillo A, trieno conjugado B-abierto, anillos C-D y cadena lateral) */}
        <g
          transform="translate(940, 415) rotate(-14)"
          stroke="#102A43"
          strokeOpacity={strokeOpacity}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Anillo A (ciclohexano) */}
          <polygon points="0,95 44,70 88,95 88,145 44,170 0,145" />
          {/* Grupo hidroxilo C3-OH */}
          <line x1="0" y1="145" x2="-30" y2="162" />
          <circle
            cx="-35"
            cy="165"
            r="4.5"
            fill="#00AFA0"
            fillOpacity={accentOpacity}
            stroke="#00AFA0"
            strokeOpacity={accentOpacity * 1.4}
          />
          {/* Doble enlace exocíclico C10=C19 */}
          <line x1="88" y1="95" x2="112" y2="62" />
          <line x1="94" y1="99" x2="118" y2="66" stroke="#36C5D8" strokeOpacity={accentOpacity} />

          {/* Sistema trieno conjugado (puente B-abierto) */}
          <polyline points="88,145 138,162 184,126 232,142" />
          <line x1="138" y1="154" x2="178" y2="122" stroke="#00AFA0" strokeOpacity={accentOpacity} />

          {/* Anillo C (6 miembros) */}
          <polygon points="232,92 276,67 320,92 320,142 276,167 232,142" />

          {/* Anillo D (5 miembros fusionado) */}
          <polygon points="320,92 368,78 398,117 368,156 320,142" />

          {/* Cadena lateral C17 hasta C25-OH */}
          <polyline points="368,78 408,48 454,66 494,38 534,54" />
          <line x1="494" y1="38" x2="494" y2="6" />
          <line x1="534" y1="54" x2="564" y2="34" />

          {/* Nodos de activación metabólica (25-OH y núcleo VDR) */}
          <circle
            cx="232"
            cy="142"
            r="4"
            fill="#36C5D8"
            fillOpacity={accentOpacity}
            stroke="none"
          />
          <circle
            cx="494"
            cy="38"
            r="5"
            fill="#F4B942"
            fillOpacity={accentOpacity * 1.15}
            stroke="#F4B942"
            strokeOpacity={accentOpacity * 1.6}
          />
        </g>

        {/* Geometría molecular secundaria sutil en cuadrante inferior izquierdo */}
        <g
          transform="translate(76, 610) rotate(12)"
          stroke="#102A43"
          strokeOpacity={strokeOpacity * 0.7}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="0,42 36,21 72,42 72,84 36,105 0,84" />
          <polygon points="72,42 108,21 144,42 144,84 108,105 72,84" />
          <line x1="144" y1="42" x2="178" y2="24" />
          <circle
            cx="36"
            cy="21"
            r="3.5"
            fill="#36C5D8"
            fillOpacity={accentOpacity * 0.9}
            stroke="none"
          />
          <circle
            cx="178"
            cy="24"
            r="3.5"
            fill="#00AFA0"
            fillOpacity={accentOpacity * 0.9}
            stroke="none"
          />
        </g>
      </svg>
    </div>
  );
}
