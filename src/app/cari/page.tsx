import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import { getArticleSummaries, getGadgetSummaries } from '@/lib/public-data'
import CariResults from './CariResults'
import CariView from './CariView'

export const metadata: Metadata = {
  title: 'Cari — Bahas/Gadget',
  robots: { index: false, follow: true },
}

export default async function CariPage() {
  const [articles, gadgets] = await Promise.all([getArticleSummaries(), getGadgetSummaries()])

  return (
    <>
      <TopRail />
      <Navbar />
      <Suspense fallback={<CariResults allArticles={articles} allGadgets={gadgets} />}>
        <CariView articles={articles} gadgets={gadgets} />
      </Suspense>
      <Footer />
    </>
  )
}
