'use client'

import { useSearchParams } from 'next/navigation'
import RankingsList from './RankingsList'
import type { GadgetSummary } from '@/lib/public-shared'

/** Applies ?category in the browser. */
export default function RankingsView({ gadgets }: { gadgets: GadgetSummary[] }) {
  const sp = useSearchParams()
  return <RankingsList gadgets={gadgets} category={sp.get('category') ?? undefined} />
}
