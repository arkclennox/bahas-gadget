import type { Metadata } from 'next'
import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import { getGadgetSummaries } from '@/lib/public-data'
import GadgetsList from './GadgetsList'
import GadgetsView from './GadgetsView'

export const metadata: Metadata = {
  description: 'Katalog spesifikasi smartphone dan tablet terbaru dari Samsung, Xiaomi, Apple, OPPO, vivo, dan merek lain. Filter berdasarkan merek dan kategori.',
  title: 'Katalog Gadget',
  alternates: { canonical: '/gadgets' },
}

export default async function GadgetsPage() {
  const gadgets = await getGadgetSummaries()

  return (
    <>
      <TopRail />
      <Navbar />
      {/* The static HTML holds the unfiltered first page; filters apply in the browser. */}
      <Suspense fallback={<GadgetsList gadgets={gadgets} />}>
        <GadgetsView gadgets={gadgets} />
      </Suspense>
      <Footer />
    </>
  )
}
