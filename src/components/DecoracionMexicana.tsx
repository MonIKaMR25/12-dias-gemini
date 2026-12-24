export function PinataSVG({
  className = "h-16 w-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cuerda */}
      <line
        x1="60"
        y1="0"
        x2="60"
        y2="22"
        stroke="#f5d58c"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Pico superior (rosa mexicano) */}
      <polygon points="60,12 48,40 72,40" fill="#c2185b" />
      <polygon points="60,12 53,28 67,28" fill="#f06292" />
      <path d="M55 18 L52 10 M60 14 L60 6 M65 18 L68 10" stroke="#ffd54f" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico superior izquierdo (turquesa) */}
      <polygon points="18,32 45,42 36,64" fill="#0e6f78" />
      <polygon points="18,32 34,38 28,51" fill="#4dd0e1" />
      <path d="M21 35 L12 28 M19 40 L9 36" stroke="#f48fb1" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico superior derecho (oro) */}
      <polygon points="102,32 75,42 84,64" fill="#d99a26" />
      <polygon points="102,32 86,38 92,51" fill="#ffe082" />
      <path d="M99 35 L108 28 M101 40 L111 36" stroke="#ef5350" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico izquierdo medio (rojo nochebuena) */}
      <polygon points="12,78 40,62 42,88" fill="#b71c2b" />
      <polygon points="12,78 27,70 28,83" fill="#ef5350" />
      <path d="M14 78 L5 80 M17 83 L8 88" stroke="#ffd54f" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico derecho medio (verde esmeralda) */}
      <polygon points="108,78 80,62 78,88" fill="#14533c" />
      <polygon points="108,78 93,70 92,83" fill="#4db6ac" />
      <path d="M106 78 L115 80 M103 83 L112 88" stroke="#f48fb1" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico inferior izquierdo (dorado) */}
      <polygon points="34,114 42,84 62,92" fill="#d99a26" />
      <path d="M35 112 L28 128 M40 110 L35 130 M44 108 L42 126" stroke="#c2185b" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M32 110 L22 122" stroke="#26a69a" strokeWidth="2.2" strokeLinecap="round" />

      {/* Pico inferior derecho (rosa mexicano) */}
      <polygon points="86,114 78,84 58,92" fill="#c2185b" />
      <path d="M85 112 L92 128 M80 110 L85 130 M76 108 L78 126" stroke="#ffd54f" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M88 110 L98 122" stroke="#ef5350" strokeWidth="2.2" strokeLinecap="round" />

      {/* Cuerpo central con franjas de papel china */}
      <circle cx="60" cy="66" r="28" fill="#fff8eb" stroke="#b71c2b" strokeWidth="2" />
      <path d="M34 56 Q60 48 86 56" stroke="#c2185b" strokeWidth="6" strokeLinecap="round" />
      <path d="M32 66 Q60 58 88 66" stroke="#d99a26" strokeWidth="6" strokeLinecap="round" />
      <path d="M34 76 Q60 68 86 76" stroke="#0e6f78" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 85 Q60 79 80 85" stroke="#14533c" strokeWidth="5" strokeLinecap="round" />

      {/* Estrella dorada en el centro */}
      <polygon
        points="60,55 63,62 71,62 65,67 67,75 60,70 53,75 55,67 49,62 57,62"
        fill="#fff3cd"
        stroke="#b84d2a"
        strokeWidth="1.2"
      />
    </svg>
  );
}

const COLORES_PAPEL = [
  "#c2185b", // rosa mexicano
  "#14533c", // verde pino
  "#d99a26", // oro cempasúchil
  "#0e6f78", // turquesa talavera
  "#b71c2b", // rojo nochebuena
];

export function PapelPicadoBanner() {
  const banderines = Array.from({ length: 14 }, (_, i) => COLORES_PAPEL[i % COLORES_PAPEL.length]);

  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden bg-[#0a1f18]/85 px-1 pb-2 pt-1">
      <div className="absolute inset-x-0 top-1 h-0.5 bg-amber-300/60" />
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-1">
        {banderines.map((color, idx) => (
          <svg
            key={idx}
            viewBox="0 0 60 36"
            className="h-6 w-full max-w-[68px] drop-shadow-sm sm:h-7"
            fill="none"
          >
            <path
              d="M2 0 H58 V24 L49 32 L40 24 L30 34 L20 24 L11 32 L2 24 Z"
              fill={color}
            />
            <circle cx="30" cy="13" r="4.2" fill="#fff8eb" fillOpacity="0.9" />
            <circle cx="14" cy="10" r="2.2" fill="#fff8eb" fillOpacity="0.85" />
            <circle cx="46" cy="10" r="2.2" fill="#fff8eb" fillOpacity="0.85" />
            <path d="M26 20 L30 16 L34 20 L30 24 Z" fill="#fff8eb" fillOpacity="0.85" />
          </svg>
        ))}
      </div>
    </div>
  );
}

