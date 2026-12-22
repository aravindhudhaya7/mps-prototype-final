export function MpsCrestSymbolDefs() {
  return (
    <svg width="0" height="0" className="position-absolute" aria-hidden="true">
      <defs>
        <g id="mps-official-crest">
          {/* Outer Deep Navy Ring */}
          <circle cx="100" cy="100" r="96" fill="#0b3975" />
          {/* Sky Blue Circular Field */}
          <circle
            cx="100"
            cy="100"
            r="89"
            fill="#9cd6f7"
            stroke="#ffffff"
            strokeWidth="2"
          />
          {/* Inner Sky Blue Ring Separator */}
          <circle
            cx="100"
            cy="100"
            r="63"
            fill="#bce4fa"
            stroke="#0b3975"
            strokeWidth="1.5"
          />

          {/* Circular Text Paths */}
          <path id="mpsTopArc" d="M 28,100 A 72,72 0 1,1 172,100" fill="none" />
          <path
            id="mpsBottomArc"
            d="M 30,115 A 73,73 0 0,0 170,115"
            fill="none"
          />

          <text
            fill="#0b3975"
            fontSize="14.5"
            fontWeight="700"
            letterSpacing="1.4"
          >
            <textPath href="#mpsTopArc" startOffset="50%" textAnchor="middle">
              MANGADU PUBLIC SCHOOL
            </textPath>
          </text>
          <text
            fill="#0b3975"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="1.3"
          >
            <textPath
              href="#mpsBottomArc"
              startOffset="50%"
              textAnchor="middle"
            >
              CHENNAI-128
            </textPath>
          </text>

          {/* Decorative Leaf Accents flanking CHENNAI-128 */}
          <ellipse
            cx="47"
            cy="153"
            rx="6"
            ry="3.5"
            transform="rotate(-35 47 153)"
            fill="#0b3975"
          />
          <ellipse
            cx="153"
            cy="153"
            rx="6"
            ry="3.5"
            transform="rotate(35 153 153)"
            fill="#0b3975"
          />

          {/* Central White-Outlined Heraldic Shield */}
          <path
            d="M58 52 H142 V98 C142 128 122 146 100 155 C78 146 58 128 58 98 Z"
            fill="#ffffff"
          />

          {/* Top-Left Saffron Quadrant (Schoolhouse with Clock & Flag) */}
          <path d="M62 56 H99 V96 H62 Z" fill="#e38627" />
          {/* Schoolhouse Silhouette */}
          <path d="M69 82 L80.5 72 L92 82 V93 H69 Z" fill="#ffffff" />
          <circle cx="80.5" cy="83" r="3.5" fill="#9cd6f7" />
          <rect x="78.5" y="88" width="4" height="5" fill="#9cd6f7" />
          {/* Flag on Roof */}
          <line
            x1="80.5"
            y1="63"
            x2="80.5"
            y2="72"
            stroke="#0b3975"
            strokeWidth="2"
          />
          <path d="M80.5 63 H89 L87 66.5 L89 69 H80.5 Z" fill="#0b3975" />

          {/* Bottom-Left Deep Navy Quadrant (India Map Silhouette) */}
          <path d="M62 97 H99 V150 C80 141 62 124 62 97 Z" fill="#0b3975" />
          <path
            d="M77 103 L82 106 L81 112 L91 115 L89 120 L84 121 L81 134 L77 137 L74 125 L70 119 L74 113 Z"
            fill="#9cd6f7"
          />

          {/* Right Sky-Blue Quadrant (Evergreen Pine Tree with Saffron Trunk) */}
          <path d="M101 56 H138 V98 C138 124 120 141 101 150 Z" fill="#9cd6f7" />
          {/* Pine Foliage */}
          <path
            d="M119 62 L109 76 H114 L106 89 H112 L104 104 H111 L104 119 H134 L127 104 H134 L126 89 H132 L124 76 H129 Z"
            fill="#0b3975"
          />
          {/* Saffron Tree Trunk & Branches */}
          <line
            x1="119"
            y1="86"
            x2="119"
            y2="128"
            stroke="#e38627"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <line
            x1="119"
            y1="98"
            x2="112"
            y2="94"
            stroke="#e38627"
            strokeWidth="1.6"
          />
          <line
            x1="119"
            y1="106"
            x2="126"
            y2="102"
            stroke="#e38627"
            strokeWidth="1.6"
          />
          <line
            x1="119"
            y1="114"
            x2="111"
            y2="110"
            stroke="#e38627"
            strokeWidth="1.6"
          />

          {/* School Motto Ribbon Banner across Lower Shield */}
          <rect
            x="44"
            y="118"
            width="112"
            height="22"
            rx="6"
            fill="#0b3975"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <text
            x="100"
            y="128"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="7.4"
            fontWeight="700"
          >
            Beyond your Dreams
          </text>
          <text
            x="100"
            y="136.5"
            textAnchor="middle"
            fill="#9cd6f7"
            fontSize="7.2"
            fontWeight="600"
          >
            within your Reach
          </text>
        </g>
      </defs>
    </svg>
  );
}

export function MpsCrest({ size = 62 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true">
      <use href="#mps-official-crest" />
    </svg>
  );
}
