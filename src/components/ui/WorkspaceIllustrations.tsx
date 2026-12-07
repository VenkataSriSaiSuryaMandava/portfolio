"use client";

import { motion, useReducedMotion } from "framer-motion";

export function DeveloperWorkspace() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <svg
        viewBox="0 0 440 360"
        className="h-auto w-full"
        role="img"
        aria-label="Software engineer working at a computer"
      >
        {/* Ambient workspace */}

        <ellipse
          cx="220" cy="300" rx="185" ry="38"
          fill="#818CF8" opacity=".12"
        />

        <rect
          x="28" y="24" width="384" height="282"
          rx="42" fill="#818CF8" opacity=".07"
        />

        {/* Monitor */}

        <rect
          x="175" y="48" width="220" height="150"
          rx="12" fill="#25283D"
        />

        <rect
          x="184" y="57" width="202" height="130"
          rx="6" fill="#111827"
        />

        <circle cx="195" cy="68" r="2.5" fill="#F87171" />
        <circle cx="204" cy="68" r="2.5" fill="#FBBF24" />
        <circle cx="213" cy="68" r="2.5" fill="#34D399" />

        <path
          d="M185 79H385"
          stroke="#374151"
          strokeWidth="1"
        />

        {/* Animated code */}

        {Array.from({ length: 9 }, (_, i) => (
          <motion.rect
            key={i}
            x={198 + (i % 3) * 9}
            y={89 + i * 9.5}
            width={[118, 75, 140, 95, 60][i % 5]}
            height="3.5"
            rx="2"
            fill={[
              "#A78BFA",
              "#60A5FA",
              "#34D399",
              "#FCD34D"
            ][i % 4]}
            animate={
              reduce
                ? { opacity: .85 }
                : { opacity: [.35, 1, .7] }
            }
            transition={{
              duration: 2,
              delay: i * .19,
              repeat: reduce ? 0 : Infinity
            }}
          />
        ))}

        <rect
          x="273" y="198" width="25" height="29"
          rx="4" fill="#64748B"
        />

        <rect
          x="246" y="223" width="80" height="7"
          rx="3.5" fill="#475569"
        />

        {/* Desk */}

        <rect
          x="44" y="235" width="366" height="14"
          rx="7" fill="#9D8AC7"
        />

        <rect
          x="69" y="248" width="12" height="76"
          rx="5" fill="#746797"
        />

        <rect
          x="375" y="248" width="12" height="76"
          rx="5" fill="#746797"
        />

        {/* Chair */}

        <rect
          x="38" y="152" width="85" height="109"
          rx="27" fill="#475569"
        />

        <rect
          x="50" y="253" width="116" height="20"
          rx="10" fill="#475569"
        />

        <rect
          x="102" y="269" width="9" height="49"
          rx="4" fill="#64748B"
        />

        <path
          d="M67 321H145"
          stroke="#64748B"
          strokeWidth="9"
          strokeLinecap="round"
        />

        {/* Seated engineer */}

        <path
          d="M83 152Q110 133 143 153
             Q166 186 152 247H69
             Q64 189 83 152Z"
          fill="#6366F1"
        />

        <path
          d="M95 245Q158 245 180 267
             L201 309"
          stroke="#334155"
          strokeWidth="25"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d="M201 309H223"
          stroke="#1E293B"
          strokeWidth="14"
          strokeLinecap="round"
        />

        <rect
          x="108" y="120" width="24" height="29"
          rx="8" fill="#C98C68"
        />

        <ellipse
          cx="121" cy="101" rx="34" ry="39"
          fill="#D9A17F"
        />

        <path
          d="M89 111Q70 61 110 57
             Q157 49 159 86
             Q138 80 125 77
             Q117 96 89 111Z"
          fill="#202538"
        />

        <circle cx="141" cy="101" r="2.5" fill="#263041" />

        {/* Headphones */}

        <path
          d="M90 93Q83 56 123 55Q157 56 158 90"
          stroke="#374151"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />

        <rect
          x="84" y="89" width="13" height="27"
          rx="6" fill="#475569"
        />

        <rect
          x="151" y="88" width="10" height="24"
          rx="5" fill="#475569"
        />

        {/* Animated typing arm */}

        <motion.g
          style={{
            transformOrigin: "137px 177px"
          }}
          animate={
            reduce
              ? { rotate: 0 }
              : { rotate: [-1.5, 1.5, -1.5] }
          }
          transition={{
            duration: .55,
            repeat: reduce ? 0 : Infinity
          }}
        >
          <path
            d="M137 177L165 216L233 225"
            stroke="#818CF8"
            strokeWidth="23"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          <path
            d="M220 225L241 225"
            stroke="#D9A17F"
            strokeWidth="15"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Keyboard */}

        <path
          d="M214 225H286L294 236H205Z"
          fill="#334155"
        />

        <path
          d="M218 229H280"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="5 3"
        />

        {/* Coffee mug */}

        <rect
          x="319" y="207" width="25" height="27"
          rx="5" fill="#C4B5FD"
        />

        <path
          d="M344 212Q361 212 351 225H344"
          stroke="#C4B5FD"
          strokeWidth="5"
          fill="none"
        />

        <motion.path
          d="M328 201Q322 192 329 184
             M337 200Q331 191 338 182"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          animate={
            reduce
              ? { opacity: .5 }
              : { opacity: [.15, .6, .15], y: [0, -5, 0] }
          }
          transition={{
            duration: 2.5,
            repeat: reduce ? 0 : Infinity
          }}
        />

        {/* Desk plant */}

        <rect
          x="367" y="211" width="29" height="24"
          rx="5" fill="#A5B4FC"
        />

        <path
          d="M381 212Q354 180 364 169
             Q382 174 382 199
             Q390 165 405 173
             Q406 192 382 212Z"
          fill="#34B88A"
        />

        {/* Floating decorative code symbols */}

        <g
          fill="#818CF8"
          fontSize="20"
          fontFamily="monospace"
          opacity=".65"
        >
          <text x="46" y="66">{"</>"}</text>
          <text x="64" y="130">{"{ }"}</text>
          <text x="355" y="35">{"_"}</text>
        </g>
      </svg>
    </div>
  );
}

