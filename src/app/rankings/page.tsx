import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import { getGadgetSummaries } from '@/lib/public-data'
import RankingsList from './RankingsList'
import RankingsView from './RankingsView'

export const metadata: Metadata = {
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
