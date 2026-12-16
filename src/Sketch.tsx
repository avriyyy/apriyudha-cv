import { CatHead } from './Cat'

export function Plane({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 112 84"
      stroke="#343529"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <path fill="#fdffec" d="M4 22L107 5L49 77L37 45Z" />
      <path fill="#9bd87f" d="M38 45L106 6L49 77Z" />
      <path fill="#468052" d="M49 77L57 47L106 6Z" />
      <path fill="#bfe88d" d="M55 48L107 5L90 68Z" />
      <path stroke="#61915c" strokeWidth="1.5" d="M65 49L83 59M77 51L85 56" />
    </svg>
  )
}
export function Crane({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 124"
      aria-hidden="true"
      className={className}
      stroke="#35382b"
      strokeWidth="2.6"
      fill="#a8d763"
      strokeLinejoin="round"
    >
      <path fill="#def2ae" d="M93 78L140 10L119 74L93 89" />
      <path fill="#6aa453" d="M119 74L140 10L108 71" />
      <path d="M45 76L7 21L75 64L116 77L100 98L62 101Z" />
      <path fill="#7fbc54" d="M7 21L74 64L65 79Z" />
      <path fill="#a2d472" d="M104 80L128 37L153 49L133 48L114 90L99 98Z" />
      <path fill="#508758" d="M129 38L132 48L153 49ZM60 100L91 78L111 89L98 99Z" />
      <path fill="#badf7c" d="M98 99L40 118L61 67L87 53Z" />
      <path fill="#74aa4e" d="M40 118L88 82L98 99Z" />
    </svg>
  )
}

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg className="airpath" viewBox="0 0 320 180" fill="none">
        <path className="trail" d="M-15 154C56 167 171 84 120 74C72 65 119 186 260 55" />
      </svg>
      <Plane className="plane" />
      <svg
        className="clouds"
        viewBox="0 0 440 190"
        stroke="currentColor"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      >
        <path d="M103 130Q136 126 165 130C164 114 141 111 135 116C143 64 70 42 63 102C44 89 26 108 34 120Q14 113 9 130L75 130M52 141h44m26 0h16M78 93q5-14 17-14" />
        <path d="M310 66h113q-6-15-21-11c6-18-13-29-26-22-10-30-54-10-48 12q-18-1-18 21M342 73h33m13 0h10" />
      </svg>
      <svg
        className="birds"
        viewBox="0 0 160 110"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3.3"
      >
        <path d="M12 41q14-4 24 8q3-16 20-21m17 45q11-2 18 7q3-11 16-14m-7-48q8 1 14 9q3-9 12-11" />
      </svg>
      <Crane className="crane" />
    </div>
  )
}

function Fir({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke="var(--tree-ink)"
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        fill="var(--tree)"
        d="M0 0Q-8 22-17 36L-11 35L-25 58L-17 57L-31 81Q-14 86 0 82Q14 86 31 82L18 58L25 60L13 36L18 38Q5 15 0 0Z"
      />
      <path fill="var(--tree-dark)" stroke="none" d="M0 6L-1 82L28 81L15 56L22 57L11 34L15 36Z" />
      <path fill="none" d="M0 34v70m-12-56 12 9m0 7 11-12M-17 67l15 9m1 1 17-12" />
    </g>
  )
}

