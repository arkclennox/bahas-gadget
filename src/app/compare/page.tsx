import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import CompareClient from './CompareClient'

export const metadata: Metadata = {
  description: 'Bandingkan spesifikasi dua smartphone atau tablet berdampingan: layar, chipset, RAM, kamera, dan baterai.',
  title: 'Bandingkan Gadget',
  alternates: { canonical: '/compare' },
}

export default async function ComparePage() {
  const gadgets = await prisma.gadget.findMany({
    where: { published: true },
    orderBy: { rating: 'desc' },
  })

  return (
    <>
      <TopRail />
      <Navbar />
      <CompareClient gadgets={gadgets} />
      <Footer />
    </>
  )
}
