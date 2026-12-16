import { useRef, useState } from 'react'

const ink = '#302d25'
const fur = '#fffdf4'

/** Local coordinates keep the hood, face and sprout together in every pose. */
export function CatHead({ happy = false }: { happy?: boolean }) {
  return (
    <g stroke={ink} strokeLinejoin="round" strokeLinecap="round" strokeWidth="5.4">
      <g className="sprout">
        <path fill="#7ecc48" d="M320 109Q320 64 283 53Q276 12 239 15Q237 59 283 53Q309 61 320 109Z" />
        <path fill="#96d945" d="M307 76Q312 24 381 16Q374 73 319 69L319 96" />
        <path fill="#51ac42" stroke="none" d="M318 66L361 34Q347 58 318 66M280 50L250 25Q251 49 280 50" />
        <path fill="none" strokeWidth="3.4" d="M312 70L354 39M284 53L257 32" />
      </g>
      {/* The hood wraps around both ears. */}
      <path
        fill="#81ce47"
        d="M164 200Q142 76 170 63Q184 56 245 98Q310 72 378 94Q439 47 454 65Q471 85 462 180C519 288 456 357 321 359C194 361 118 295 164 200Z"
      />
      <path
        fill="#4ca845"
        stroke="none"
        d="M165 200L160 143Q180 145 201 150L178 88L226 111Q305 70 390 111L435 86L421 144L453 138L464 190Q530 357 313 356Q119 356 165 200"
      />
      <path
        fill="#a4e964"
        stroke="none"
        d="M164 156Q156 56 180 69L218 94Q174 63 173 97L167 155M241 112Q319 77 390 106Q302 92 241 112M396 91Q452 43 451 92Q436 70 396 91"
      />
      <path
        fill="#ffb19a"
        d="M183 136Q175 86 188 94L216 115ZM411 115Q442 79 439 99L437 134Z"
        strokeWidth="4"
      />
      <path
        fill="#93d84d"
        d="M180 153Q238 99 311 110Q393 96 447 149Q469 178 471 207C499 305 413 339 315 338C205 341 117 291 171 169"
        stroke="none"
      />
      <path
        fill="none"
        strokeWidth="3.5"
        d="M180 153Q192 139 214 131M406 128Q438 142 450 164M161 224l-4 12m9-5-2 8M462 225l4 12m-12-6 2 8"
      />
      <path
        fill="#4a9e3c"
        d="M194 184Q235 121 308 141Q403 117 438 187C507 322 380 338 300 335Q111 329 194 184Z"
        strokeWidth="4"
      />
      <path
        fill={fur}
        d="M193 183C211 141 234 126 291 139Q305 132 327 136C412 112 451 176 448 234Q462 247 446 252C480 316 353 330 298 325Q152 325 179 256Q161 249 179 237Q177 207 193 183Z"
      />
      <path
        stroke="none"
        fill="#eee6cf"
        d="M186 267Q183 307 305 310Q429 313 445 265Q450 321 313 322Q183 322 186 267"
      />
      <path strokeWidth="3.6" fill="none" d="M180 250l-22-5m23 16-20 5m287-18 20-5m-21 16 19 6" />
      <g className="cheeks" fill="#ffada6" stroke="none">
        <ellipse cx="220" cy="257" rx="24" ry="13" />
        <ellipse cx="402" cy="255" rx="24" ry="13" />
        <path
          d="M211 254l-3 6m14-6-3 6m14-6-3 6m163-8-3 6m14-6-3 6m14-6-3 6"
          stroke="#e97b7a"
          strokeWidth="3"
        />
      </g>
      <path d="M231 195q8-6 15-4m126-1q9-3 16 4" fill="none" strokeWidth="4" />
      {happy ? (
        <path d="M228 232q15-30 33-1m102 0q14-30 32 0" strokeWidth="9" fill="none" />
      ) : (
        <g className="pupils" stroke="none">
          {[245, 378].map((x) => (
            <g key={x} transform={`translate(${x} 227)`}>
              <ellipse rx="15.7" ry="20" fill="#30291f" />
              <ellipse cy="10" rx="10" ry="6" fill="#624836" />
              <circle cx="-5" cy="-8" r="5.8" fill="white" />
              <circle cx="6" cy="7" r="2.7" fill="white" />
            </g>
          ))}
        </g>
      )}
      <path d="M298 260q11 41 27 0" fill="#ff9189" strokeWidth="4.2" />
      <path fill={fur} d="M286 252Q292 269 311 253Q328 269 337 252" strokeWidth="4.8" />
      <path d="M306 242q6-3 12 0l-6 6Z" fill={ink} strokeWidth="3.3" />
    </g>
  )
}

