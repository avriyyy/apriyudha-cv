import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { CatHead, Desk } from '../Cat'
import { Icon, Scribble, Socials } from '../Icons'
import { Crane, Hills, Plane, Sky, Walker } from '../Sketch'
import { useScroll } from '../useScroll'

export const Route = createFileRoute('/')({ component: Portfolio })

const items = ['Beranda', 'Tentang', 'Keahlian', 'Sertifikasi', 'Kontak']
const email = 'apriyudha307@gmail.com'

function Header() {
  const active = useScroll()
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    setDark(document.documentElement.dataset.tema === 'gelap')
    if (open) header.current?.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true })
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  function switchTheme() {
    const theme = dark ? 'terang' : 'gelap'
    document.documentElement.dataset.tema = theme
    setDark(!dark)
    try {
      localStorage.setItem('tema', theme)
    } catch {
      /* Tema tetap bekerja di sesi ini. */
    }
  }
  return (
    <header ref={header}>
      <div className="wrap bar">
        <a href="#beranda" className="brand" onClick={() => setOpen(false)}>
          <img src="/kucing.svg" alt="" width="51" height="50" />
          Apriyudha
        </a>
        <nav aria-label="Utama" id="menu" className={open ? 'open' : ''}>
          {items.map((label) => {
            const target = label.toLowerCase()
            return (
              <a
                key={label}
                href={'#' + target}
                aria-current={active === target ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
                <Scribble />
              </a>
            )
          })}
        </nav>
        <div className="controls">
          <button
            type="button"
            className="theme"
            aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            onClick={switchTheme}
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button
            type="button"
            ref={toggle}
            className="hamburger"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="beranda" aria-label="Beranda">
      <Sky />
      <Hills />
      <div className="wrap hero-main">
        <div className="hello">
          <h1>
            <span className="greeting">
              Halo, saya
              <svg
                viewBox="0 0 50 48"
                stroke="currentColor"
                fill="none"
                strokeWidth="4.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M5 24L9 5M17 30L33 12M26 41L44 36" />
              </svg>
            </span>
            <span className="name">
              Apriyudha.
              <Scribble />
            </span>
          </h1>
          <p>
            Saya mahasiswa Teknik Komputer Unsoed dengan fokus pada infrastruktur cloud dan DevOps.
            Saya juga tertarik pada pengembangan web, AI, dan IoT.
          </p>
          <div className="hero-actions">
            <a className="action" href="#tentang">
              Kenalan dulu <Icon name="down" />
            </a>
            <Socials />
          </div>
        </div>
        <div className="studio">
          <Desk />
          <div className="nudge" aria-hidden="true">
            <span className="invite">Klik aku!</span>
            <span className="reply">Miaw!</span>
            <svg
              viewBox="0 0 100 65"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M85 6C96 54 47 52 12 34m19-5L9 33l11 19" />
            </svg>
          </div>
          <svg
            className="glints"
            viewBox="0 0 600 210"
            fill="var(--gold)"
            stroke="var(--ink)"
            strokeWidth="2.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M97 66Q99 85 114 86Q97 89 96 107Q94 89 79 87Q94 84 97 66Z" />
            <path d="M62 108Q64 121 75 122Q64 124 62 136Q60 124 49 122Q60 121 62 108ZM502 132Q506 151 520 152Q503 156 503 174Q499 153 485 153Q500 149 502 132Z" />
          </svg>
        </div>
      </div>
      <a href="#tentang" className="scroll-note">
        Gulir ke bawah
        <svg
          viewBox="0 0 56 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 3c42-6 6 36 6 13C16 2 45 15 29 44M20 32l8 13 14-9" />
        </svg>
      </a>
    </section>
  )
}