export function EsquinaTalavera({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`h-6 w-6 ${className}`}
      aria-hidden="true"
    >
      <path d="M2 2 H20 L14 8 H8 V14 L2 20 Z" fill="#c2185b" fillOpacity="0.85" />
      <path d="M6 6 H14 L10 10 Z" fill="#d99a26" />
      <circle cx="6.5" cy="6.5" r="2" fill="#0e6f78" />
    </svg>
  );
}

export function EscenaNinosPinataSVG() {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-[#d99a26]/55 bg-gradient-to-b from-[#0e3f35] via-[#135345] to-[#1e3a4c] shadow-inner">
      <svg
        viewBox="0 0 380 128"
        className="block h-28 w-full sm:h-32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animación de niños mexicanos pegándole a una piñata navideña de siete picos"
      >
        {/* Estrellas cálidas de fondo */}
        <circle cx="28" cy="36" r="1.8" fill="#ffe082" opacity="0.85" />
        <circle cx="68" cy="24" r="1.4" fill="#fff8eb" opacity="0.8" />
        <circle cx="140" cy="28" r="1.6" fill="#ffe082" opacity="0.9" />
        <circle cx="242" cy="24" r="1.8" fill="#f8bbd0" opacity="0.85" />
        <circle cx="316" cy="34" r="1.5" fill="#ffe082" opacity="0.85" />
        <circle cx="354" cy="26" r="1.8" fill="#fff8eb" opacity="0.8" />

        {/* Cuerda y mini papel picado */}
        <path d="M0 10 Q190 22 380 10" stroke="#ffd54f" strokeWidth="1.5" />
        <polygon points="18,12 42,13 30,27" fill="#c2185b" />
        <polygon points="56,14 80,15 68,29" fill="#d99a26" />
        <polygon points="94,16 118,17 106,30" fill="#0e6f78" />
        <polygon points="262,17 286,16 274,30" fill="#b71c2b" />
        <polygon points="300,15 324,14 312,29" fill="#c2185b" />
        <polygon points="338,13 362,12 350,27" fill="#d99a26" />

        {/* Suelo festivo de patio mexicano */}
        <path
          d="M0 108 Q95 103 190 108 T380 108 V128 H0 Z"
          fill="#2d1d17"
        />
        <path
          d="M0 112 H380"
          stroke="#d99a26"
          strokeWidth="2"
          strokeDasharray="8 6"
          opacity="0.65"
        />

        {/* Maceta con nochebuena izquierda */}
        <polygon points="22,102 36,102 33,115 25,115" fill="#b84d2a" />
        <circle cx="29" cy="96" r="6" fill="#c62828" />
        <circle cx="23" cy="99" r="4" fill="#14533c" />
        <circle cx="35" cy="99" r="4" fill="#14533c" />
        <circle cx="29" cy="96" r="2" fill="#ffd54f" />

        {/* Maceta con nochebuena derecha */}
        <polygon points="344,102 358,102 355,115 347,115" fill="#b84d2a" />
        <circle cx="351" cy="96" r="6" fill="#c62828" />
        <circle cx="345" cy="99" r="4" fill="#14533c" />
        <circle cx="357" cy="99" r="4" fill="#14533c" />
        <circle cx="351" cy="96" r="2" fill="#ffd54f" />

        {/* Confeti y dulces saliendo al golpear */}
        <g className="confetti-burst">
          <circle cx="152" cy="54" r="3" fill="#ffd54f" />
          <rect x="220" y="48" width="5" height="5" rx="1" fill="#f06292" transform="rotate(20 220 48)" />
          <circle cx="232" cy="70" r="2.8" fill="#4dd0e1" />
          <rect x="148" y="76" width="5" height="4" rx="1" fill="#ffb74d" transform="rotate(-15 148 76)" />
          <polygon points="190,88 193,93 198,93 194,96 196,101 190,98 184,101 186,96 182,93 187,93" fill="#ffe082" />
          <circle cx="174" cy="94" r="2.6" fill="#c2185b" />
          <circle cx="208" cy="94" r="2.6" fill="#26c6da" />
          <circle cx="164" cy="40" r="2.4" fill="#ef5350" />
          <circle cx="216" cy="36" r="2.4" fill="#ffd54f" />
        </g>

        {/* Piñata de 7 picos en el centro (reacciona al golpe) */}
        <g className="pinata-hit">
          <line x1="190" y1="0" x2="190" y2="28" stroke="#ffe082" strokeWidth="2.2" />
          {/* Picos */}
          <polygon points="190,16 182,36 198,36" fill="#c2185b" />
          <polygon points="160,34 180,40 175,56" fill="#0e6f78" />
          <polygon points="220,34 200,40 205,56" fill="#d99a26" />
          <polygon points="154,64 176,55 178,72" fill="#b71c2b" />
          <polygon points="226,64 204,55 202,72" fill="#14533c" />
          <polygon points="170,86 177,66 191,72" fill="#d99a26" />
          <polygon points="210,86 203,66 189,72" fill="#c2185b" />
          {/* Flecos */}
          <path d="M170 86 L166 96 M174 85 L173 95 M206 85 L207 95 M210 86 L214 96" stroke="#ffe082" strokeWidth="1.8" strokeLinecap="round" />
          {/* Cuerpo */}
          <circle cx="190" cy="54" r="19" fill="#fff8eb" stroke="#b71c2b" strokeWidth="1.6" />
          <path d="M173 48 Q190 42 207 48" stroke="#c2185b" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M172 55 Q190 49 208 55" stroke="#d99a26" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M174 62 Q190 56 206 62" stroke="#0e6f78" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="190,46 192.5,52 199,52 194,56 196,62 190,58.5 184,62 186,56 181,52 187.5,52" fill="#fff3cd" />
        </g>

        {/* Niña a la izquierda pegándole a la piñata con palo colorido */}
        <g transform="translate(88, 48)">
          {/* Piernas */}
          <rect x="16" y="48" width="6" height="16" rx="3" fill="#5d4037" />
          <rect x="26" y="48" width="6" height="16" rx="3" fill="#5d4037" />
          {/* Zapatos */}
          <ellipse cx="19" cy="64" rx="5" ry="2.8" fill="#14533c" />
          <ellipse cx="29" cy="64" rx="5" ry="2.8" fill="#14533c" />
          {/* Vestido festivo rosa mexicano con franja dorada */}
          <polygon points="24,24 10,50 38,50" fill="#c2185b" />
          <line x1="12" y1="45" x2="36" y2="45" stroke="#ffd54f" strokeWidth="3" />
          <line x1="14" y1="40" x2="34" y2="40" stroke="#0e6f78" strokeWidth="2.5" />
          {/* Cabeza y coleta */}
          <circle cx="11" cy="14" r="6" fill="#2c1914" />
          <circle cx="14" cy="11" r="2.8" fill="#d99a26" />
          <circle cx="24" cy="14" r="10.5" fill="#e0a97d" />
          <path d="M14 12 Q24 2 34 11 Q26 7 14 12 Z" fill="#2c1914" />
          {/* Ojo y sonrisa */}
          <circle cx="28" cy="13.5" r="1.4" fill="#2c1914" />
          <path d="M26 18 Q29 20.5 31.5 18" stroke="#7d151b" strokeWidth="1.4" strokeLinecap="round" />
          {/* Brazo y palo animado */}
          <g className="stick-swing">
            <line x1="28" y1="30" x2="48" y2="24" stroke="#e0a97d" strokeWidth="5.2" strokeLinecap="round" />
            <line x1="46" y1="25" x2="90" y2="4" stroke="#fff8eb" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="46" y1="25" x2="90" y2="4" stroke="#b71c2b" strokeWidth="4.2" strokeDasharray="6 6" strokeLinecap="round" />
          </g>
        </g>

        {/* Niño a la derecha echando porras y celebrando */}
        <g className="kid-cheer" transform="translate(248, 48)">
          {/* Piernas */}
          <rect x="16" y="48" width="6" height="16" rx="3" fill="#0e6f78" />
          <rect x="26" y="48" width="6" height="16" rx="3" fill="#0e6f78" />
          {/* Zapatos */}
          <ellipse cx="19" cy="64" rx="5" ry="2.8" fill="#b71c2b" />
          <ellipse cx="29" cy="64" rx="5" ry="2.8" fill="#b71c2b" />
          {/* Suéter/sarape mexicano */}
          <rect x="13" y="25" width="22" height="25" rx="6" fill="#14533c" />
          <line x1="14" y1="34" x2="34" y2="34" stroke="#d99a26" strokeWidth="3.5" />
          <line x1="14" y1="40" x2="34" y2="40" stroke="#c2185b" strokeWidth="3" />
          {/* Brazos arriba celebrando */}
          <line x1="15" y1="28" x2="4" y2="14" stroke="#e0a97d" strokeWidth="5" strokeLinecap="round" />
          <line x1="33" y1="28" x2="44" y2="14" stroke="#e0a97d" strokeWidth="5" strokeLinecap="round" />
          {/* Cabeza y gorro navideño */}
          <circle cx="24" cy="14" r="10.5" fill="#e0a97d" />
          <path d="M14 11 Q24 -1 34 11 Z" fill="#b71c2b" />
          <rect x="13" y="9" width="22" height="4" rx="2" fill="#fff8eb" />
          <circle cx="33" cy="3" r="3" fill="#fff8eb" />
          {/* Ojos y sonrisa */}
          <circle cx="20.5" cy="15" r="1.4" fill="#2c1914" />
          <circle cx="27.5" cy="15" r="1.4" fill="#2c1914" />
          <path d="M20.5 19 Q24 22 27.5 19" stroke="#7d151b" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Etiqueta festiva discreta */}
        <text
          x="190"
          y="122"
          textAnchor="middle"
          fill="#ffe082"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          ¡DALE, DALE, DALE, NO PIERDAS EL TINO!
        </text>
      </svg>
    </div>
  );
}