function Plant() {
  return (
    <g stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M105 377Q98 316 90 309M102 374Q90 345 60 340M107 368Q123 332 140 329" fill="none" />
      <path fill="#8ecb59" d="M96 327Q112 285 72 267Q63 310 96 327ZM88 352Q74 316 30 320Q50 361 88 352Z" />
      <path
        fill="#53a361"
        d="M117 348Q122 305 158 303Q158 339 117 348ZM104 343Q88 313 117 293Q130 321 104 343Z"
      />
      <path d="M55 336l26 12m-1-59 14 32m21 27 26-26" strokeWidth="2.7" fill="none" />
      <path fill="#df8553" d="M65 365L78 420Q106 430 133 417L139 365Z" />
      <path fill="#ffb76c" stroke="none" d="M69 379L80 416Q99 422 116 418L124 379Z" />
      <path fill="#fba664" d="M60 358Q103 362 145 356L144 374Q98 382 62 376Z" />
      <path d="M81 393l5 16m-1-44 28-1" stroke="#fff0ba" strokeWidth="4" />
      <path d="M124 410l3-9m2 10 2-6" strokeWidth="2" />
    </g>
  )
}

function Supplies() {
  return (
    <g stroke={ink} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#ffca53" d="M540 345l-32-100 1-29 17 23 32 100Z" />
      <path fill="#ffedc0" d="M508 245l1-29 17 23Z" />
      <path d="M509 217l6 10-6 2Z" />
      <path d="M551 340l-31-96" strokeWidth="2.3" />
      <path fill="#84ba67" d="M561 338l22-103 10-4 10 8-23 106Z" />
      <path fill="#e59974" d="M582 242l4-17q10-10 19 5l-4 18Z" />
      <path fill="#ffefbf" d="M580 253l3-13 19 6-3 11Z" />
      <path fill="#91c5c2" d="M550 342l-1-88 14-16 8 17-4 83Z" />
      <path fill="#f5bd63" d="M518 295Q566 302 613 295L602 400Q554 408 530 398Z" />
      <path fill="#ffd87b" stroke="none" d="M522 303Q552 307 583 303L578 400L534 397Z" />
      <path
        d="M528 314Q561 319 602 312M537 327l4 19m8-14 2 16m38 28 2-14m3 16 2-14"
        strokeWidth="2.5"
        fill="none"
      />
      <path fill="#f3b057" d="M499 377C562 342 559 421 496 412L498 401C538 405 536 369 496 391Z" />
      <path fill="#fff7dc" d="M410 363Q461 353 511 362L505 423Q499 449 428 436Q414 433 410 363Z" />
      <path
        fill="#f1d7a9"
        stroke="none"
        d="M414 371Q428 431 462 429Q489 430 505 413Q501 445 433 434Q419 431 414 371"
      />
      <ellipse cx="460" cy="363" rx="50" ry="7" fill="#865436" />
      <path
        fill="#72b349"
        strokeWidth="3.2"
        d="M461 406q-27-3-24-24q22 0 24 24q-5-25 25-25q-2 20-25 25l1 9"
      />
      <path
        className="steam"
        d="M458 347c-22-17 19-23 0-46m22 42c-11-16 14-17 4-33"
        stroke="var(--sketch)"
        fill="none"
        strokeWidth="3.3"
      />
    </g>
  )
}