function About() {
  return (
    <section className="wrap split about" id="tentang">
      <div data-reveal="">
        <h2>
          Tentang saya
          <Scribble />
        </h2>
        <p>
          Saya tinggal di Cirebon, Jawa Barat. Sekarang saya kuliah di Fakultas Teknik, Universitas Jenderal
          Soedirman.
        </p>
        <p>
          Saya belajar menjalankan aplikasi di cloud dan mencoba berbagai alat AI untuk menulis kode.
          Saya terbiasa bekerja dalam tim dan menyesuaikan diri dengan tugas baru.
        </p>
        <dl className="language">
          <div>
            <dt>Bahasa Indonesia</dt>
            <dd>Aktif</dd>
          </div>
          <div>
            <dt>Bahasa Inggris</dt>
            <dd>Dasar hingga menengah</dd>
          </div>
        </dl>
      </div>
      <div className="education" data-reveal="">
        <div className="page">
          <h3>Pendidikan</h3>
          <div>
            <span>Angkatan 2024</span>
            <h4>Universitas Jenderal Soedirman</h4>
            <p>Teknik Komputer · IPK 3,73</p>
          </div>
          <div>
            <span>2021–2024</span>
            <h4>SMAN 1 Ciwaringin, Cirebon</h4>
            <p>MIPA</p>
          </div>
          <Crane />
        </div>
      </div>
    </section>
  )
}

const groups = [
  ['Infrastruktur dan DevOps', 'Linux · Docker · Git · Cloudflare', 'Dasar komputasi awan dan keamanan jaringan'],
  ['Pengembangan web', 'React · Next.js · SvelteKit', 'Laravel · Fiber · REST API'],
  ['Bahasa pemrograman', 'JavaScript · TypeScript · Go · PHP'],
  ['Basis data', 'PostgreSQL · MySQL'],
  ['Internet of Things (IoT)', 'Arduino · ESP32 · MQTT'],
] as const