export function EscenaNinosPosadaSVG() {
  return (
    <div className="relative overflow-hidden rounded-xl border-2 border-[#c2185b]/35 bg-gradient-to-b from-[#172840] via-[#263452] to-[#3c2435] shadow-inner">
      <svg
        viewBox="0 0 360 112"
        className="block h-24 w-full sm:h-28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animación de niños mexicanos con velitas encendidas pidiendo posada frente a una puerta colonial"
      >
        {/* Estrellas y luna creciente */}
        <circle cx="30" cy="20" r="1.5" fill="#ffe082" opacity="0.9" />
        <circle cx="82" cy="14" r="1.2" fill="#fff8eb" opacity="0.85" />
        <circle cx="145" cy="18" r="1.5" fill="#ffe082" opacity="0.85" />
        <circle cx="204" cy="12" r="1.3" fill="#f8bbd0" opacity="0.8" />
        <path
          d="M48 16 A11 11 0 1 0 58 30 A9 9 0 1 1 48 16 Z"
          fill="#ffe082"
          opacity="0.9"
        />

        {/* Casa colonial mexicana a la derecha */}
        <rect x="266" y="18" width="94" height="78" fill="#d97b54" />
        <rect x="264" y="15" width="98" height="6" rx="2" fill="#b71c2b" />
        {/* Puerta de madera con arco */}
        <path d="M294 96 V52 A18 18 0 0 1 330 52 V96 Z" fill="#5d3320" stroke="#ffe082" strokeWidth="1.5" />
        <circle cx="323" cy="74" r="2" fill="#ffd54f" />
        {/* Farolito encendido */}
        <circle className="lantern-glow" cx="282" cy="48" r="12" fill="#ffd54f" />
        <rect x="278" y="42" width="8" height="10" rx="2" fill="#ffe082" stroke="#5d3320" strokeWidth="1.2" />
        <path d="M276 42 L282 37 L288 42 Z" fill="#14533c" />

        {/* Mini papel picado arriba de la puerta */}
        <path d="M266 28 Q313 35 360 28" stroke="#ffd54f" strokeWidth="1.2" />
        <polygon points="274,29 286,31 280,38" fill="#c2185b" />
        <polygon points="292,31 304,32 298,39" fill="#0e6f78" />
        <polygon points="310,32 322,32 316,39" fill="#d99a26" />
        <polygon points="328,31 340,30 334,38" fill="#14533c" />

        {/* Suelo empedrado */}
        <rect x="0" y="94" width="360" height="18" fill="#2c1d18" />
        <line x1="0" y1="95" x2="360" y2="95" stroke="#d99a26" strokeWidth="1.5" strokeDasharray="7 5" opacity="0.7" />

        {/* Maceta con nochebuena */}
        <polygon points="268,84 282,84 279,95 271,95" fill="#8f381c" />
        <circle cx="275" cy="79" r="5" fill="#c62828" />
        <circle cx="275" cy="79" r="1.8" fill="#ffd54f" />

        {/* Notas musicales flotando mientras cantan la posada */}
        <g className="posada-note" fill="#ffe082" fontSize="12" fontWeight="700">
          <text x="166" y="42">♪</text>
        </g>
        <g className="posada-note" style={{ animationDelay: "-1.1s" }} fill="#f8bbd0" fontSize="13" fontWeight="700">
          <text x="208" y="38">♫</text>
        </g>
        <g className="posada-note" style={{ animationDelay: "-2s" }} fill="#4dd0e1" fontSize="11" fontWeight="700">
          <text x="122" y="44">♪</text>
        </g>

        {/* Niño 1 (izquierda) con poncho y velita */}
        <g className="posada-walk" transform="translate(52, 39)">
          <rect x="13" y="42" width="5" height="14" rx="2.5" fill="#0e6f78" />
          <rect x="21" y="42" width="5" height="14" rx="2.5" fill="#0e6f78" />
          <polygon points="20,21 6,44 34,44" fill="#d99a26" />
          <line x1="10" y1="36" x2="30" y2="36" stroke="#b71c2b" strokeWidth="3" />
          <line x1="8" y1="41" x2="32" y2="41" stroke="#14533c" strokeWidth="2.5" />
          <circle cx="20" cy="13" r="9" fill="#e0a97d" />
          <path d="M11 11 Q20 2 29 11 Q22 7 11 11 Z" fill="#2c1914" />
          <circle cx="23.5" cy="13" r="1.2" fill="#2c1914" />
          <path d="M22 17 Q24.5 18.5 26 16.8" stroke="#7d151b" strokeWidth="1.2" strokeLinecap="round" />
          {/* Velita encendida */}
          <rect x="31" y="25" width="4" height="11" rx="1" fill="#fff8eb" />
          <circle className="lantern-glow" cx="33" cy="21" r="7" fill="#ffd54f" />
          <path className="candle-flicker" d="M33 16 Q36.5 21 33 24.5 Q29.5 21 33 16 Z" fill="#ffb300" />
        </g>

        {/* Niña 2 (centro) con rebozo rosa mexicano y velita */}
        <g className="posada-walk" style={{ animationDelay: "-0.6s" }} transform="translate(116, 36)">
          <rect x="13" y="45" width="5" height="14" rx="2.5" fill="#5d4037" />
          <rect x="21" y="45" width="5" height="14" rx="2.5" fill="#5d4037" />
          <polygon points="20,22 7,47 33,47" fill="#c2185b" />
          <line x1="10" y1="42" x2="30" y2="42" stroke="#ffd54f" strokeWidth="2.8" />
          <path d="M11 23 Q20 30 29 23" stroke="#0e6f78" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="10" cy="13" r="5" fill="#2c1914" />
          <circle cx="12.5" cy="10" r="2.2" fill="#ffd54f" />
          <circle cx="20" cy="13" r="9.2" fill="#e0a97d" />
          <path d="M11 11 Q20 2 29 11 Q22 7 11 11 Z" fill="#2c1914" />
          <circle cx="23.5" cy="13" r="1.2" fill="#2c1914" />
          <path d="M22 17 Q24.5 18.5 26 16.8" stroke="#7d151b" strokeWidth="1.2" strokeLinecap="round" />
          {/* Velita encendida */}
          <rect x="32" y="26" width="4" height="11" rx="1" fill="#fff8eb" />
          <circle className="lantern-glow" cx="34" cy="22" r="7" fill="#ffd54f" />
          <path className="candle-flicker" d="M34 17 Q37.5 22 34 25.5 Q30.5 22 34 17 Z" fill="#ffca28" />
        </g>

        {/* Niño 3 (adelante) con gorro navideño, velita y farolito */}
        <g className="posada-walk" style={{ animationDelay: "-1.2s" }} transform="translate(182, 38)">
          <rect x="13" y="43" width="5" height="14" rx="2.5" fill="#14533c" />
          <rect x="21" y="43" width="5" height="14" rx="2.5" fill="#14533c" />
          <rect x="10" y="22" width="20" height="23" rx="5" fill="#b71c2b" />
          <line x1="11" y1="31" x2="29" y2="31" stroke="#ffe082" strokeWidth="3" />
          <line x1="11" y1="37" x2="29" y2="37" stroke="#0e6f78" strokeWidth="2.5" />
          <circle cx="20" cy="13" r="9" fill="#e0a97d" />
          <path d="M11 10 Q20 0 29 10 Z" fill="#14533c" />
          <rect x="10" y="8" width="20" height="3.5" rx="1.75" fill="#fff8eb" />
          <circle cx="29" cy="4" r="2.6" fill="#fff8eb" />
          <circle cx="23.5" cy="13" r="1.2" fill="#2c1914" />
          <path d="M22 17 Q24.5 18.5 26 16.8" stroke="#7d151b" strokeWidth="1.2" strokeLinecap="round" />
          {/* Velita encendida */}
          <rect x="31" y="24" width="4" height="12" rx="1" fill="#fff8eb" />
          <circle className="lantern-glow" cx="33" cy="20" r="8" fill="#ffd54f" />
          <path className="candle-flicker" d="M33 15 Q36.8 20 33 23.5 Q29.2 20 33 15 Z" fill="#ffb300" />
        </g>

        {/* Frase tradicional */}
        <text
          x="180"
          y="106"
          textAnchor="middle"
          fill="#ffe082"
          fontSize="8"
          fontWeight="700"
          letterSpacing="1.4"
        >
          «EN EL NOMBRE DEL CIELO, OS PIDO POSADA»
        </text>
      </svg>
    </div>
  );
}

