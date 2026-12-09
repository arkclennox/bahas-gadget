import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import { getGadgetSummaries } from '@/lib/public-data'
import RankingsList from './RankingsList'
import RankingsView from './RankingsView'

export const metadata: Metadata = {
  description: 'Ranking smartphone dan tablet berdasarkan skor redaksi Bahas Gadget, lengkap dengan spesifikasi kunci tiap perangkat.',
  title: 'Ranking Gadget',
  alternates: { canonical: '/rankings' },
}

export default async function RankingsPage() {
  const gadgets = await getGadgetSummaries('rating')

  return (
    <>
      <TopRail />
      <Navbar />
      {/* The static HTML holds the full ranking; the category filter applies in the browser. */}
      <Suspense fallback={<RankingsList gadgets={gadgets} />}>
        <RankingsView gadgets={gadgets} />
      </Suspense>
      <Footer />
    </>
  )
}