function Skills() {
  return (
    <section className="skills" id="keahlian">
      <div className="wrap split">
        <div data-reveal="">
          <h2>
            Keahlian
            <Scribble />
          </h2>
          <svg
            className="peek"
            viewBox="0 0 410 305"
            fill="none"
            stroke="#302d25"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <g transform="translate(5 0) rotate(-8 200 150) scale(.60)">
              <CatHead happy />
            </g>
            <path
              d="M42 195Q130 172 206 199Q307 172 370 195L383 279Q285 263 208 297Q92 271 30 288Z"
              fill="#fef3ce"
            />
            <path
              d="M41 200Q116 182 206 205Q295 182 369 195L358 273Q293 261 206 289Q108 264 55 280Z"
              fill="#f5ae4d"
            />
            <path
              d="M206 205L206 287M70 221q53-13 94 1m-98 9 55-5m124-5 73-9m-79 21 60-9"
              strokeWidth="3"
            />
            <path
              d="M61 207Q43 177 25 198Q8 226 53 234C71 238 83 210 61 207ZM348 207Q375 170 392 202Q403 226 362 233Q333 227 348 207Z"
              fill="#fffdf4"
            />
            <path d="M63 209l-17-4m18 15-18-4m302-11 10-2m-11 14 14-3" strokeWidth="3" />
          </svg>
        </div>
        <dl data-reveal="" className="groups">
          {groups.map(([name, ...lines]) => (
            <div key={name}>
              <dt>{name}</dt>
              {lines.map((line) => (
                <dd key={line}>{line}</dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const certificates: [issuer: 'AWS' | 'IBM', name: string, badgeId: string][] = [
  ['AWS', 'AWS Academy Graduate – Cloud Architecting', 'bffbc08c-f67a-4c89-a02b-6d55e4efbfd4'],
  ['AWS', 'AWS Knowledge – Cloud Essentials', '592f5e0d-b84b-4cc3-aec1-02482e15d741'],
  ['AWS', 'AWS Knowledge – Compute', 'fd312546-b381-41e3-9ba5-9ecb3899b9f8'],
  ['AWS', 'AWS Knowledge – Networking Core', '411b578b-c79f-4949-9ad1-f16bccb5b8ab'],
  ['AWS', 'AWS Knowledge – Serverless', '7f037d49-4c7c-445e-b344-3b7e1d480c85'],
  ['IBM', 'IBM SkillsBuild – Build an AI Agent', 'da4778a3-952d-4447-b72d-0be2eb7d3860'],
]

function Certificates() {
  const [filter, setFilter] = useState('Semua')
  return (
    <section id="sertifikasi" className="wrap certificates">
      <div className="cert-top" data-reveal="">
        <h2>
          Sertifikasi
          <Scribble />
        </h2>
        <div role="group" aria-label="Penerbit sertifikat" className="filters">
          {['Semua', 'AWS', 'IBM'].map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <ul aria-live="polite" data-reveal="">
        {certificates
          .filter(([issuer]) => filter === 'Semua' || filter === issuer)
          .map(([, name, badgeId]) => (
            <li key={name}>
              <svg
                viewBox="0 0 50 53"
                stroke="currentColor"
                fill="none"
                strokeWidth="2.5"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 29L8 49L17 45L22 51L26 32L32 50L36 44L45 47L36 27" fill="var(--gold)" />
                <path
                  fill="var(--sheet)"
                  d="M25 2l7 4 8 2 1 8 4 7-5 6-2 7-8 1-6 4-6-4-8-3v-7l-5-7 4-6 2-7 7-1Z"
                />
                <circle cx="25" cy="21" r="11" />
                <path d="m19 21 4 4 7-8" />
              </svg>
              <a
                className="badge-link"
                href={`https://www.credly.com/badges/${badgeId}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name}, buka di Credly pada tab baru`}
              >
                {name}
                <span>Credly</span>
              </a>
            </li>
          ))}
      </ul>
    </section>
  )
}

function Contact() {
  const [result, setResult] = useState('')
  const timer = useRef<number>(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setResult('Email tersalin')
    } catch {
      setResult('Pilih alamat email untuk menyalinnya secara manual.')
    }
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setResult(''), 3200)
  }
  return (
    <section id="kontak" className="contact">
      <div className="wrap">
        <div data-reveal="">
          <h2>
            Kontak
            <Scribble />
          </h2>
          <p>Mau ngobrol soal infrastruktur, DevOps, atau web? Kirim email ke saya.</p>
          <div className="mail">
            <a href={'mailto:' + email}>{email}</a>
            <button type="button" onClick={copy} aria-label="Salin email">
              <Icon name={result === 'Email tersalin' ? 'check' : 'copy'} />
            </button>
            <small role="status">{result}</small>
          </div>
          <Socials expanded />
        </div>
        <div className="post" data-reveal="">
          <Plane className="post-plane" />
          <svg
            viewBox="0 0 420 420"
            aria-hidden="true"
            stroke="#302d25"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="5"
          >
            <path fill="#78c745" d="M124 227Q53 401 144 387H301Q357 358 282 226Z" />
            <g transform="translate(-26 8) scale(.73)">
              <CatHead />
            </g>
            <g transform="rotate(-7 200 300)">
              <path fill="#f7d483" d="M61 233H350V385H61Z" />
              <path fill="#ffeda5" d="M61 385L204 290L350 385Z" />
              <path fill="#fff3c6" d="M61 233L204 325L350 233Z" />
              <path fill="#f79586" d="M204 342C146 307 187 281 204 307C223 283 262 306 204 342Z" />
            </g>
            <path
              fill="#fffdf4"
              d="M61 270C5 254 11 335 68 312Q92 296 61 270ZM340 257C391 227 410 304 350 304Q317 298 340 257Z"
            />
            <path d="M65 283l-15-3m15 15H54m285-24 15-5m-13 18 12-4" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <footer className="wrap">
        <a href="https://apriyudha.cv/">apriyudha.cv</a>
        <a href="#beranda">
          Kembali ke atas <Icon name="down" />
        </a>
      </footer>
    </section>
  )
}

function Portfolio() {
  return (
    <>
      <a href="#tentang" className="skip">
        Langsung ke profil
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Contact />
      </main>
      <Walker />
    </>
  )
}
