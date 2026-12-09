import type { Metadata } from 'next'

// The page itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  description: 'Hubungi redaksi Bahas Gadget untuk koreksi, kerja sama, atau pengiriman unit review.',
  title: 'Kontak',
  alternates: { canonical: '/kontak' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