export function Hills() {
  return (
    <svg
      viewBox="0 0 1600 290"
      preserveAspectRatio="none"
      className="hills"
      aria-hidden="true"
      fill="none"
      stroke="var(--hill-ink)"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2"
    >
      <defs>
        <pattern
          id="grass"
          width="89"
          height="52"
          patternUnits="userSpaceOnUse"
          patternTransform="skewX(-8)"
        >
          <path d="M12 18l-3-6m5 5 3-9m1 11 4-4M62 39l-2-5m6 4 3-6" opacity=".65" strokeWidth="1.6" />
        </pattern>
        <pattern
          id="shade"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path d="M0 0v7" strokeWidth="2" />
        </pattern>
      </defs>
      <g className="far">
        <path
          fill="var(--ridge)"
          d="M-5 70Q48 83 72 101L128 78L191 113L233 93L301 138L374 127L503 187L684 216L889 214L1020 201L1138 160L1271 105L1315 121L1403 62L1451 88L1528 39L1610 73V295H-5Z"
        />
        <path
          fill="url(#shade)"
          opacity=".36"
          d="M-4 73L74 101L41 125H-4M127 79L192 114L143 107L117 125L124 98L94 111ZM233 94L297 138L245 114L229 123ZM1402 63L1450 88L1397 111L1408 87L1362 103ZM1528 40L1607 73V131L1557 101L1537 109L1544 88L1509 107Z"
        />
        <path d="M1243 142l27-28 17 14 14-3 29 17m121-43 29-11-10 21 16-8m-1148 47 37-14 37 21M19 51h95m-82 7h46m43-7h18m1311-19h36m-124-6h40" />
      </g>
      <path
        fill="var(--meadow)"
        d="M-8 105Q60 121 119 142Q192 99 305 141Q358 134 401 164Q517 141 638 206L827 233L977 207Q1074 169 1177 178Q1324 116 1433 128Q1523 85 1604 105V297H-8Z"
      />
      <g opacity=".75">
        <path d="M145 139q64-29 154 10m-138-5q70-22 118 8m61 4q12 0 40 12m54 3q62-20 151 30m644-32q66-29 152-31m-101 27q49-13 72-13m117-26q84-29 141-11" />
        <path
          d="M-10 124Q188 243 428 183T754 263M1018 232Q1113 165 1327 188T1612 131"
          fill="url(#shade)"
          opacity=".26"
        />
      </g>
      <g>
        <Fir x={49} y={50} s={1.37} />
        <Fir x={103} y={90} s={1.1} />
        <Fir x={152} y={133} s={0.68} />
        <Fir x={1442} y={115} s={0.72} />
        <Fir x={1492} y={67} s={1.3} />
        <Fir x={1555} y={26} s={1.68} />
        <Fir x={1597} y={73} s={1.21} />
      </g>
      <path
        fill="var(--bank)"
        d="M-10 155C178 161 220 225 469 215Q580 211 698 243Q830 274 959 222Q1078 178 1232 204Q1290 216 1380 181Q1500 139 1610 161V298H-10Z"
      />
      <path
        fill="url(#grass)"
        stroke="none"
        d="M-10 155C178 161 220 225 469 215Q580 211 698 243Q830 274 959 222Q1078 178 1232 204Q1290 216 1380 181Q1500 139 1610 161V298H-10Z"
      />
      <path
        d="M-8 207q99-8 211 36m-129-20q50 2 86 21M295 228q80 17 171 4m-123 12q35 6 52 2m574-11q103-40 221-21m-179 18q49-15 98-14m248-13q104-36 202-35m-143 31q23-9 65-13"
        strokeWidth="2.4"
      />
      <path
        fill="var(--tree)"
        d="M-8 196Q13 188 23 207Q58 182 69 215Q96 205 109 235Q138 224 147 254Q165 237 185 254L226 290H-8ZM1606 180Q1583 181 1571 205Q1542 182 1525 222Q1490 200 1470 233Q1443 223 1431 248Q1395 231 1363 290H1606Z"
      />
      <path
        stroke="var(--tree-ink)"
        d="M26 255l3 20m-16-27 13 9m1 2 12-23m41-9 29 57m-13-26-31-7m33 6 6-13m1421-9-11 40m8-31-15-6m13 19 22-13m20 33 14-55m-10 44 24-20"
      />
      <path
        fill="var(--paper)"
        stroke="none"
        d="M-10 268L72 277L137 269L165 271L194 263L271 270L336 265L400 272L468 263L611 270L669 266L740 274L842 265L903 273L1040 263L1108 271L1190 264L1266 270L1336 262L1451 274L1496 267L1615 273V294H-10Z"
      />
    </svg>
  )
}

export function Walker() {
  return (
    <div className="walker" aria-hidden="true">
      <svg
        viewBox="0 0 160 126"
        stroke="#302d25"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#fffdf4"
      >
        <ellipse cx="78" cy="117" rx="60" ry="4.6" stroke="none" fill="var(--ink)" opacity=".18" />
        <g className="walk-body">
          <path d="M50 91Q15 100 12 70Q10 55 22 59Q28 60 26 74Q30 87 52 76Z" />
          <g fill="#ece6d4">
            <path className="leg two" d="M47 94l-1 17q1 8 18 3l-1-22Z" />
            <path className="leg one" d="M90 90l-1 20q1 7 18 3l-1-24Z" />
          </g>
          <path d="M31 95Q22 63 55 63L91 56L119 70L111 100Q51 113 31 95Z" fill="#82cf47" />
          <path d="M71 73Q53 78 53 90q12 2 30-12" fill="#58ae43" />
          <path className="leg one" d="M31 90l-1 20q1 8 19 5l-1-16" />
          <path className="leg two" d="M76 98l-1 14q1 6 18 2l-1-17" />
          <g transform="translate(19 -3) scale(.26)">
            <CatHead />
          </g>
        </g>
      </svg>
    </div>
  )
}
