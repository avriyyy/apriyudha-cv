const profiles = [
  ['GitHub', 'https://github.com/avriyyy', 'avriyyy'],
  ['LinkedIn', 'https://www.linkedin.com/in/apriyudha/', 'apriyudha'],
  ['Instagram', 'https://www.instagram.com/apriyudha_/', '@apriyudha_'],
] as const

export function Socials({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className={expanded ? 'addresses' : 'socials'}>
      {profiles.map(([name, url, username]) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name + ' ' + username}
          title={name}
        >
          <svg width="25" height="25" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            {name === 'GitHub' ? (
              <path d="M12 .8a11.5 11.5 0 0 0-3.65 22.41c.58.1.79-.24.79-.55v-2.15c-3.21.69-3.89-1.36-3.89-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.74-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.12-3.06 0 0 .98-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.19-1.49 3.16-1.18 3.16-1.18.65 1.59.24 2.77.12 3.06a4.48 4.48 0 0 1 1.19 3.1c0 4.42-2.7 5.39-5.27 5.67.42.36.78 1.06.78 2.14v3.18c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .8Z" />
            ) : name === 'LinkedIn' ? (
              <path
                fillRule="evenodd"
                d="M3.8 1.6h16.4q2.1 0 2.1 2.1v16.5q0 2.1-2.1 2.1H3.8q-2.1 0-2.1-2.1V3.7q0-2.1 2.1-2.1Zm1.3 8h3v9.6h-3Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm3.8 5h2.8V11c.56-1 1.58-1.7 3.06-1.7 3.02 0 3.6 1.86 3.6 4.52v5.38h-3v-4.78c0-1.15-.04-2.57-1.62-2.57-1.66 0-1.84 1.23-1.84 2.5v4.85h-3Z"
              />
            ) : (
              <g fill="none" stroke="currentColor" strokeWidth="2.3">
                <rect x="2.5" y="2.5" width="19" height="19" rx="5.8" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.7" cy="6.4" r="1.3" stroke="none" fill="currentColor" />
              </g>
            )}
          </svg>
          {expanded && (
            <>
              {name}
              <span>{username}</span>
            </>
          )}
        </a>
      ))}
    </div>
  )
}

const strokes = {
  down: 'M12 3v17m-7-7 7 7 7-7',
  moon: 'M20.5 14.1A9 9 0 0 1 9.9 3.5a9 9 0 1 0 10.6 10.6Zm-3.7-11v5m-2.5-2.5h5',
  sun: 'M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5M17.4 12a5.4 5.4 0 1 1-10.8 0 5.4 5.4 0 1 1 10.8 0',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19 19 5',
  copy: 'M9 9h12v13H9zM15 5V2H3v13h2',
  check: 'M3 12l6 6L21 5',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
}
export function Icon({ name }: { name: keyof typeof strokes }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      strokeWidth="2.2"
      stroke="currentColor"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={strokes[name]} />
    </svg>
  )
}

export function Scribble() {
  return (
    <svg className="scribble" aria-hidden="true" viewBox="0 0 480 36" preserveAspectRatio="none">
      <path d="M6 23Q186-13 473 15Q483 25 461 24Q240 3 11 32Q-2 33 6 23Z" />
      <path d="M141 31Q285 11 430 30Q432 33 420 34Q297 24 145 35Z" />
    </svg>
  )
}