export function SantaSVG({
  className = "h-9 w-9",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Gorro */}
      <path d="M18 32 Q40 4 64 30 Z" fill="#b71c2b" />
      <path d="M58 14 Q68 20 68 32" stroke="#b71c2b" strokeWidth="8" strokeLinecap="round" />
      <circle cx="69" cy="34" r="6" fill="#fff8eb" />
      {/* Borde del gorro */}
      <rect x="14" y="28" width="52" height="10" rx="5" fill="#fff8eb" />
      {/* Cara */}
      <circle cx="40" cy="48" r="18" fill="#f3c6a5" />
      {/* Mejillas y ojos */}
      <circle cx="29" cy="50" r="3.2" fill="#f48fb1" opacity="0.7" />
      <circle cx="51" cy="50" r="3.2" fill="#f48fb1" opacity="0.7" />
      <circle cx="33" cy="45" r="2.2" fill="#2c1914" />
      <circle cx="47" cy="45" r="2.2" fill="#2c1914" />
      {/* Barba */}
      <path
        d="M21 50 Q21 80 40 82 Q59 80 59 50 Q52 56 40 54 Q28 56 21 50 Z"
        fill="#fff8eb"
      />
      {/* Bigote */}
      <path d="M27 52 Q34 48 40 53 Q46 48 53 52 Q48 58 40 55 Q32 58 27 52 Z" fill="#fdf3e1" stroke="#e6d5bc" strokeWidth="1" />
      {/* Nariz */}
      <circle cx="40" cy="49" r="3.6" fill="#d32f2f" />
    </svg>
  );
}

