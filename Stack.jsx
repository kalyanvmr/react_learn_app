import React from "react";
export default function Stack({ symbol }) {
  return (
    <svg className="art" viewBox="0 0 480 260" aria-hidden="true">
      <defs>
        <pattern id="grid" width="76" height="38" patternUnits="userSpaceOnUse">
          <path
            d="M0 0L76 38M76 0L0 38"
            stroke="#9b92ff"
            strokeOpacity=".17"
            fill="none"
          />
        </pattern>
        <linearGradient id="side">
          <stop stopColor="#7f6bff" />
          <stop offset=".08" stopColor="#4d38be" />
          <stop offset=".46" stopColor="#211751" />
          <stop offset=".5" stopColor="#917bfa" />
          <stop offset=".54" stopColor="#372494" />
          <stop offset=".93" stopColor="#6647ed" />
          <stop offset="1" stopColor="#baa9ff" />
        </linearGradient>
        <linearGradient id="lid" x2=".8" y2="1">
          <stop stopColor="#c9bfff" />
          <stop offset=".38" stopColor="#977bff" />
          <stop offset="1" stopColor="#6141e7" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="#9670ff" />
          <stop offset="1" stopColor="#6742ff" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-80%" width="260%" y="-100%" height="300%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <path
          id="plate"
          d="M-106 -5 Q-115 0 -106 5L-11 53 Q0 58 11 53L106 5 Q115 0 106 -5L11 -53 Q0 -58 -11 -53Z"
        />
        <g id="slab">
          <path
            d="M-110 0V15Q-110 18 -104 21L-11 68Q0 73 11 68L104 21Q110 18 110 15V0"
            fill="url(#side)"
            stroke="#bbaaff"
          />
          <use
            href="#plate"
            fill="#302576"
            stroke="#bdb6ff"
            strokeWidth="1.5"
          />
        </g>
      </defs>
      <rect width="480" height="260" fill="url(#grid)" />
      <ellipse cx="262" cy="133" rx="218" ry="149" fill="url(#halo)" />
      <g stroke="#a79aff" strokeWidth="1.4" fill="none">
        {[
          "M36 190L94 161H141L245 109",
          "M95 57L155 87H202",
          "M113 250L223 195",
          "M321 93L401 53V26L453 0",
          "M329 153H390L453 185",
          "M298 174L406 228",
          "M282 113H389L478 68",
        ].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {[
        [95, 57],
        [94, 161],
        [401, 53],
        [390, 153],
        [406, 228],
        [141, 161],
        [368, 69],
        [90, 215],
        [420, 98],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="7" fill="#997aff" filter="url(#glow)" />
          <circle cx={x} cy={y} r="3" fill="white" />
        </g>
      ))}
      {[165, 128, 91].map((y, i) => (
        <g key={y} transform={"translate(261 " + y + ")"}>
          <use
            href="#plate"
            y="21"
            stroke="#936aff"
            strokeWidth="12"
            filter="url(#glow)"
          />
          <use href="#slab" />
          {i === 2 && (
            <>
              <use href="#plate" fill="url(#lid)" stroke="white" />
              <use
                href="#plate"
                transform="scale(.89)"
                fill="none"
                stroke="#efebff"
                opacity=".55"
              />
              <text
                transform="matrix(.85 .43 -.78 .47 -5 11)"
                fill="white"
                fontFamily="Inter Variable"
                fontSize="64"
                fontWeight="850"
                textAnchor="middle"
              >
                {symbol}
              </text>
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