export function CommunicationWorkspace() {
  const reduce = useReducedMotion();

  return (
    <div className="mx-auto w-full max-w-[370px]">
      <svg
        viewBox="0 0 400 280"
        className="h-auto w-full"
        role="img"
        aria-label="Illustration of an envelope and paper airplane"
      >
        <ellipse
          cx="200" cy="242" rx="145" ry="18"
          fill="#818CF8" opacity=".12"
        />

        <circle
          cx="200" cy="135" r="110"
          fill="#A78BFA" opacity=".09"
        />

        <motion.g
          animate={
            reduce
              ? { y: 0 }
              : { y: [0, -7, 0] }
          }
          transition={{
            duration: 4,
            repeat: reduce ? 0 : Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Envelope back */}

          <rect
            x="88" y="104"
            width="222" height="137"
            rx="15"
            fill="#8B7BD6"
          />

          {/* Message sheet */}

          <motion.g
            animate={
              reduce
                ? { y: 0 }
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 4,
              repeat: reduce ? 0 : Infinity
            }}
          >
            <rect
              x="114" y="45"
              width="170" height="157"
              rx="10"
              fill="#F8FAFC"
              stroke="#C4B5FD"
              strokeWidth="2"
            />

            <rect
              x="132" y="66" width="84"
              height="8" rx="4"
              fill="#818CF8"
            />

            {[0, 1, 2, 3].map(i => (
              <rect
                key={i}
                x="132"
                y={90 + i * 16}
                width={i === 3 ? 75 : 132}
                height="5"
                rx="2.5"
                fill="#CBD5E1"
              />
            ))}
          </motion.g>

          {/* Envelope front */}

          <path
            d="M88 112L199 185L310 112V225
               Q310 241 294 241H104
               Q88 241 88 225Z"
            fill="#B7A8EE"
          />

          <path
            d="M91 235L175 164L199 185
               L223 164L307 235"
            fill="#C4B5FD"
          />

          <circle
            cx="199" cy="183" r="16"
            fill="#818CF8"
          />

          <path
            d="M192 183L197 188L207 178"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.g>

        {/* Paper airplane */}

        <motion.g
          animate={
            reduce
              ? { x: 0, y: 0 }
              : { x: [0, 8, 0], y: [0, -5, 0] }
          }
          transition={{
            duration: 3.6,
            repeat: reduce ? 0 : Infinity
          }}
        >
          <path
            d="M284 57L369 23L339 100
               L322 73Z"
            fill="#818CF8"
          />

          <path
            d="M322 73L369 23L331 84"
            fill="#6366F1"
          />

          <path
            d="M284 57L369 23L322 73Z"
            fill="#C4B5FD"
          />
        </motion.g>

        <path
          d="M315 105Q356 145 328 177"
          stroke="#A5B4FC"
          strokeWidth="2"
          strokeDasharray="6 7"
          fill="none"
        />

        {/* Decorative details */}

        <g fill="#818CF8" opacity=".5">
          <circle cx="57" cy="84" r="5" />
          <circle cx="346" cy="198" r="6" />
          <circle cx="70" cy="195" r="3" />
        </g>
      </svg>
    </div>
  );
}