export function TrineoSVG({
  className = "h-8 w-12",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 110 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Regalos en el trineo */}
      <rect x="24" y="14" width="18" height="18" rx="2" fill="#14533c" />
      <rect x="31" y="14" width="4" height="18" fill="#ffd54f" />
      <rect x="24" y="21" width="18" height="4" fill="#ffd54f" />

      <rect x="44" y="8" width="17" height="22" rx="2" fill="#c2185b" />
      <rect x="50.5" y="8" width="4" height="22" fill="#fff8eb" />
      <rect x="44" y="17" width="17" height="4" fill="#fff8eb" />

      <rect x="63" y="17" width="15" height="14" rx="2" fill="#0e6f78" />
      <rect x="68.5" y="17" width="4" height="14" fill="#ffd54f" />

      {/* Cuerpo del trineo */}
      <path
        d="M14 22 Q18 22 22 30 H82 Q92 30 94 20 Q98 20 96 34 Q94 48 76 48 H28 Q16 48 14 34 Z"
        fill="#b71c2b"
        stroke="#ffd54f"
        strokeWidth="2.2"
      />
      <path d="M22 36 H84" stroke="#ffd54f" strokeWidth="2.5" strokeLinecap="round" />

      {/* Patines dorados */}
      <line x1="34" y1="48" x2="34" y2="58" stroke="#d99a26" strokeWidth="3.5" strokeLinecap="round" />
      <line x1="72" y1="48" x2="72" y2="58" stroke="#d99a26" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M12 58 H86 Q98 58 98 48"
        stroke="#ffd54f"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
