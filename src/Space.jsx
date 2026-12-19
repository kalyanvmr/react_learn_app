import React from "react";

// Layered vector mascot. The astronaut, planet and star field move independently.
export function Logo() {
  return (
    <svg viewBox="0 0 46 46" width="39" height="39" aria-hidden="true">
      <defs>
        <linearGradient id="mark" x2="1" y2="1">
          <stop stopColor="#c4a7ff" />
          <stop offset=".6" stopColor="#835cff" />
          <stop offset="1" stopColor="#5424dd" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="44" height="44" rx="14" fill="url(#mark)" />
      <g
        transform="translate(23 23)"
        fill="none"
        stroke="white"
        strokeWidth="1.9"
      >
        {[0, 60, 120].map((a) => (
          <ellipse key={a} rx="16" ry="6" transform={"rotate(" + a + ")"} />
        ))}
      </g>
      <circle cx="23" cy="23" r="3.1" fill="white" />
    </svg>
  );
}
export function Space() {
  return (
    <svg className="space" aria-hidden="true" viewBox="0 0 640 310" fill="none">
      <defs>
        {[
          ["shell", "#ffffff", "#e8e6ff", "#b0a3fb", "#7153de"],
          ["band", "#aca1ff", "#7861ee", "#4838b9", "#291d77"],
          ["glass", "#453c89", "#1c1752", "#100e34", "#050525"],
          ["face", "#f6fdff", "#bdfbff", "#67ebff", "#52c7ff"],
          ["moon", "#ffede8", "#f79793", "#e570a5", "#8149c0"],
          ["gas", "#c5a2ff", "#875cf2", "#473097", "#22164e"],
          ["sticker", "#cac2ff", "#9781ff", "#6645ee", "#4636bd"],
          ["jet", "#fffffa", "#68ebff", "#5ea4ff", "#6352ff00"],
        ].map(([id, ...colors]) => (
          <linearGradient key={id} id={id} x1=".25" x2=".72" y2="1">
            {colors.map((color, i) => (
              <stop key={color} offset={i / 3} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id="halo">
          <stop stopColor="#afa2ff" stopOpacity=".8" />
          <stop offset="1" stopColor="#9570ff" stopOpacity="0" />
        </radialGradient>
        <filter id="bloom" x="-100%" width="300%" y="-100%" height="300%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <path
          id="star"
          d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"
          fill="currentColor"
        />
        <clipPath id="striped">
          <circle r="52" />
        </clipPath>
      </defs>
      <circle cx="355" cy="160" r="226" fill="url(#halo)" opacity=".66" />
      <g transform="rotate(-21 333 178)" stroke="#d9c5ff">
        <ellipse cx="333" cy="178" rx="346" ry="97" strokeOpacity=".19" />
        <ellipse
          cx="333"
          cy="178"
          rx="267"
          ry="119"
          strokeOpacity=".24"
          strokeDasharray="3 7"
        />
        <ellipse cx="333" cy="178" rx="297" ry="182" strokeOpacity=".1" />
      </g>
      {Array.from({ length: 94 }, (_, i) => (
        <circle
          key={i}
          cx={10 + ((i * 97.5) % 620)}
          cy={(i * i * 6.82 + 17 * i) % 310}
          r={i % 5 === 1 ? 1.6 : 0.86}
          fill="white"
          opacity={0.15 + (i % 8) / 12}
        />
      ))}
      {[
        [102, 90, 1],
        [238, 44, 0.8],
        [160, 262, 0.8],
        [510, 58, 0.8],
        [415, 262, 0.96],
        [554, 160, 0.55],
        [218, 188, 0.45],
        [510, 219, 1.1],
        [50, 214, 0.55],
        [300, 115, 0.75],
      ].map(([x, y, s], i) => (
        <g
          key={i}
          transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
        >
          <use
            href="#star"
            className="twinkle"
            style={{ animationDelay: -i * 0.4 + "s" }}
            color={i % 3 ? "#fff" : "#ffdf91"}
          />
        </g>
      ))}
      <g className="ringplanet" transform="translate(562 260) rotate(-23)">
        <g className="drift">
          <ellipse rx="91" ry="17" stroke="#ac88ff" strokeWidth="7" />
          <circle r="52" fill="url(#gas)" stroke="#c6aaff" />
          <g clipPath="url(#striped)" stroke="#e6deff" strokeOpacity=".15">
            <path
              d="M-60 -40Q-5 -3 80 -28M-96 -24Q0 21 94 -14M-60 6Q-10 46 72 23"
              strokeWidth="10"
            />
            <path d="M-50 -14Q20 18 70 -2" strokeWidth="3" />
          </g>
          <path d="M-91 0a91 17 0 0 0 182 0" stroke="#d9c5ff" strokeWidth="7" />
          <path
            d="M-96 0a96 21 0 0 0 192 0"
            stroke="#ab86f5"
            strokeWidth="1.5"
          />
        </g>
      </g>
      <g transform="translate(174 73) rotate(22)">
        <circle r="19" fill="url(#moon)" />
        <path
          d="M-19 -5Q-7 5 18 -5M-16 9Q-2 14 17 8"
          stroke="#9c469a"
          strokeWidth="4"
          opacity=".25"
        />
      </g>
      <g transform="translate(190 207) rotate(-15)">
        <g className="drift">
          <rect x="-31" y="-28" width="63" height="61" rx="16" fill="#4c31b6" />
          <rect
            x="-32"
            y="-30"
            width="63"
            height="58"
            rx="15"
            fill="url(#sticker)"
            stroke="#cbbbff"
            strokeWidth="1.5"
          />
          <path
            d="m-12 -9 -9 8 9 8m24 -16 9 8-9 8m-8 -21-8 26"
            stroke="white"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
      <g className="float">
        <g transform="translate(350 161) scale(.94) rotate(13)">
          {/* Thrusters and boots */}
          <g transform="rotate(12)">
            {[-23, 23].map((x) => (
              <g key={x} transform={"translate(" + x + " 86)"}>
                <path
                  d="M-11 16Q-14 38 0 83Q12 45 12 16"
                  fill="url(#jet)"
                  filter="url(#bloom)"
                />
                <path d="M-9 15Q-10 33 0 54Q11 30 10 14" fill="url(#jet)" />
                <rect
                  x="-16"
                  y="-24"
                  width="32"
                  height="48"
                  rx="14"
                  fill="url(#band)"
                />
                <rect
                  x="-19"
                  y="-13"
                  width="38"
                  height="33"
                  rx="14"
                  fill="url(#shell)"
                />
                <rect
                  x="-12"
                  y="16"
                  width="24"
                  height="5"
                  rx="3"
                  fill="#78edff"
                />
              </g>
            ))}
          </g>
          {/* Pack, arms and waving glove */}
          <rect
            x="-62"
            y="5"
            width="115"
            height="68"
            rx="21"
            fill="url(#band)"
            stroke="#b5a9ff"
            strokeWidth="2"
          />
          <path
            d="M-35 28Q-69 30 -92 56"
            stroke="#352881"
            strokeWidth="25"
            strokeLinecap="round"
          />
          <path
            d="M-46 29Q-74 33 -82 47"
            stroke="url(#shell)"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <g transform="translate(-95 58) rotate(54)">
            <rect
              x="-18"
              y="-12"
              width="36"
              height="32"
              rx="15"
              fill="url(#shell)"
            />
            <ellipse cx="14" cy="-2" rx="7" ry="10" fill="url(#shell)" />
          </g>
          <path
            d="M32 26Q74 38 91 -6"
            stroke="#392c98"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M46 26Q73 33 84 6"
            stroke="url(#shell)"
            strokeWidth="31"
            strokeLinecap="round"
          />
          <g transform="translate(93 -12)">
            <g className="wave">
              <rect
                x="-12"
                y="-7"
                width="26"
                height="22"
                rx="9"
                fill="url(#band)"
              />
              <g
                transform="rotate(13)"
                stroke="#aaa1ef"
                strokeWidth="1.2"
                fill="url(#shell)"
              >
                <rect
                  x="-22"
                  y="-39"
                  width="13"
                  height="34"
                  rx="7"
                  transform="rotate(-14 -14 -15)"
                />
                <rect x="-8" y="-46" width="14" height="35" rx="7" />
                <rect
                  x="6"
                  y="-40"
                  width="13"
                  height="34"
                  rx="7"
                  transform="rotate(11 14 -15)"
                />
                <rect x="-22" y="-26" width="43" height="33" rx="16" />
                <rect
                  x="-28"
                  y="-21"
                  width="15"
                  height="24"
                  rx="8"
                  transform="rotate(-42 -22 -10)"
                />
              </g>
            </g>
          </g>
          {/* Spacesuit */}
          <path d="M-42 17Q-53 81 0 86Q52 82 42 16Z" fill="url(#shell)" />
          <rect
            x="-26"
            y="36"
            width="52"
            height="39"
            rx="15"
            fill="url(#band)"
            stroke="white"
            strokeWidth="1.5"
          />
          <g transform="translate(0 55)" stroke="#a4faff" strokeWidth="1.9">
            {[0, 60, 120].map((a) => (
              <ellipse key={a} rx="16" ry="6" transform={"rotate(" + a + ")"} />
            ))}
          </g>
          <circle cy="55" r="3" fill="white" />
          {/* Helmet */}
          <g transform="rotate(-21 0 -24)">
            <path d="M14 -82V-108" stroke="#cbc3ff" strokeWidth="5" />
            <circle
              cx="14"
              cy="-109"
              r="16"
              fill="#b1ffff"
              filter="url(#bloom)"
              opacity=".55"
            />
            <circle cx="14" cy="-109" r="9" fill="url(#face)" />
            <rect
              x="-90"
              y="-54"
              width="34"
              height="59"
              rx="16"
              fill="url(#band)"
              stroke="#e0d5ff"
              strokeWidth="2"
            />
            <rect
              x="-79"
              y="-93"
              width="158"
              height="129"
              rx="62"
              fill="url(#shell)"
              stroke="#e1ddff"
              strokeWidth="2"
            />
            <path
              d="M-54 -69Q-26 -97 18 -85"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              opacity=".76"
            />
            <rect
              x="65"
              y="-54"
              width="29"
              height="60"
              rx="14"
              fill="url(#band)"
              stroke="#d3c5ff"
              strokeWidth="2.5"
            />
            <rect
              x="78"
              y="-44"
              width="12"
              height="37"
              rx="6"
              fill="url(#shell)"
            />
            <rect x="82" y="-36" width="4" height="19" rx="2" fill="cyan" />
            <rect
              x="-72"
              y="-69"
              width="133"
              height="91"
              rx="44"
              fill="#9287e7"
              stroke="#fff"
              strokeWidth="2"
            />
            <rect
              x="-70"
              y="-66"
              width="129"
              height="85"
              rx="41"
              fill="url(#glass)"
            />
            <path
              d="M-60 -38Q-54 -57 -30 -59H-6"
              stroke="#bfc3ff"
              strokeOpacity=".43"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <g stroke="url(#face)" strokeWidth="10" strokeLinecap="round">
              <path
                d="M-38 -30v12m58 -12v12"
                stroke="#40e5ff"
                filter="url(#bloom)"
              />
              <path d="M-38 -30v12m58 -12v12" />
            </g>
            <path
              d="M-19 -14Q-10 -1 0 -14"
              stroke="#71eaff"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M-49 -9h9m62 0h9"
              stroke="#ff90c1"
              opacity=".85"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