export function Desk() {
  const [happy, setHappy] = useState(false)
  const scene = useRef<HTMLButtonElement>(null)

  return (
    <button
      type="button"
      className="scene"
      aria-label="Sapa kucing berhoodie hijau"
      aria-pressed={happy}
      ref={scene}
      onClick={() => setHappy((h) => !h)}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const style = e.currentTarget.style
        style.setProperty('--look-x', ((e.clientX - rect.left) / rect.width - 0.5) * 14 + 'px')
        style.setProperty('--look-y', ((e.clientY - rect.top) / rect.height - 0.45) * 11 + 'px')
      }}
      onPointerLeave={() => {
        scene.current?.style.removeProperty('--look-x')
        scene.current?.style.removeProperty('--look-y')
      }}
    >
      <svg
        viewBox="0 0 660 510"
        aria-hidden="true"
        fill="none"
        stroke={ink}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <pattern
            id="hatch"
            width="7"
            height="9"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(32)"
          >
            <path d="M0 0v9" stroke="#854721" strokeWidth="2.8" />
          </pattern>
        </defs>
        <path
          d="M42 476Q263 459 600 473L636 481Q352 479 90 485L14 480Z"
          stroke="none"
          fill="var(--sketch)"
          opacity=".12"
        />
        <path d="M73 469L73 491H112L117 466M535 467L539 490H575L577 465" fill="#c78351" />
        <path d="M76 475v12h32v-13m433 0v12h31v-14" fill="url(#hatch)" stroke="none" />
        <path fill="#83ce43" d="M204 290C178 336 168 406 201 416H422C476 402 440 309 415 280Z" />
        <path fill="#50a541" d="M270 350L387 396L406 305ZM415 356Q383 344 367 386L398 404L427 393" />
        <path
          fill="#fffdf0"
          strokeWidth="3.8"
          d="M371 346L378 372Q369 386 381 386Q395 385 385 371L380 342Z"
        />
        <g className="head">
          <CatHead happy={happy} />
        </g>
        <path
          d="M71 389Q285 385 593 390L637 440L633 459Q627 471 609 471Q351 475 35 470Q21 469 19 457L19 442Z"
          fill="#d18c55"
        />
        <path
          fill="url(#hatch)"
          opacity=".45"
          stroke="none"
          d="M22 445H634V458Q630 467 606 467H40Q23 467 22 451Z"
        />
        <path
          fill="#f7c683"
          d="M70 387Q383 382 593 389L636 436Q641 447 623 449Q460 455 31 449Q11 449 23 434Z"
        />
        <path
          d="M32 434Q93 437 181 433M195 443l73 1m20 0 20-1m215-5 70-2m-12-39 10 1m-5 6 17 3m-30 16 30-1m-498 36 61 1m251 2 87-1"
          stroke="#9c633a"
          strokeWidth="2.7"
        />
        <path
          d="M59 412Q194 397 304 407T602 414L522 430Q311 446 58 419Z"
          fill="#b47244"
          opacity=".48"
          stroke="none"
        />
        <path fill={fur} d="M352 394Q342 361 365 357Q389 346 402 370Q425 413 352 394Z" />
        <path d="M381 396l-2-10m-12 9-2-9" strokeWidth="3.8" />
        <Plant />
        <Supplies />
        <g transform="translate(0 68) scale(1 .84)">
          <path d="M221 411L397 410L393 424Q391 431 373 431H219Z" fill="#979e97" />
          <path
            fill="#fcf9e9"
            d="M165 423L124 299Q118 284 136 283L315 281Q333 281 337 295L371 410H400Q405 422 393 426Q391 431 371 431L187 432Q169 433 165 423Z"
          />
          <path
            fill="#d7d8c9"
            d="M165 421L123 298Q120 285 134 285L305 285Q320 285 324 297L360 424L179 426Q167 427 165 421Z"
          />
          <path
            fill="#e7e6d9"
            stroke="none"
            d="M134 290L306 289Q318 289 320 298L325 316L186 422Q170 423 169 418L128 299Q126 290 134 290"
          />
          <path d="M144 301l18 53m4 11 3 8" stroke="#fffdf1" strokeWidth="6" />
          <g transform="translate(242 353) rotate(-12)" stroke="none" fill="#515548">
            <path d="M-15 5Q-4-13 6-3Q31 18 13 22Q3 22 0 19Q-29 26-15 5" />
            <ellipse cx="-24" cy="-7" rx="6" ry="8" />
            <ellipse cx="-9" cy="-18" rx="6.4" ry="9" />
            <ellipse cx="8" cy="-18" rx="6.4" ry="9" />
            <ellipse cx="23" cy="-7" rx="6" ry="8" />
          </g>
          <path d="M313 402l5-10m3 13 6-12m2 13 4-8" strokeWidth="2.3" stroke="#88887e" />
        </g>
        <path
          d="M48 462h18m141-1 10 1m329-3h50M38 486h22m62 3h50m350 2h-19m90-2h26"
          strokeWidth="3.1"
          stroke="var(--sketch)"
        />
        {happy && (
          <g className="love" fill="#ff9992" strokeWidth="4" transform="translate(495 140) rotate(13)">
            <path d="M0 15C-49-6-13-40 0-19C17-43 49-10 0 15Z" />
            <path transform="translate(20 -44) scale(.6)" d="M0 15C-49-6-13-40 0-19C17-43 49-10 0 15Z" />
          </g>
        )}
      </svg>
    </button>
  )
}
