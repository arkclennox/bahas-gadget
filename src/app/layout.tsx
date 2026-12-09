import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Fonts are bundled in src/app/fonts (variable WOFF2, Latin subset, from Fontsource,
// SIL OFL 1.1) instead of next/font/google, so `npm run dev` and the static build
// never need to download them from Google.
const interTight = localFont({
  src: './fonts/inter-tight-latin-wght-normal.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter-tight',
  display: 'swap',
})

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin-wght-normal.woff2',
  weight: '100 800',
  style: 'normal',
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const newsreader = localFont({
  src: [
    { path: './fonts/newsreader-latin-wght-normal.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/newsreader-latin-wght-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-newsreader',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://bahasgadget.com'),
  title: {
    default: 'Bahas Gadget — Jurnalisme Smartphone Independen',
    template: '%s — Bahas Gadget',
  },
  description: 'Review mendalam, berita, dan ranking smartphone & gadget. Tanpa bias afiliasi. Unit review dikembalikan.',
  openGraph: {
    siteName: 'Bahas Gadget',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@bahasgadget',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      data-theme="amber"
      suppressHydrationWarning
      className={`${interTight.variable} ${jetbrainsMono.variable} ${newsreader.variable}`}
      style={{
        '--font-display': 'var(--font-inter-tight), ui-sans-serif, system-ui, sans-serif',
        '--font-body': 'var(--font-inter-tight), ui-sans-serif, system-ui, sans-serif',
        '--font-serif': 'var(--font-newsreader), Georgia, serif',
        '--font-mono': 'var(--font-jetbrains-mono), ui-monospace, monospace',
      } as React.CSSProperties}
    >
      <head>
        {/* Prevent flash of wrong theme on load */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('bg-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'amber');}catch(e){}})()` }} />
      </head>
      {/* Browser extensions (Grammarly, password managers, …) add attributes to <body> before React loads. */}
      <body className="min-h-screen" suppressHydrationWarning>{children}</body>
    </html>
  )
}
