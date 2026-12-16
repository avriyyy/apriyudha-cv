import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import stylesheet from '../style.css?url'
import headingFont from '@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2?url'

const title = 'Apriyudha | Teknik Komputer Unsoed'
const description =
  'Halo, saya Apriyudha. Saya tinggal di Cirebon dan kuliah di Teknik Komputer Unsoed. Saya suka membuat web, belajar cloud, dan mencoba alat AI untuk pemrograman.'
const initialTheme = `try {
  const theme = localStorage.getItem('tema')
  if (theme === 'gelap' || (!theme && matchMedia('(prefers-color-scheme: dark)').matches))
    document.documentElement.dataset.tema = 'gelap'
} catch {}`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:locale', content: 'id_ID' },
      { property: 'og:url', content: 'https://apriyudha.cv/' },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'icon', href: '/kucing.svg', type: 'image/svg+xml' },
      { rel: 'canonical', href: 'https://apriyudha.cv/' },
      { rel: 'preload', as: 'font', href: headingFont, type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: stylesheet },
    ],
  }),
  component: () => (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
        <HeadContent />
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => <a href="/">Kembali ke beranda Apriyudha</a>,
})
