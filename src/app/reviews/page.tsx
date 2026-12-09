import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import ReviewsGrid from './ReviewsGrid'
import { gadgetDek } from '@/lib/gadget-summary'

export const metadata: Metadata = {
  description: 'Review smartphone dan gadget dari redaksi Bahas Gadget: kelebihan, kekurangan, dan skor akhir.',
  title: 'Review Gadget',
  alternates: { canonical: '/reviews' },
}

export default async function ReviewsPage() {
  const gadgets = await prisma.gadget.findMany({
    where: { published: true },
    orderBy: { rating: 'desc' },
  }).then((rows) => rows.map((g) => ({ ...g, description: gadgetDek(g) })))

  return (
    <>
      <TopRail />
      <Navbar />
      <ReviewsGrid gadgets={gadgets} />
      <Footer />
    </>
  )
}
